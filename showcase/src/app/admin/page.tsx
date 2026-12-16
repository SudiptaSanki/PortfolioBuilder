'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  GitBranch,
  RefreshCw,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import { useAuth } from '@/context/AuthContext';
import { getFirebaseDb } from '@/lib/firebase';
import adminSnapshot from '@/data/admin-snapshot.json';

type DecisionStatus = 'approved' | 'valid_variation' | 'needs_changes' | 'rejected_duplicate';

interface ReviewDecision {
  candidateId: string;
  decision: DecisionStatus;
  reviewer: string;
  updatedAt: string;
  note?: string;
}

interface SimilarityCandidate {
  id: string;
  kind: string;
  name: string;
  category: string;
  similarityScore: number;
  classification: string;
  source?: string;
  recommendedAction?: string;
  reasonsForSimilarity?: string[];
  meaningfulDifferences?: string[];
  closestMatches?: { matchId: string; matchName: string; score: number }[];
}

interface WorkflowRun {
  id: number;
  name: string;
  head_branch: string;
  status: string;
  conclusion: string | null;
  html_url: string;
  created_at: string;
  head_sha: string;
  event: string;
}

const DECISION_LABELS: Record<DecisionStatus, string> = {
  approved: 'Approved',
  valid_variation: 'Valid variation',
  needs_changes: 'Needs changes',
  rejected_duplicate: 'Rejected duplicate',
};

