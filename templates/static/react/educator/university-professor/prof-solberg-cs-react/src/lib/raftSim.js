/* --------------------------------------------------------------------------
   A deliberately small Raft simulator for the Systems Lab.
   Five nodes, randomised election timeouts, heartbeat AppendEntries, quorum
   commit on 3/5 acknowledgements, packet loss, latency, jitter and a
   leader partition. It is not a production implementation — it is a
   teaching model whose every number is visible on screen.
   -------------------------------------------------------------------------- */

export const NODE_COUNT = 5;
export const QUORUM = 3;

const rnd = (a = 1) => Math.random() * a;
const CMDS = ['set x', 'set y', 'set z', 'inc counter', 'put k', 'del k'];

export class RaftSim {
  constructor() {
    this.reset();
  }

  reset() {
    this.t = 0;
    this.term = 1;
    this.leaderId = 0;
    this.partitioned = false;
    this.partitionNode = 0;
    this.paused = false;
    this.packets = [];
    this.events = [];
    this.evId = 1;
    this.sent = 0;
    this.dropped = 0;
    this.rttSum = 0;
    this.rttN = 0;
    this.log = [
      { index: 1, term: 1, cmd: 'set x = 1' },
      { index: 2, term: 1, cmd: 'set y = 2' },
      { index: 3, term: 1, cmd: 'set z = 3' }
    ];
    this.committed = 3;
    this.ack = {};
    this.nextHeartbeat = 140;
    this.nextAuto = 1600;
    this.proposalSeq = 0;
    this.nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      id: i,
      state: i === 0 ? 'leader' : 'follower',
      term: 1,
      votedFor: i === 0 ? 0 : -1,
      logLen: 3,
      commit: 3,
      votes: [],
      timeout: 0
    }));
    for (let i = 1; i < NODE_COUNT; i += 1) this.nodes[i].timeout = this.randomTimeout();
    this.addEvent('Cluster booted — N1 leader, term 1, 3 entries committed', 'info');
  }

  randomTimeout() {
    return 820 + rnd(780);
  }

  addEvent(text, kind = 'info') {
    this.events.unshift({ id: this.evId, t: this.t, text, kind });
    this.evId += 1;
    if (this.events.length > 8) this.events.length = 8;
  }

  isCut(id) {
    return this.partitioned && id === this.partitionNode;
  }

  send(from, to, kind, term, index, cfg) {
    this.sent += 1;
    const cut = this.isCut(from) || this.isCut(to);
    const drop = cut || Math.random() * 100 < cfg.loss;
    const lat = cfg.latency + rnd(cfg.jitter);
    if (drop) this.dropped += 1;
    this.packets.push({ from, to, kind, term, index, drop, sentAt: this.t, arriveAt: this.t + lat });
    if (this.packets.length > 140) this.packets.splice(0, this.packets.length - 140);
  }

  tick(dt, cfg) {
    if (this.paused) return;
    const step = Math.min(dt, 120);
    this.t += step;

    /* packet arrivals */
    const keep = [];
    for (let i = 0; i < this.packets.length; i += 1) {
      const p = this.packets[i];
      if (p.arriveAt <= this.t) {
        if (!p.drop) this.deliver(p, cfg);
      } else {
        keep.push(p);
      }
    }
    this.packets = keep;

    /* follower / candidate election timeouts */
    for (const n of this.nodes) {
      if (n.state === 'leader') continue;
      n.timeout -= step;
      if (n.timeout <= 0) this.startElection(n, cfg);
    }

    /* leader heartbeats */
    this.nextHeartbeat -= step;
    if (this.nextHeartbeat <= 0) {
      this.nextHeartbeat = 300;
      const leader = this.nodes[this.leaderId];
      if (leader && leader.state === 'leader') {
        for (const n of this.nodes) {
          if (n.id === leader.id) continue;
          this.send(leader.id, n.id, 'AE', leader.term, this.log.length, cfg);
        }
      }
    }

    /* a quiet trickle of client proposals so the log keeps moving */
    this.nextAuto -= step;
    if (this.nextAuto <= 0) {
      this.nextAuto = 1900 + rnd(900);
      if (this.log.length < 10) this.addProposal();
    }
  }

  addProposal() {
    const leader = this.nodes[this.leaderId];
    if (!leader || leader.state !== 'leader') return false;
    this.proposalSeq += 1;
    const cmd = `${CMDS[this.proposalSeq % CMDS.length]} = ${this.proposalSeq + 3}`;
    const index = this.log.length + 1;
    this.log.push({ index, term: leader.term, cmd });
    this.ack[index] = new Set([leader.id]);
    this.addEvent(`Proposal #${index} (${cmd}) appended by N${leader.id + 1}`, 'proposal');
    return true;
  }

  deliver(p, cfg) {
    const to = this.nodes[p.to];
    const from = this.nodes[p.from];
    if (!to || !from) return;

    if (p.kind === 'AE') {
      if (p.term < to.term) return;
      if (p.term > this.term) this.term = p.term;
      to.term = p.term;
      to.state = 'follower';
      to.votedFor = p.from;
      to.timeout = this.randomTimeout();
      to.logLen = p.index;
      to.commit = Math.max(to.commit, Math.min(p.index, this.committed));
      this.send(to.id, p.from, 'ACK', to.term, p.index, cfg);
    } else if (p.kind === 'ACK') {
      if (from.state !== 'leader' || from.term !== p.term) return;
      this.rttSum += Math.max(0, this.t - p.sentAt);
      this.rttN += 1;
      to.logLen = Math.max(to.logLen, p.index);
      const set = this.ack[p.index] || (this.ack[p.index] = new Set([from.id]));
      set.add(to.id);
      if (set.size >= QUORUM && this.committed < p.index) {
        this.committed = p.index;
        from.commit = this.committed;
        const entry = this.log[p.index - 1];
        this.addEvent(`Entry #${p.index} committed — 3/5 acks (${entry ? entry.cmd : ''})`, 'commit');
      }
    } else if (p.kind === 'VOTE') {
      if (p.term < to.term) return;
      if (p.term > to.term) {
        to.term = p.term;
        if (p.term > this.term) this.term = p.term;
        if (to.state !== 'leader') {
          to.state = 'follower';
          to.votedFor = -1;
        }
      }
      if (to.state === 'leader') return;
      if (to.votedFor === -1 || to.votedFor === p.from) {
        to.votedFor = p.from;
        to.timeout = this.randomTimeout();
        this.send(to.id, p.from, 'VOTEOK', to.term, 0, cfg);
      }
    } else if (p.kind === 'VOTEOK') {
      if (to.state !== 'candidate' || to.term !== p.term) return;
      if (!to.votes.includes(p.from)) to.votes.push(p.from);
      if (to.votes.length + 1 >= QUORUM) this.becomeLeader(to);
    }
  }

  startElection(n, cfg) {
    n.state = 'candidate';
    n.term += 1;
    n.votedFor = n.id;
    n.votes = [];
    n.timeout = this.randomTimeout();
    if (!this.isCut(n.id)) {
      this.addEvent(`N${n.id + 1} starts election — term ${n.term}`, 'vote');
    }
    for (const o of this.nodes) {
      if (o.id !== n.id) this.send(n.id, o.id, 'VOTE', n.term, 0, cfg);
    }
  }

  becomeLeader(n) {
    const prev = this.leaderId;
    for (const o of this.nodes) {
      if (o.id !== n.id) o.state = 'follower';
    }
    n.state = 'leader';
    n.votedFor = n.id;
    this.leaderId = n.id;
    if (n.term > this.term) this.term = n.term;
    this.nextHeartbeat = 30;
    this.addEvent(
      `N${n.id + 1} elected leader — term ${n.term}, quorum 3/5` + (prev !== n.id ? ` (was N${prev + 1})` : ''),
      'leader'
    );
  }

  togglePartition() {
    if (!this.partitioned) {
      this.partitionNode = this.leaderId;
      this.partitioned = true;
      this.addEvent(`N${this.partitionNode + 1} (leader) partitioned from the cluster`, 'partition');
    } else {
      const old = this.nodes[this.partitionNode];
      const stillLeader = this.leaderId === this.partitionNode;
      this.partitioned = false;
      old.term = Math.max(old.term, this.term);
      old.votedFor = -1;
      if (!stillLeader) old.state = 'follower';
      old.timeout = this.randomTimeout();
      this.addEvent(`Partition healed — N${this.partitionNode + 1} rejoins as follower`, 'heal');
    }
  }

  snapshot() {
    const leader = this.nodes[this.leaderId];
    return {
      t: this.t,
      term: this.term,
      leaderId: this.leaderId,
      leader: this.leaderId + 1,
      leaderState: leader ? leader.state : 'follower',
      committed: this.committed,
      logLen: this.log.length,
      sent: this.sent,
      dropped: this.dropped,
      lossPct: this.sent ? Math.round((this.dropped / this.sent) * 100) : 0,
      avgHop: this.rttN ? Math.round(this.rttSum / this.rttN) : 0,
      partitioned: this.partitioned,
      partitionNode: this.partitionNode,
      nodes: this.nodes.map((n) => ({ id: n.id, state: n.state, term: n.term, logLen: n.logLen, commit: n.commit })),
      events: this.events.slice(0, 6)
    };
  }
}
