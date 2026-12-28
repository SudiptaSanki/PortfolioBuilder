// Kicks & Crate — live 2D drop floor.
// matter-js rigid bodies drive Vue-rendered, hand-drawn SVG merch elements:
// the DOM stays semantic (buttons for keyboard users, real text for screen
// readers) while the engine owns mass, friction, restitution, collisions,
// pointer dragging, throwing, zero-G and floor shakes.
import Matter from 'matter-js'

const {
  Engine,
  World,
  Bodies,
  Body,
  Composite,
  Constraint,
  Events,
  Sleeping,
} = Matter

const STEP = 1000 / 60
const CAT_WALL = 0x0001
const CAT_ITEM = 0x0002
const CAT_MUTED = 0x0004
const MASK_LIVE = CAT_WALL | CAT_ITEM

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
const hash = (i) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

export function createFloor({ stage, items, reducedMotion = false, onActivate, onHover, onShake, onDrag }) {
  const els = new Map()
  stage.querySelectorAll('[data-merch]').forEach((el) => els.set(el.dataset.merch, el))

  const engine = Engine.create({
    gravity: { x: 0, y: 1, scale: 0.0016 },
    enableSleeping: true,
  })
  engine.positionIterations = 8
  engine.velocityIterations = 6
  engine.constraintIterations = 3
  const world = engine.world

  const state = {
    W: 0,
    H: 0,
    scale: 1,
    filter: 'all',
    gravityOn: true,
    shakeCount: 0,
    reshuffleCount: 0,
    dropCount: 0,
    dragCount: 0,
    tapCount: 0,
    collisions: 0,
    lastCollisionAt: 0,
    dragId: null,
    hoverId: null,
    ready: false,
  }

  /** @type {{item:any, body:any, el:HTMLElement, w:number, h:number, r:number}[]} */
  let units = []
  /** @type {{left:any,right:any,floor:any,ceiling:any}|null} */
  let walls = null
  let raf = 0
  let lastNow = 0
  let accumulator = 0
  let destroyed = false

  // Pointer state
  let drag = null
  let hoverRaf = 0
  let lastHoverPoint = null
  let activePointerId = null

  // ---------- geometry helpers ----------
  const measure = () => {
    const r = stage.getBoundingClientRect()
    return { W: Math.max(240, Math.round(r.width)), H: Math.max(240, Math.round(r.height)) }
  }

  const scaleFor = (W) => clamp(W / 1150, 0.6, 1.24)

  function buildWalls(W, H) {
    const T = 600
    const opts = {
      isStatic: true,
      restitution: 0.42,
      friction: 0.9,
      frictionStatic: 1,
      label: 'wall',
      collisionFilter: { category: CAT_WALL, mask: 0xffffffff },
    }
    const floor = Bodies.rectangle(W / 2, H + T / 2, W + T * 4, T, opts)
    const left = Bodies.rectangle(-T / 2, H / 2, T, H * 6, opts)
    const right = Bodies.rectangle(W + T / 2, H / 2, T, H * 6, opts)
    // Thin ceiling just above the top edge; it only takes part in zero-G so
    // merch can drop in from above the stage under normal gravity.
    const ceiling = Bodies.rectangle(W / 2, -90, W + T * 4, 100, opts)
    return { floor, left, right, ceiling }
  }

  function makeBody(item, idx, pos) {
    const s = state.scale
    const w = Math.round(item.w * s)
    const h = Math.round(item.h * s)
    const common = {
      label: item.id,
      density: item.density,
      restitution: item.restitution,
      friction: item.friction,
      frictionStatic: 0.9,
      frictionAir: item.frictionAir,
      slop: 0.02,
      collisionFilter: { category: CAT_ITEM, mask: MASK_LIVE },
    }
    let body
    if (item.shape === 'circle') {
      body = Bodies.circle(pos.x, pos.y, w / 2, {
        ...common,
        restitution: clamp(item.restitution + 0.04, 0, 0.7),
      })
      body._r = w / 2
    } else {
      const chamfer = Math.min(item.chamfer * s, w / 4, h / 4)
      body = Bodies.rectangle(pos.x, pos.y, w, h, {
        ...common,
        chamfer: chamfer > 0.5 ? { radius: chamfer } : undefined,
      })
    }
    body._itemId = item.id
    body._idx = idx
    body._w = w
    body._h = h
    return { item, body, el: els.get(item.id), w, h }
  }

  function slotPositions(W, H, mode = 'drop') {
    const n = items.length
    const pad = Math.max(14, W * 0.04)
    const usable = W - pad * 2
    const s = state.scale
    const out = new Array(n)
    if (mode === 'reshape') {
      for (let i = 0; i < n; i++) {
        const x = pad + hash(i * 3.3 + 1) * usable
        const y = -(20 + hash(i * 5.7 + 2) * (H * 0.55)) - (items[i].h * s) / 2
        out[i] = { x: clamp(x, pad, W - pad), y, angle: (hash(i * 9.1 + 3) - 0.5) * 1.5 }
      }
      return out
    }
    // Tidy shelf rows near the top of the stage (no overlap at spawn, so no
    // solver pop). Under gravity the whole shelf slides down and settles into
    // a loose crate pile at the bottom in about a second.
    const gap = Math.max(6, 10 * s)
    const rows = []
    let row = []
    let rowW = 0
    let rowH = 0
    for (let i = 0; i < n; i++) {
      const w = items[i].w * s
      const h = items[i].h * s
      if (row.length && rowW + w > usable && row.length > 1) {
        rows.push({ cells: row, w: rowW, h: rowH })
        row = []
        rowW = 0
        rowH = 0
      }
      row.push({ i, w, h })
      rowW += w + gap
      rowH = Math.max(rowH, h)
    }
    if (row.length) rows.push({ cells: row, w: rowW, h: rowH })

    // Keep the shelves clear of the header; on short stages the whole shelf
    // stacks above the top edge and cascades in instead.
    const totalH = rows.reduce((acc, r) => acc + r.h + gap + 4, 0)
    let yTop = Math.min(Math.max(72, H * 0.1), Math.max(72, H * 0.3))
    if (yTop + totalH > H * 0.82) yTop = -(totalH - 4)
    for (const r of rows) {
      let x = pad + Math.max(0, (usable - (r.w - gap)) / 2)
      for (const c of r.cells) {
        out[c.i] = {
          x: x + c.w / 2,
          y: yTop + r.h / 2,
          angle: 0,
        }
        x += c.w + gap
      }
      yTop += r.h + gap + 4
    }
    return out
  }

  function rebuild(preserve) {
    Engine.clear(engine)
    Composite.clear(world, false, true)
    units = []
    const { W, H } = measure()
    state.W = W
    state.H = H
    state.scale = scaleFor(W)
    walls = buildWalls(W, H)
    walls.ceiling.collisionFilter.mask = state.gravityOn ? 0 : 0xffffffff
    World.add(world, [walls.floor, walls.left, walls.right, walls.ceiling])

    const prev = preserve && preserve.length ? preserve : null
    const slots = slotPositions(W, H, 'drop')

    items.forEach((item, i) => {
      let pos = slots[i]
      let angle = pos.angle
      if (prev && prev[i]) {
        pos = { x: prev[i].nx * W, y: prev[i].ny * H }
        angle = prev[i].angle
      }
      const unit = makeBody(item, i, pos)
      Body.setAngle(unit.body, angle)
      if (!prev) {
        Body.setVelocity(unit.body, { x: (hash(i * 2.1) - 0.5) * 1.6, y: 2 + hash(i * 3.7) * 3 })
        Body.setAngularVelocity(unit.body, (hash(i * 5.3) - 0.5) * 0.05)
      }
      unit.el.style.width = unit.w + 'px'
      unit.el.style.height = unit.h + 'px'
      unit.el.style.borderRadius = item.shape === 'circle' ? '50%' : ''
      World.add(world, unit.body)
      units.push(unit)
      syncEl(unit)
    })
    applyFilterToBodies()
    setGravityBodies(false)
    state.ready = true
  }

  function snapshotNormalized() {
    if (!state.W || !state.H) return null
    return units.map((u) => ({
      nx: clamp(u.body.position.x / state.W, 0.04, 0.96),
      ny: clamp(u.body.position.y / state.H, 0.04, 0.92),
      angle: u.body.angle,
    }))
  }

  function syncEl(u) {
    const b = u.body
    u.el.style.transform = `translate3d(${(b.position.x - u.w / 2).toFixed(2)}px, ${(
      b.position.y -
      u.h / 2
    ).toFixed(2)}px, 0) rotate(${b.angle.toFixed(4)}rad)`
  }

  function render() {
    for (let i = 0; i < units.length; i++) syncEl(units[i])
  }

  // ---------- modes ----------
  function setGravityBodies(on) {
    for (const u of units) {
      const b = u.body
      if (b.isStatic) continue
      Sleeping.set(b, false)
      if (on) {
        // drop back down
      } else {
        b.frictionAir = 0.0035
        const dir = hash(b._idx * 2.3 + state.shakeCount + 1) - 0.5
        Body.setVelocity(b, {
          x: clamp(b.velocity.x * 0.2 + dir * 3.2, -4, 4),
          y: clamp(b.velocity.y * 0.2 - (1.4 + hash(b._idx + 7) * 3.4), -6, 0),
        })
        Body.setAngularVelocity(b, (hash(b._idx * 3.1 + 9) - 0.5) * 0.09)
      }
    }
  }

  function setGravity(on) {
    on = !!on
    if (state.gravityOn === on) return state.gravityOn
    state.gravityOn = on
    engine.gravity.y = on ? 1 : 0
    if (walls) walls.ceiling.collisionFilter.mask = on ? 0 : 0xffffffff
    setGravityBodies(on)
    if (on) {
      for (const u of units) u.body.frictionAir = u.item.frictionAir
    } else {
      for (const u of units) u.body.frictionAir = 0.0035
    }
    return state.gravityOn
  }

  function toggleGravity() {
    return setGravity(!state.gravityOn)
  }

  function shake() {
    state.shakeCount++
    for (const u of units) {
      const b = u.body
      if (b.isStatic || isMuted(u.item)) continue
      Sleeping.set(b, false)
      const dx = (Math.random() - 0.5) * 14
      const dy = -(4 + Math.random() * 12)
      Body.setVelocity(b, {
        x: clamp(b.velocity.x + dx, -22, 22),
        y: clamp(b.velocity.y + dy, -26, 22),
      })
      Body.setAngularVelocity(b, clamp(b.angularVelocity + (Math.random() - 0.5) * 0.36, -0.5, 0.5))
    }
    onShake?.()
    return state.shakeCount
  }

  function reshuffle() {
    state.reshuffleCount++
    const { W, H } = state
    const slots = slotPositions(W, H, 'reshape')
    units.forEach((u, i) => {
      const b = u.body
      Sleeping.set(b, false)
      Body.setPosition(b, { x: slots[i].x, y: slots[i].y })
      Body.setAngle(b, slots[i].angle)
      Body.setVelocity(b, { x: (Math.random() - 0.5) * 2.4, y: 0 })
      Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.12)
    })
    return state.reshuffleCount
  }

  function drop() {
    state.dropCount++
    const { W, H } = state
    const slots = slotPositions(W, H, 'drop')
    units.forEach((u, i) => {
      const b = u.body
      Sleeping.set(b, false)
      Body.setPosition(b, { x: slots[i].x, y: slots[i].y })
      Body.setAngle(b, slots[i].angle)
      Body.setVelocity(b, { x: (hash(i + state.dropCount * 7.3) - 0.5) * 1.8, y: 2 + hash(i * 1.9 + state.dropCount) * 3 })
      Body.setAngularVelocity(b, (hash(i * 1.7 + state.dropCount) - 0.5) * 0.05)
    })
    render()
    return state.dropCount
  }

  // ---------- filter ----------
  const isMuted = (item) => state.filter !== 'all' && item.category !== state.filter

  function applyFilterToBodies() {
    for (const u of units) {
      const muted = isMuted(u.item)
      u.body.collisionFilter.category = muted ? CAT_MUTED : CAT_ITEM
      u.body.collisionFilter.mask = muted ? CAT_WALL : MASK_LIVE
      if (muted) {
        Sleeping.set(u.body, false)
      }
    }
  }

  function setFilter(id) {
    if (!['all', 'drops', 'zines', 'popups'].includes(id)) id = 'all'
    state.filter = id
    applyFilterToBodies()
    return state.filter
  }

  // ---------- pointer: drag, throw, tap ----------
  function pointFromEvent(e) {
    const r = stage.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function containsPoint(u, p, pad = 0) {
    const b = u.body
    const dx = p.x - b.position.x
    const dy = p.y - b.position.y
    if (u.item.shape === 'circle') {
      return dx * dx + dy * dy <= (b._r + pad) ** 2
    }
    const cos = Math.cos(-b.angle)
    const sin = Math.sin(-b.angle)
    const lx = dx * cos - dy * sin
    const ly = dx * sin + dy * cos
    return Math.abs(lx) <= u.w / 2 + pad && Math.abs(ly) <= u.h / 2 + pad
  }

  function hitTest(p, coarse = false) {
    const pad = coarse ? 7 : 2
    for (let i = units.length - 1; i >= 0; i--) {
      const u = units[i]
      if (isMuted(u.item)) continue
      if (containsPoint(u, p, pad)) return u
    }
    return null
  }

  function localPoint(u, p) {
    const b = u.body
    const dx = p.x - b.position.x
    const dy = p.y - b.position.y
    const cos = Math.cos(-b.angle)
    const sin = Math.sin(-b.angle)
    return { x: dx * cos - dy * sin, y: dx * sin + dy * cos }
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return
    const p = pointFromEvent(e)
    const coarse = e.pointerType !== 'mouse'
    const hit = hitTest(p, coarse)
    if (!hit) return
    if (e.target.closest && e.target.closest('button, a')) return
    e.preventDefault()
    activePointerId = e.pointerId
    try {
      stage.setPointerCapture(e.pointerId)
    } catch (_) {}
    Sleeping.set(hit.body, false)
    const lp = localPoint(hit, p)
    const constraint = Constraint.create({
      pointA: { x: p.x, y: p.y },
      bodyB: hit.body,
      pointB: lp,
      stiffness: 0.16,
      damping: 0.14,
      length: 0,
      render: { visible: false },
    })
    World.add(world, constraint)
    drag = {
      unit: hit,
      constraint,
      pointerId: e.pointerId,
      startX: p.x,
      startY: p.y,
      startT: performance.now(),
      dist: 0,
      moved: false,
      samples: [{ t: performance.now(), x: p.x, y: p.y }],
    }
    setHover(hit.item.id)
    stage.classList.add('is-grabbing')
    onDrag?.(true, hit.item.id)
  }

  function onPointerMove(e) {
    const p = pointFromEvent(e)
    if (drag && e.pointerId === drag.pointerId) {
      drag.constraint.pointA = { x: p.x, y: p.y }
      const movedBy = Math.hypot(p.x - drag.startX, p.y - drag.startY)
      if (movedBy > drag.dist) drag.dist = movedBy
      if (movedBy > 6) drag.moved = true
      drag.samples.push({ t: performance.now(), x: p.x, y: p.y })
      if (drag.samples.length > 6) drag.samples.shift()
      Sleeping.set(drag.unit.body, false)
      return
    }
    // hover feedback (throttled)
    lastHoverPoint = { p, coarse: e.pointerType !== 'mouse' }
    if (!hoverRaf) {
      hoverRaf = requestAnimationFrame(() => {
        hoverRaf = 0
        if (!lastHoverPoint) return
        const h = hitTest(lastHoverPoint.p, lastHoverPoint.coarse)
        setHover(h ? h.item.id : null)
      })
    }
  }

  function endDrag(e, cancelled) {
    if (!drag || (e && e.pointerId !== drag.pointerId)) return
    const d = drag
    drag = null
    activePointerId = null
    try {
      stage.releasePointerCapture(d.pointerId)
    } catch (_) {}
    World.remove(world, d.constraint)
    stage.classList.remove('is-grabbing')
    onDrag?.(false, null)
    const body = d.unit.body
    Sleeping.set(body, false)
    if (!cancelled && d.moved) {
      // Throw: velocity from the tail of the pointer trail.
      const now = performance.now()
      const tail = d.samples.filter((s) => now - s.t < 110)
      let vx = body.velocity.x * 0.35
      let vy = body.velocity.y * 0.35
      if (tail.length >= 2) {
        const a = tail[0]
        const b = tail[tail.length - 1]
        const dt = Math.max(8, b.t - a.t)
        vx = ((b.x - a.x) / dt) * STEP * 0.9
        vy = ((b.y - a.y) / dt) * STEP * 0.9
      }
      const mag = Math.hypot(vx, vy)
      const cap = 34
      if (mag > cap) {
        vx = (vx / mag) * cap
        vy = (vy / mag) * cap
      }
      Body.setVelocity(body, { x: vx, y: vy })
      Body.setAngularVelocity(body, clamp(body.angularVelocity + vx * 0.004, -0.32, 0.32))
      state.dragCount++
    }
    if (!cancelled && !d.moved && performance.now() - d.startT < 600) {
      state.tapCount++
      onActivate?.(d.unit.item.id)
    }
    if (e && e.pointerType !== 'mouse') setHover(null)
  }

  function onPointerCancel(e) {
    endDrag(e, true)
  }

  function onPointerLeave() {
    if (!drag) setHover(null)
  }

  function setHover(id) {
    if (state.hoverId === id) return
    state.hoverId = id
    stage.classList.toggle('is-over', !!id)
    onHover?.(id)
  }

  // ---------- loop ----------
  function frame(now) {
    if (destroyed) return
    let dt = now - lastNow
    lastNow = now
    if (dt > 120) dt = 16.6667
    accumulator += dt
    let steps = 0
    while (accumulator >= STEP && steps < 3) {
      Engine.update(engine, STEP)
      accumulator -= STEP
      steps++
    }
    if (steps === 3) accumulator = 0
    render()
    raf = requestAnimationFrame(frame)
  }

  // ---------- lifecycle ----------
  function start() {
    rebuild()
    Events.on(engine, 'collisionStart', (ev) => {
      state.collisions += ev.pairs.length
      state.lastCollisionAt = performance.now()
    })
    stage.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerup', endDrag)
    stage.addEventListener('pointercancel', onPointerCancel)
    stage.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('blur', onPointerCancel)

    resObserver.observe(stage)
    lastNow = performance.now()
    raf = requestAnimationFrame(frame)
  }

  let resizeTimer = 0
  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      if (destroyed) return
      const { W, H } = measure()
      if (W === state.W && H === state.H) return
      const snap = snapshotNormalized()
      // keep mode & filter; re-apply positions scaled to new stage
      rebuild(snap)
      if (!state.gravityOn) {
        engine.gravity.y = 0
        for (const u of units) u.body.frictionAir = 0.0035
      }
    }, 140)
  }
  const resObserver = new ResizeObserver(onResize)

  function destroy() {
    destroyed = true
    cancelAnimationFrame(raf)
    if (hoverRaf) cancelAnimationFrame(hoverRaf)
    resObserver.disconnect()
    stage.removeEventListener('pointerdown', onPointerDown)
    stage.removeEventListener('pointermove', onPointerMove)
    stage.removeEventListener('pointerup', endDrag)
    stage.removeEventListener('pointercancel', onPointerCancel)
    stage.removeEventListener('pointerleave', onPointerLeave)
    window.removeEventListener('blur', onPointerCancel)
    World.clear(world, false)
    Engine.clear(engine)
  }

  const api = {
    start,
    destroy,
    setGravity,
    toggleGravity,
    shake,
    reshuffle,
    drop,
    setFilter,
    hitTest,
    get filter() {
      return state.filter
    },
    get state() {
      return state
    },
    getBodies() {
      return units.map((u) => ({
        id: u.item.id,
        category: u.item.category,
        shape: u.item.shape,
        x: +u.body.position.x.toFixed(2),
        y: +u.body.position.y.toFixed(2),
        vx: +u.body.velocity.x.toFixed(3),
        vy: +u.body.velocity.y.toFixed(3),
        speed: +Math.hypot(u.body.velocity.x, u.body.velocity.y).toFixed(3),
        angle: +u.body.angle.toFixed(4),
        w: u.w,
        h: u.h,
        sleeping: u.body.isSleeping,
        muted: isMuted(u.item),
      }))
    },
    getSummary() {
      const bodies = api.getBodies()
      const visible = bodies.filter((b) => !b.muted)
      return {
        count: bodies.length,
        visible: visible.length,
        moving: visible.filter((b) => b.speed > 0.25 && !b.sleeping).length,
        gravityOn: state.gravityOn,
        gravityY: engine.gravity.y,
        filter: state.filter,
        shakeCount: state.shakeCount,
        reshuffleCount: state.reshuffleCount,
        dropCount: state.dropCount,
        dragCount: state.dragCount,
        tapCount: state.tapCount,
        collisions: state.collisions,
        hoverId: state.hoverId,
        dragId: drag ? drag.unit.item.id : null,
        W: state.W,
        H: state.H,
        scale: +state.scale.toFixed(3),
        reducedMotion,
      }
    },
    /** Snapshot of the whole scene, used for tests + remixing. */
    sample() {
      return { summary: api.getSummary(), bodies: api.getBodies() }
    },
  }

  return api
}