const DECISION_STYLES: Record<DecisionStatus, string> = {
  approved: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  valid_variation: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  needs_changes: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  rejected_duplicate: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

const CLASSIFICATION_STYLES: Record<string, string> = {
  exact_duplicate: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  near_duplicate: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  valid_variation: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  reusable_component: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
};

export default function AdminDashboardPage() {
  const { user, login, logout } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [roleChecked, setRoleChecked] = useState(false);
  const [decisions, setDecisions] = useState<Record<string, ReviewDecision>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const [classFilter, setClassFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [ciRuns, setCiRuns] = useState<WorkflowRun[]>([]);
  const [ciState, setCiState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [ciError, setCiError] = useState<string>('');

  // Verify Firestore RBAC membership (admins/{uid}) and load persisted review decisions
  useEffect(() => {
    let active = true;
    const checkRoleAndDecisions = async () => {
      if (!user) {
        if (active) {
          setIsAdmin(false);
          setRoleChecked(true);
          setDecisions({});
        }
        return;
      }
      try {
        const [db, { doc, getDoc, collection, getDocs }] = await Promise.all([
          getFirebaseDb(),
          import('firebase/firestore'),
        ]);
        const adminSnap = await getDoc(doc(db, 'admins', user.uid));
        const authorized = adminSnap.exists();
        if (!active) return;
        setIsAdmin(authorized);
        setRoleChecked(true);

        if (authorized) {
          const decisionSnaps = await getDocs(collection(db, 'reviewDecisions'));
          if (!active) return;
          const map: Record<string, ReviewDecision> = {};
          decisionSnaps.forEach((d) => {
            const data = d.data() as Partial<ReviewDecision>;
            if (data.decision) {
              map[d.id] = {
                candidateId: d.id,
                decision: data.decision,
                reviewer: data.reviewer || 'admin',
                updatedAt: data.updatedAt || '',
                note: data.note,
              };
            }
          });
          setDecisions(map);
        } else {
          setDecisions({});
        }
      } catch {
        if (active) {
          setIsAdmin(false);
          setRoleChecked(true);
        }
      }
    };

    void checkRoleAndDecisions();
    return () => {
      active = false;
    };
  }, [user]);

  // Fetch public read-only GitHub Actions workflow runs
  const loadCiRuns = useCallback(async () => {
    setCiState('loading');
    setCiError('');
    try {
      const res = await fetch(
        'https://api.github.com/repos/SudiptaSanki/PortfolioBuilder/actions/runs?per_page=8',
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!res.ok) {
        throw new Error(`GitHub API returned HTTP ${res.status}`);
      }
      const payload = (await res.json()) as { workflow_runs?: WorkflowRun[] };
      setCiRuns(payload.workflow_runs || []);
      setCiState('ready');
    } catch (err) {
      setCiError(err instanceof Error ? err.message : 'Unable to reach GitHub Actions API');
      setCiState('error');
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadCiRuns();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadCiRuns]);

  const handleDecision = useCallback(
    async (candidateId: string, decision: DecisionStatus) => {
      if (!user || !isAdmin) return;
      setSavingId(candidateId);
      setStatusMessage('');
      try {
        const [db, { doc, setDoc }] = await Promise.all([
          getFirebaseDb(),
          import('firebase/firestore'),
        ]);
        const record: ReviewDecision = {
          candidateId,
          decision,
          reviewer: user.email || user.displayName || user.uid,
          updatedAt: new Date().toISOString(),
        };
        await setDoc(doc(db, 'reviewDecisions', candidateId), record, { merge: true });
        setDecisions((prev) => ({ ...prev, [candidateId]: record }));
        setStatusMessage(`Saved decision "${DECISION_LABELS[decision]}" for ${candidateId}.`);
      } catch (err) {
        setStatusMessage(
          err instanceof Error ? `Failed to save decision: ${err.message}` : 'Failed to save decision.'
        );
      } finally {
        setSavingId(null);
      }
    },
    [user, isAdmin]
  );

  const exportDecisions = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      registryChecksum: adminSnapshot.checksum,
      decisions: Object.values(decisions),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `review-decisions-${adminSnapshot.checksum}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [decisions]);

  const sim = adminSnapshot.similaritySummary;
  // The snapshot is regenerated during CI builds; when the similarity
  // report has no candidates the JSON array is empty and TypeScript would
  // infer never[] for it, so type the candidates explicitly.
  const simCandidates = sim.candidates as SimilarityCandidate[];
  const aiUsage = adminSnapshot.aiUsage as {
    totalCalls: number;
    cacheHits: number;
    totalTokens: number;
    providerStats: Record<string, { calls: number; tokens: number; failures: number }>;
  };

  const filteredCandidates = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return (simCandidates || []).filter((c) => {
      if (classFilter === 'pending_review') {
        if (decisions[c.id]) return false;
      } else if (classFilter !== 'all' && c.classification !== classFilter) {
        return false;
      }
      if (!q) return true;
      const matchId = c.closestMatches?.[0]?.matchId || '';
      return (
        c.id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        matchId.toLowerCase().includes(q)
      );
    });
  }, [simCandidates, classFilter, searchTerm, decisions]);

  const providerEntries = Object.entries(aiUsage.providerStats || {});

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      <main className="mx-auto max-w-[1400px] px-5 py-12 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#1f1f24] pb-8 lg:flex-row lg:items-end">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
              Registry & review admin console
            </h1>
            <p className="mt-2 max-w-[66ch] text-sm text-[#a1a1aa]">
              Centralized catalog telemetry, duplicate similarity candidates, shard capacity alerts,
              and GitHub Actions pipeline activity. Review decisions require an authorized Firestore
              admin record.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/info/"
              className="rounded-lg border border-[#24242c] bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#e4e4e7] hover:border-[#3f3f4a]"
            >
              Load balancer overview
            </Link>
            {isAdmin ? (
              <button
                type="button"
                onClick={exportDecisions}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-3.5 py-2 text-xs font-medium text-[#09090b] hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export decisions JSON</span>
              </button>
            ) : user ? (
              <button
                type="button"
                onClick={logout}
                className="cursor-pointer rounded-lg border border-[#24242c] bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#e4e4e7] hover:border-[#3f3f4a]"
              >
                Sign out ({user.email || 'Account'})
              </button>
            ) : (
              <button
                type="button"
                onClick={login}
                className="cursor-pointer rounded-lg bg-[#f4f4f5] px-3.5 py-2 text-xs font-medium text-[#09090b] hover:bg-white"
              >
                Sign in as admin
              </button>
            )}
          </div>
        </div>

        {/* RBAC Access Status Banner */}
        <section
          aria-label="Access level"
          className={`mt-6 flex flex-col justify-between gap-3 rounded-xl border px-4 py-3.5 text-xs sm:flex-row sm:items-center ${
            isAdmin
              ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-200'
              : 'border-[#24242c] bg-[#111114] text-[#a1a1aa]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {isAdmin ? (
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#a1a1aa]" />
            )}
            <div>
              {isAdmin ? (
                <p>
                  <span className="font-medium text-emerald-200">Admin review enabled</span> for{' '}
                  <code className="font-mono text-emerald-100">{user?.email || user?.uid}</code>.
                  Decisions persist to Firestore <code className="font-mono">reviewDecisions/</code>.
                </p>
              ) : user && roleChecked ? (
                <p>
                  Signed in as <code className="font-mono text-[#e4e4e7]">{user.email || user.uid}</code>{' '}
                  in read-only mode. To unlock review actions, create Firestore document{' '}
                  <code className="font-mono text-[#e4e4e7]">admins/{user.uid}</code> with{' '}
                  <code className="font-mono text-[#e4e4e7]">{'{ role: "maintainer" }'}</code>.
                </p>
              ) : (
                <p>
                  Read-only monitoring view. Sign in with an authorized maintainer Google account to
                  approve or reject duplicate candidates.
                </p>
              )}
            </div>
          </div>
          <span className="shrink-0 font-mono text-[11px] text-[#71717a]">
            Registry checksum: {adminSnapshot.checksum}
          </span>
        </section>

        {statusMessage && (
          <div className="mt-4 rounded-lg border border-[#24242c] bg-[#141418] px-4 py-2.5 text-xs text-[#e4e4e7]">
            {statusMessage}
          </div>
        )}

        {/* Primary KPI Grid */}
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <KpiCard
            label="Total templates"
            value={adminSnapshot.counts.templates.toLocaleString('en-US')}
            sub={`${adminSnapshot.counts.industries} industries`}
          />
          <KpiCard
            label="Component pieces"
            value={adminSnapshot.counts.effectsShelfPieces.toLocaleString('en-US')}
            sub={`${adminSnapshot.counts.componentPacks} packs (${adminSnapshot.counts.componentPackModules} modules)`}
          />
          <KpiCard
            label="Studio tools"
            value={String(adminSnapshot.counts.studioTools)}
            sub="Auto-discovered"
          />
          <KpiCard
            label="Exact duplicates"
            value={String(sim.exactDuplicates)}
            sub={`Scanned ${sim.scannedItems} items`}
            tone={sim.exactDuplicates > 0 ? 'danger' : 'ok'}
          />
          <KpiCard
            label="Pending review"
            value={String(sim.pendingReview)}
            sub={`${sim.nearDuplicates} near · ${sim.validVariations} variations`}
            tone={sim.pendingReview > 0 ? 'warn' : 'ok'}
          />
          <KpiCard
            label="Broken validations"
            value={String(adminSnapshot.brokenTemplates.length)}
            sub={`Latest sync ${adminSnapshot.latestRegisteredAt}`}
            tone={adminSnapshot.brokenTemplates.length > 0 ? 'danger' : 'ok'}
          />
        </dl>

        {/* Shard Capacity Alerts & Validation Warnings */}
        {(adminSnapshot.shardAlerts.length > 0 || adminSnapshot.brokenTemplates.length > 0) && (
          <section className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {adminSnapshot.shardAlerts.map((alert) => (
              <div
                key={alert.shardId}
                className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div className="text-xs">
                  <div className="font-medium text-amber-200">
                    Shard capacity threshold reached: {alert.name} ({alert.shardId})
                  </div>
                  <p className="mt-1 text-[#d4d4d8]">
                    Currently hosting{' '}
                    <span className="font-mono text-[#f4f4f5]">
                      {alert.templates}/{alert.capacity}
                    </span>{' '}
                    templates ({alert.utilizationPct}% count utilization,{' '}
                    <span className="font-mono text-[#f4f4f5]">
                      {alert.sizeMB}/{alert.softMaxMB} MB
                    </span>
                    ). Activate <code className="font-mono">cloudflare-static-01</code> via{' '}
                    <code className="font-mono">npm run lb:plan</code> before adding the next batch.
                  </p>
                </div>
              </div>
            ))}

            {adminSnapshot.brokenTemplates.length > 0 ? (
              <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/5 p-4">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <div className="text-xs">
                  <div className="font-medium text-rose-200">
                    {adminSnapshot.brokenTemplates.length} template deployment(s) marked broken
                  </div>
                  <p className="mt-1 text-[#d4d4d8]">
                    Run <code className="font-mono">npm run validate:community-urls</code> to re-verify
                    external preview hosts.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 rounded-xl border border-[#1f1f24] bg-[#111114] p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div className="text-xs">
                  <div className="font-medium text-[#f4f4f5]">
                    Registry validation & link status healthy
                  </div>
                  <p className="mt-1 text-[#a1a1aa]">
                    Zero broken deployments recorded. Run{' '}
                    <code className="font-mono text-[#e4e4e7]">npm run validate:all</code> locally or
                    open a PR to <code className="font-mono text-[#e4e4e7]">develop</code> to run full
                    CI checks.
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Duplicate & Similarity Candidates Review Queue */}
        <section className="mt-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1f1f24] pb-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                Duplicate & similarity analysis queue
              </h2>
              <p className="mt-1 text-xs text-[#a1a1aa]">
                Showing top {simCandidates.length} candidates from mode{' '}
                <code className="font-mono text-[#e4e4e7]">{sim.mode}</code>
                {sim.generatedAt ? ` (${sim.generatedAt.slice(0, 19).replace('T', ' ')} UTC)` : ''}.
                Suspected duplicates are never deleted automatically.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by ID, match, or category"
                className="w-56 rounded-lg border border-[#24242c] bg-[#111114] px-3 py-1.5 text-xs text-[#f4f4f5] placeholder-[#71717a] focus:border-[#52525b] focus:outline-none"
              />
              {[
                { key: 'all', label: 'All' },
                { key: 'exact_duplicate', label: 'Exact' },
                { key: 'near_duplicate', label: 'Near' },
                { key: 'valid_variation', label: 'Variation' },
                { key: 'pending_review', label: 'Unreviewed' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setClassFilter(tab.key)}
                  className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    classFilter === tab.key
                      ? 'bg-[#f4f4f5] text-[#09090b]'
                      : 'border border-[#24242c] bg-[#111114] text-[#a1a1aa] hover:text-[#f4f4f5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#1f1f24] bg-[#111114]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#1f1f24] text-[#a1a1aa]">
                  <th className="px-4 py-3 font-medium">Item</th>
                  <th className="px-4 py-3 font-medium">Closest Match</th>
                  <th className="px-4 py-3 text-right font-medium">Score</th>
                  <th className="px-4 py-3 font-medium">Classification</th>
                  <th className="px-4 py-3 font-medium">Reasons</th>
                  <th className="px-4 py-3 text-right font-medium">Maintainer Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a20]">
                {filteredCandidates.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-[#71717a]">
                      No similarity candidates match the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredCandidates.map((cand) => {
                    const topMatch = cand.closestMatches?.[0];
                    const decision = decisions[cand.id];
                    return (
                      <tr key={cand.id} className="align-top hover:bg-[#15151a]">
                        <td className="px-4 py-3">
                          <div className="font-mono font-medium text-[#f4f4f5]">{cand.id}</div>
                          <div className="mt-0.5 text-[11px] text-[#71717a]">
                            {cand.kind} · {cand.category}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-mono text-[#d4d4d8]">{topMatch?.matchId || '-'}</div>
                          <div className="mt-0.5 text-[11px] text-[#71717a]">
                            {topMatch?.matchName || ''}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-[#f4f4f5]">
                          {cand.similarityScore}%
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex rounded border px-2 py-0.5 font-mono text-[10px] ${
                              CLASSIFICATION_STYLES[cand.classification] ||
                              'border-[#2d2d36] bg-[#17171d] text-[#a1a1aa]'
                            }`}
                          >
                            {cand.classification}
                          </span>
                          <div className="mt-1 font-mono text-[10px] text-[#71717a]">
                            {cand.source}
                          </div>
                        </td>
                        <td className="max-w-xs px-4 py-3 text-[11px] leading-relaxed text-[#a1a1aa]">
                          {(cand.reasonsForSimilarity || []).slice(0, 2).join('; ')}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {decision && (
                            <div className="mb-1.5">
                              <span
                                className={`inline-flex rounded border px-2 py-0.5 text-[10px] font-medium ${
                                  DECISION_STYLES[decision.decision]
                                }`}
                              >
                                {DECISION_LABELS[decision.decision]}
                              </span>
                            </div>
                          )}
                          {isAdmin ? (
                            <div className="flex flex-wrap justify-end gap-1">
                              {(
                                [
                                  ['valid_variation', 'Variation'],
                                  ['approved', 'Approve'],
                                  ['rejected_duplicate', 'Reject'],
                                ] as [DecisionStatus, string][]
                              ).map(([code, label]) => (
                                <button
                                  key={code}
                                  type="button"
                                  disabled={savingId === cand.id}
                                  onClick={() => void handleDecision(cand.id, code)}
                                  className="cursor-pointer rounded border border-[#2c2c34] bg-[#18181f] px-2 py-1 text-[10px] text-[#e4e4e7] hover:border-[#52525b] disabled:opacity-50"
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <span className="font-mono text-[10px] text-[#71717a]">
                              {cand.recommendedAction}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live CI/CD Runs & AI Token Usage */}
        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* CI/CD & Deployment Activity */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between border-b border-[#1f1f24] pb-3">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  CI/CD & deployment activity
                </h2>
                <p className="mt-0.5 text-xs text-[#a1a1aa]">
                  Live read-only feed from GitHub Actions (`SudiptaSanki/PortfolioBuilder`).
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadCiRuns()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#24242c] bg-[#111114] px-2.5 py-1.5 text-xs text-[#e4e4e7] hover:border-[#3f3f4a]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Refresh</span>
              </button>
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-[#1f1f24] bg-[#111114]">
              {ciState === 'loading' ? (
                <div className="p-6 text-xs text-[#71717a]">Loading recent GitHub Actions runs...</div>
              ) : ciState === 'error' ? (
                <div className="p-6 text-xs text-[#a1a1aa]">
                  {ciError}.{' '}
                  <a
                    href="https://github.com/SudiptaSanki/PortfolioBuilder/actions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f4f4f5] underline"
                  >
                    Open GitHub Actions directly
                  </a>
                  .
                </div>
              ) : (
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#1f1f24] text-[#a1a1aa]">
                      <th className="px-4 py-3 font-medium">Workflow</th>
                      <th className="px-4 py-3 font-medium">Branch</th>
                      <th className="px-4 py-3 font-medium">Result</th>
                      <th className="px-4 py-3 font-medium">Commit</th>
                      <th className="px-4 py-3 text-right font-medium">Run</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1a1a20]">
                    {ciRuns.map((run) => {
                      const stateLabel = run.conclusion || run.status;
                      const ok = stateLabel === 'success';
                      const bad = stateLabel === 'failure' || stateLabel === 'cancelled';
                      return (
                        <tr key={run.id} className="hover:bg-[#15151a]">
                          <td className="px-4 py-2.5 font-medium text-[#e4e4e7]">{run.name}</td>
                          <td className="px-4 py-2.5 font-mono text-[11px] text-[#a1a1aa]">
                            <span className="inline-flex items-center gap-1">
                              <GitBranch className="h-3 w-3" />
                              {run.head_branch}
                            </span>
                          </td>
                          <td className="px-4 py-2.5">
                            <span
                              className={`inline-flex rounded border px-2 py-0.5 font-mono text-[10px] ${
                                ok
                                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                                  : bad
                                    ? 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                                    : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                              }`}
                            >
                              {stateLabel}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[11px] text-[#71717a]">
                            {run.head_sha.slice(0, 7)}
                          </td>
                          <td className="px-4 py-2.5 text-right">
                            <a
                              href={run.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#a1a1aa] hover:text-[#f4f4f5]"
                            >
                              <span>Logs</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* AI Router & Token Telemetry */}
          <div>
            <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
              AI router & token budget
            </h2>
            <div className="mt-4 rounded-xl border border-[#1f1f24] bg-[#111114] p-5 text-xs">
              <dl className="grid grid-cols-3 gap-3 border-b border-[#1f1f24] pb-4">
                <div>
                  <dt className="text-[#71717a]">LLM calls</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-[#f4f4f5] tabular-nums">
                    {aiUsage.totalCalls}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#71717a]">Cache hits</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-[#f4f4f5] tabular-nums">
                    {aiUsage.cacheHits}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#71717a]">Tokens</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-[#f4f4f5] tabular-nums">
                    {aiUsage.totalTokens.toLocaleString('en-US')}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 leading-relaxed text-[#a1a1aa]">
                Layer 2 semantic reviews route through <code className="font-mono text-[#e4e4e7]">registry/ai-router.config.json</code>{' '}
                (Omni-Router plus adaptive weighted failover across free-tier providers). Pair results are
                cached so unchanged submissions incur zero tokens.
              </p>

              {providerEntries.length > 0 && (
                <ul className="mt-4 divide-y divide-[#1a1a20] border-t border-[#1f1f24] pt-2">
                  {providerEntries.map(([nodeId, stat]) => (
                    <li key={nodeId} className="flex items-center justify-between py-2 font-mono text-[11px]">
                      <span className="text-[#d4d4d8]">{nodeId}</span>
                      <span className="text-[#71717a]">
                        {stat.calls} calls · {stat.tokens} tok
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* Recently Added Templates, Component Packs & Contributors */}
        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
              Recently added templates
            </h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#1f1f24] bg-[#111114]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1f1f24] text-[#a1a1aa]">
                    <th className="px-4 py-3 font-medium">Template</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Contributor</th>
                    <th className="px-4 py-3 text-right font-medium">Registered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1a20]">
                  {adminSnapshot.recentTemplates.slice(0, 10).map((tpl) => (
                    <tr key={tpl.id} className="hover:bg-[#15151a]">
                      <td className="px-4 py-2.5">
                        <a
                          href={tpl.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#f4f4f5] hover:underline"
                        >
                          <span>{tpl.name}</span>
                          <ArrowUpRight className="h-3 w-3 text-[#71717a]" />
                        </a>
                        <div className="font-mono text-[10px] text-[#71717a]">{tpl.id}</div>
                      </td>
                      <td className="px-4 py-2.5 capitalize text-[#a1a1aa]">{tpl.category}</td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-[#d4d4d8]">
                        @{tpl.contributor}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-[11px] text-[#a1a1aa] tabular-nums">
                        {tpl.registeredAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
                Component packs
              </h2>
              <ul className="mt-4 divide-y divide-[#1a1a20] rounded-xl border border-[#1f1f24] bg-[#111114] text-xs">
                {adminSnapshot.recentPacks.map((pack) => (
                  <li key={pack.id} className="flex items-center justify-between px-4 py-2.5">
                    <div>
                      <a href={pack.href} className="font-medium text-[#f4f4f5] hover:underline">
                        {pack.name}
                      </a>
                      <div className="font-mono text-[10px] text-[#71717a]">
                        {pack.moduleCount} modules · {pack.kind}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#71717a] tabular-nums">
                      {pack.registeredAt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
                Contributors
              </h2>
              <ul className="mt-4 divide-y divide-[#1a1a20] rounded-xl border border-[#1f1f24] bg-[#111114] text-xs">
                {adminSnapshot.contributors.map((c) => (
                  <li key={c.handle} className="flex items-center justify-between px-4 py-2.5">
                    <div>
                      <div className="font-medium text-[#f4f4f5]">{c.name}</div>
                      <div className="font-mono text-[10px] text-[#71717a]">@{c.handle}</div>
                    </div>
                    <span className="font-mono text-[#d4d4d8] tabular-nums">
                      {c.count.toLocaleString('en-US')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function KpiCard({
  label,
  value,
  sub,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  sub: string;
  tone?: 'neutral' | 'ok' | 'warn' | 'danger';
}) {
  const valueClass =
    tone === 'danger'
      ? 'text-rose-300'
      : tone === 'warn'
        ? 'text-amber-300'
        : tone === 'ok'
          ? 'text-emerald-300'
          : 'text-[#f4f4f5]';
  return (
    <div className="rounded-xl border border-[#1f1f24] bg-[#111114] p-4">
      <dt className="text-xs text-[#71717a]">{label}</dt>
      <dd className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums ${valueClass}`}>
        {value}
      </dd>
      <div className="mt-1 text-[11px] text-[#71717a]">{sub}</div>
    </div>
  );
}
