/* ==========================================================================
   TESTE DO PILOTO AUTOMÁTICO (roda no Node, sem navegador): node tests/piloto-automatico.test.mjs

   Simula a bike inteira — com a MESMA física de curva/aceleração de src/world/bike.js — seguindo
   a rota planejada por src/core/route.js, em vários cenários, e confere:
   1. a bike atropela TODOS os recortes escolhidos;
   2. ela NÃO encosta em nenhum recorte de pé que não foi escolhido (raio de acerto do jogo = 2 m);
   3. ela fica sempre perto das ruas (as árvores nascem a 5,6 m do centro delas);
   4. a viagem termina em tempo razoável.
   Sai com código 1 se algum cenário falhar (usado também pelo GitHub Actions).
   ========================================================================== */
import { AUTOPILOT, BIKE, ITEMS, ROADS } from '../src/data/level.js'
import { buildTagIndex, matchItems, normalize } from '../src/utils/tagIndex.js'
import { angleDelta, createFollower, planRoute } from '../src/core/route.js'

const config = { ...AUTOPILOT, maxSpeed: BIKE.maxSpeed, boostSpeed: BIKE.boostSpeed, turnRate: BIKE.turnRate }
const HIT_RADIUS = 2.0 // = largura do cartão / 2 + 0,8 (world/totems.js → checkHits)
const MAX_OFF_ROAD = 4.2 // m do centro da rua (as árvores ficam a 5,6 m; a bike tem ~1,35 m de raio de batida)

const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt))
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
function distSeg(px, pz, [ax, az], [bx, bz]) {
  const dx = bx - ax
  const dz = bz - az
  const l2 = dx * dx + dz * dz
  const t = l2 ? clamp(((px - ax) * dx + (pz - az) * dz) / l2, 0, 1) : 0
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t))
}
const roadDist = (x, z) => Math.min(...ROADS.map(([a, b]) => distSeg(x, z, a, b)))

/** Simula a viagem. Devolve { hit:Set, clipped:Set, maxOff, seconds, finished }. */
function simulate({ start, heading = 0, targetIds }) {
  const targets = ITEMS.filter((i) => targetIds.has(i.id)).map((i) => ({ id: i.id, x: i.position[0], z: i.position[1] }))
  const obstacles = ITEMS.filter((i) => !targetIds.has(i.id)).map((i) => ({ x: i.position[0], z: i.position[1] }))
  const route = planRoute({ roads: ROADS, start, targets, obstacles, config })
  if (!route) return { route: null }
  const follower = createFollower(route, config)
  let [x, z, h, v, turnAxis] = [start.x, start.z, heading, 0, 0]
  const alive = new Set(ITEMS.map((i) => i.id))
  const hit = new Set()
  const clipped = new Set()
  let maxOff = 0
  const dt = 1 / 60
  let t = 0
  let finished = false
  for (; t < 900; t += dt) {
    const cmd = follower.step(x, z, h, v)
    if (cmd.done && Math.abs(v) < 0.5) {
      finished = true
      break
    }
    const top = cmd.boost ? BIKE.boostSpeed : BIKE.maxSpeed
    v = damp(v, cmd.forward * top, cmd.forward ? BIKE.accel : BIKE.brake, dt)
    turnAxis = damp(turnAxis, cmd.turn, BIKE.turnSmoothing, dt)
    const grip = clamp(Math.abs(v) / 3, 0, 1)
    h += turnAxis * BIKE.turnRate * (BIKE.pivotFactor + (1 - BIKE.pivotFactor) * grip) * dt
    const px = x
    const pz = z
    x += -Math.sin(h) * v * dt
    z += -Math.cos(h) * v * dt
    if (Math.abs(v) >= 2) {
      for (const it of ITEMS) {
        if (!alive.has(it.id)) continue
        if (distSeg(it.position[0], it.position[1], [px, pz], [x, z]) < HIT_RADIUS) {
          alive.delete(it.id)
          ;(targetIds.has(it.id) ? hit : clipped).add(it.id)
        }
      }
    }
    if (follower.index > 25) maxOff = Math.max(maxOff, roadDist(x, z)) // ignora a aproximação inicial
  }
  return { route, hit, clipped, maxOff, seconds: t, finished }
}

const idx = buildTagIndex(ITEMS)
const byTag = (...tags) => matchItems(idx, tags.map(normalize), 'or')
const ids = (pred) => new Set(ITEMS.filter(pred).map((i) => i.id))
const nth = (group, n, off = 0) => ids((i) => i.group === group && (ITEMS.filter((j) => j.group === group).indexOf(i) + off) % n === 0)
const union = (...sets) => new Set(sets.flatMap((s) => [...s]))

const scenarios = [
  ['só a apresentação (primeiro recorte)', { start: { x: 0, z: 0 }, targetIds: new Set(['intro']) }],
  ['rua UX/UI Design inteira (17)', { start: { x: 0, z: 0 }, targetIds: ids((i) => i.group === 'design') }],
  ['tag "IA" (todas as ruas)', { start: { x: 0, z: 0 }, targetIds: byTag('IA') }],
  ['tag "Saúde" + "Games"', { start: { x: 0, z: 0 }, targetIds: byTag('Saúde', 'Games') }],
  ['um recorte de cada rua (alternados)', { start: { x: 0, z: 0 }, targetIds: union(nth('desenvolvimento', 2), nth('design', 3), nth('diversos', 4), nth('formacoes', 2)) }],
  ['todas as Formações', { start: { x: 0, z: 0 }, targetIds: ids((i) => i.group === 'formacoes') }],
  ['o último recorte de cada rua', { start: { x: 0, z: 0 }, targetIds: union(...['desenvolvimento', 'design', 'diversos', 'formacoes'].map((g) => ids((i) => i.id === ITEMS.filter((j) => j.group === g).at(-1).id))) }],
  ['partindo do meio da rua Diversos', { start: { x: -14, z: -300 }, heading: 0, targetIds: union(byTag('Games'), byTag('Docência')) }],
  ['partindo da floresta, fora da rua', { start: { x: 22, z: -10 }, heading: 1.0, targetIds: byTag('Educação') }],
  ['TODOS os recortes (58)', { start: { x: 0, z: 0 }, targetIds: new Set(ITEMS.map((i) => i.id)) }],
]

let failed = 0
for (const [name, sc] of scenarios) {
  const r = simulate(sc)
  const want = sc.targetIds.size
  const problems = []
  if (!r.route) problems.push('sem rota')
  else {
    if (r.hit.size !== want) problems.push(`atropelou ${r.hit.size}/${want} (faltou: ${[...sc.targetIds].filter((i) => !r.hit.has(i)).join(', ')})`)
    if (r.clipped.size) problems.push(`encostou em recortes NÃO escolhidos: ${[...r.clipped].join(', ')}`)
    if (r.maxOff > MAX_OFF_ROAD) problems.push(`saiu da rua: ${r.maxOff.toFixed(1)} m do centro`)
    if (!r.finished) problems.push('não terminou o trajeto')
  }
  const info = r.route ? `${want} recortes · rota ${r.route.length} m · ${r.seconds.toFixed(0)} s · desvio máx. ${r.maxOff.toFixed(1)} m` : ''
  console.log(`${problems.length ? '✗' : '✓'} ${name} — ${info}${problems.length ? '\n    ' + problems.join('\n    ') : ''}`)
  if (problems.length) failed++
}
console.log(failed ? `\n${failed} cenário(s) com problema` : '\nTodos os cenários passaram')
process.exit(failed ? 1 : 0)
