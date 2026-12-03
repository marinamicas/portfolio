/* ==========================================================================
   ROTA E CONDUÇÃO DO PILOTO AUTOMÁTICO (lógica pura, sem three nem DOM)

   Este arquivo responde a duas perguntas:
   1. planRoute(): "por onde a bike deve passar para atropelar estes recortes?"
      → devolve a ROTA: uma linha de pontos (1 m entre eles) pelas ruas do mapa.
   2. createFollower(): "dado onde a bike está agora, quanto ela deve acelerar e virar?"
      → devolve os comandos (os mesmos do teclado) que mantêm a bike na rota.

   Como a rota é montada:
   - As ruas (ROADS de data/level.js) formam uma árvore: um tronco que se divide em ramos.
   - Cada recorte escolhido e a posição atual da bike viram "nós" dessa árvore.
   - A rota visita os ramos que têm recortes escolhidos, um depois do outro; o ramo mais
     comprido fica por último (a bike para ali, sem precisar voltar).
   - No fim de cada ramo que não é o último a bike faz um retorno em "U" e volta para o tronco.
   - Recortes que NÃO foram escolhidos e ainda estão de pé no meio da rua são contornados:
     a bike desvia para o lado (config.detour) e volta ao centro da rua nos escolhidos.
   - As esquinas são arredondadas e a velocidade cai nas curvas (a bike tem raio de curva mínimo).

   Por ser lógica pura, roda no Node: dá para simular a bike inteira num teste, sem navegador.
   Quem usa: world/autopilot.js (jogo) e, nos testes, um script que repete a física da bike.

   Convenções (as mesmas de world/bike.js): o chão é o plano XZ; heading 0 = olhando para -Z;
   heading positivo = virando para a esquerda; velocidade = (-sin h, -cos h) × m/s.
   ========================================================================== */

const TAU = Math.PI * 2
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
/** Degrau suave: 0 antes de `a`, 1 depois de `b`, curva em S entre os dois. */
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
/** Menor giro (rad) para ir da direção `from` até `to`, entre -π e π (positivo = para a esquerda). */
export function angleDelta(from, to) {
  let d = (to - from) % TAU
  if (d > Math.PI) d -= TAU
  if (d < -Math.PI) d += TAU
  return d
}

/* ---------------- Rede de ruas ---------------- */

/**
 * Transforma a lista de ruas (segmentos [[x1,z1],[x2,z2]]) numa rede de nós e trechos.
 * Pontas com a mesma coordenada viram o mesmo nó.
 * @param {number[][][]} roads ROADS de data/level.js
 * @returns {{nodes:{id:number,x:number,z:number}[], edges:{a:number,b:number}[]}}
 */
export function buildNetwork(roads) {
  const nodes = []
  const edges = []
  const byKey = new Map()
  const node = (x, z) => {
    const key = `${x},${z}`
    if (!byKey.has(key)) {
      byKey.set(key, nodes.length)
      nodes.push({ id: nodes.length, x, z })
    }
    return byKey.get(key)
  }
  for (const [[x1, z1], [x2, z2]] of roads) edges.push({ a: node(x1, z1), b: node(x2, z2) })
  return { nodes, edges }
}

/**
 * Cria (ou encontra) um nó no ponto da rede mais próximo de (x, z), dividindo o trecho se preciso.
 * Assim a posição da bike e cada recorte viram pontos "de verdade" da rede.
 * @returns {number} id do nó
 */
function insertPoint(net, x, z) {
  let best = null
  net.edges.forEach((e, i) => {
    const A = net.nodes[e.a]
    const B = net.nodes[e.b]
    const dx = B.x - A.x
    const dz = B.z - A.z
    const len2 = dx * dx + dz * dz || 1
    const t = clamp(((x - A.x) * dx + (z - A.z) * dz) / len2, 0, 1)
    const px = A.x + dx * t
    const pz = A.z + dz * t
    const d = Math.hypot(x - px, z - pz)
    if (!best || d < best.d) best = { i, t, px, pz, d }
  })
  const e = net.edges[best.i]
  if (best.t <= 1e-6) return e.a
  if (best.t >= 1 - 1e-6) return e.b
  const id = net.nodes.length
  net.nodes.push({ id, x: best.px, z: best.pz })
  net.edges.splice(best.i, 1, { a: e.a, b: id }, { a: id, b: e.b })
  return id
}

/* ---------------- Planejamento da rota ---------------- */

/**
 * Monta a rota que passa por todos os `targets`.
 *
 * @param {object} o
 * @param {number[][][]} o.roads ruas (ROADS)
 * @param {{x:number,z:number}} o.start onde a bike está agora
 * @param {{id:string,x:number,z:number}[]} o.targets recortes que devem ser atropelados
 * @param {{x:number,z:number}[]} o.obstacles recortes de pé que NÃO devem ser atropelados (serão contornados)
 * @param {object} o.config AUTOPILOT de data/level.js + { maxSpeed, boostSpeed, turnRate } de BIKE
 * @returns {null | {
 *   pts: {x:number,z:number}[], length: number, vlim: number[],
 *   hitOrder: string[]
 * }} null se não há o que visitar
 */
export function planRoute({ roads, start, targets, obstacles = [], config }) {
  if (!targets.length) return null
  const cfg = config
  const net = buildNetwork(roads)
  const startNode = insertPoint(net, start.x, start.z)
  const targetNode = new Set(targets.map((t) => insertPoint(net, t.x, t.z)))

  // vizinhos de cada nó, com o comprimento do trecho
  const adj = net.nodes.map(() => [])
  for (const e of net.edges) {
    const len = Math.hypot(net.nodes[e.a].x - net.nodes[e.b].x, net.nodes[e.a].z - net.nodes[e.b].z)
    adj[e.a].push({ to: e.b, len })
    adj[e.b].push({ to: e.a, len })
  }

  // 1) quais ramos (a partir da bike) têm recorte a visitar, e quanto "custa" cada um
  const info = []
  const measure = (n, parent) => {
    let cost = 0
    let need = targetNode.has(n)
    for (const { to, len } of adj[n]) {
      if (to === parent) continue
      const c = measure(to, n)
      if (c.need) {
        need = true
        cost += len + c.cost
      }
    }
    info[n] = { need, cost }
    return info[n]
  }
  measure(startNode, -1)

  // 2) ordem da visita: ramos menores primeiro; o maior fica por último (sem precisar voltar)
  const steps = [] // { from, to, kind:'out'|'back', extendStart, extendEnd, uturnAfter }
  const dirOf = (a, b) => {
    const dx = net.nodes[b].x - net.nodes[a].x
    const dz = net.nodes[b].z - net.nodes[a].z
    const l = Math.hypot(dx, dz) || 1
    return { x: dx / l, z: dz / l }
  }
  const visit = (n, parent, returning, inStep) => {
    const kids = adj[n]
      .filter((e) => e.to !== parent && info[e.to].need)
      .sort((a, b) => a.len + info[a.to].cost - (b.len + info[b.to].cost))
    if (kids.length === 0 && inStep !== null) {
      // ponta do ramo: segue um pouco além do recorte antes de voltar (ou parar)
      const d = dirOf(parent, n)
      let ahead = 0 // rua que ainda sobra depois deste ponto
      for (const e of adj[n]) {
        if (e.to === parent) continue
        const k = dirOf(n, e.to)
        if (k.x * d.x + k.z * d.z > 0.9) ahead = Math.max(ahead, e.len)
      }
      const ext = clamp(ahead - 4, 0, cfg.overshoot)
      steps[inStep].extendEnd = ext
      steps[inStep].uturnAfter = returning
    }
    kids.forEach((e, i) => {
      const last = i === kids.length - 1
      const back = returning || !last
      const out = steps.push({ from: n, to: e.to, kind: 'out', extendStart: 0, extendEnd: 0, uturnAfter: false }) - 1
      visit(e.to, n, back, out)
      if (back) {
        steps.push({ from: e.to, to: n, kind: 'back', extendStart: steps[out].uturnAfter ? steps[out].extendEnd : 0, extendEnd: 0, uturnAfter: false })
      }
    })
  }
  visit(startNode, -1, false, null)
  if (!steps.length) return null

  // 3) linha central de cada trecho (pontos a cada ~1 m)
  const P = (n) => net.nodes[n]
  const pieces = steps.map((st, k) => {
    const d = dirOf(st.from, st.to)
    const a = { x: P(st.from).x - d.x * st.extendStart, z: P(st.from).z - d.z * st.extendStart }
    const b = { x: P(st.to).x + d.x * st.extendEnd, z: P(st.to).z + d.z * st.extendEnd }
    return { k, st, d, a, b, len: Math.hypot(b.x - a.x, b.z - a.z), cutStart: 0, cutEnd: 0 }
  })
  // esquinas: corta o fim de um trecho e o começo do seguinte, que ganham uma curva suave
  const fillets = new Map() // k → pontos da curva entre o trecho k e o k+1
  for (let k = 0; k < pieces.length - 1; k++) {
    const p = pieces[k]
    const q = pieces[k + 1]
    if (p.st.uturnAfter) continue
    const cos = clamp(p.d.x * q.d.x + p.d.z * q.d.z, -1, 1)
    if (Math.acos(cos) < 0.05) continue
    const t = Math.min(cfg.cornerRadius, 0.45 * p.len, 0.45 * q.len)
    const c = { x: p.b.x, z: p.b.z }
    const A = { x: c.x - p.d.x * t, z: c.z - p.d.z * t }
    const B = { x: c.x + q.d.x * t, z: c.z + q.d.z * t }
    const n = Math.max(4, Math.ceil(t * 2.2))
    const pts = []
    for (let i = 0; i <= n; i++) {
      const u = i / n
      pts.push({ x: (1 - u) * (1 - u) * A.x + 2 * u * (1 - u) * c.x + u * u * B.x, z: (1 - u) * (1 - u) * A.z + 2 * u * (1 - u) * c.z + u * u * B.z })
    }
    p.cutEnd = t
    q.cutStart = t
    fillets.set(k, pts)
  }

  // 4) deslocamentos laterais (contorno dos recortes não escolhidos, mão dupla, retorno em U)
  const lateral = (piece, x, z, dStart, dEnd) => {
    const { st } = piece
    let base = 0
    if (st.kind === 'back') {
      const rampIn = st.extendStart > 0 ? 1 : smooth(piece.cutStart, piece.cutStart + 8, dStart)
      base = cfg.returnLane * rampIn * smooth(piece.cutEnd, piece.cutEnd + 8, dEnd)
    } else if (st.uturnAfter) {
      base = cfg.returnLane * (1 - smooth(4, 10, dEnd)) // desloca para a direita antes do retorno
    }
    let bump = 0
    for (const o of obstacles) {
      const d = Math.hypot(o.x - x, o.z - z)
      if (d < 11) bump = Math.max(bump, cfg.detour * (1 - smooth(3, 11, d)))
    }
    let off = Math.max(base, bump)
    if (st.kind === 'out') {
      // nos recortes escolhidos a bike volta para o centro da rua (é por ali que ela os atropela)
      for (const t of targets) off *= smooth(1.2, 5, Math.hypot(t.x - x, t.z - z))
    }
    return off
  }

  // 5) monta a linha final: trechos (com desvio lateral), curvas das esquinas e retornos em U
  const raw = []
  const pushPoint = (x, z) => {
    const last = raw[raw.length - 1]
    if (!last || Math.hypot(last.x - x, last.z - z) > 1e-4) raw.push({ x, z })
  }
  pieces.forEach((piece, k) => {
    const { a, d, len, st } = piece
    const n = Math.max(1, Math.round(len))
    const samples = []
    for (let i = 0; i <= n; i++) {
      const dStart = (i / n) * len
      samples.push({ x: a.x + d.x * dStart, z: a.z + d.z * dStart, dStart, dEnd: len - dStart })
    }
    const nx = -d.z // normal à direita do sentido de marcha
    const nz = d.x
    for (const s of samples) {
      if (s.dStart < piece.cutStart - 1e-6 || s.dEnd < piece.cutEnd - 1e-6) continue // trecho trocado pela curva
      const off = lateral(piece, s.x, s.z, s.dStart, s.dEnd)
      pushPoint(s.x + nx * off, s.z + nz * off)
    }
    if (fillets.has(k)) for (const f of fillets.get(k)) pushPoint(f.x, f.z)
    if (st.uturnAfter) {
      // retorno em U: meia-volta para a esquerda de raio `returnLane`, terminando na faixa da volta
      const E = piece.b
      const R = cfg.returnLane
      const cx = E.x
      const cz = E.z // centro do U = ponta do ramo
      for (let i = 1; i <= 16; i++) {
        const phi = (i / 16) * Math.PI
        pushPoint(cx + R * (Math.cos(phi) * nx + Math.sin(phi) * d.x), cz + R * (Math.cos(phi) * nz + Math.sin(phi) * d.z))
      }
    }
  })

  // 6) refaz os pontos a cada 1 m exato, calcula a curvatura e o limite de velocidade
  const pts = [raw[0]]
  let carry = 0
  for (let i = 1; i < raw.length; i++) {
    let a = raw[i - 1]
    const b = raw[i]
    let seg = Math.hypot(b.x - a.x, b.z - a.z)
    while (carry + seg >= 1) {
      const u = (1 - carry) / seg
      a = { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u }
      pts.push(a)
      seg = Math.hypot(b.x - a.x, b.z - a.z)
      carry = 0
    }
    carry += seg
  }
  const N = pts.length
  const heading = (i) => Math.atan2(-(pts[Math.min(N - 1, i + 1)].x - pts[Math.max(0, i - 1)].x), -(pts[Math.min(N - 1, i + 1)].z - pts[Math.max(0, i - 1)].z))
  const vlim = new Array(N)
  for (let i = 0; i < N; i++) {
    const turn = Math.abs(angleDelta(heading(Math.max(0, i - 2)), heading(Math.min(N - 1, i + 2)))) / 4 // rad por metro
    vlim[i] = clamp((cfg.turnSpeedFactor * cfg.turnRate) / Math.max(turn, 1e-6), 3.2, cfg.cruiseSpeed)
  }
  vlim[N - 1] = Math.min(vlim[N - 1], 3.2)
  for (let i = N - 2; i >= 0; i--) vlim[i] = Math.min(vlim[i], Math.sqrt(vlim[i + 1] * vlim[i + 1] + 2 * 3 * 1)) // freia a ~3 m/s²

  // 7) ordem em que os recortes serão atropelados (primeiro ponto da rota que passa perto de cada um)
  const hitOrder = []
  for (let i = 0; i < N; i++) {
    for (const t of targets) {
      if (!hitOrder.includes(t.id) && Math.hypot(pts[i].x - t.x, pts[i].z - t.z) < 1.5) hitOrder.push(t.id)
    }
  }

  return { pts, length: N - 1, vlim, hitOrder }
}

/* ---------------- Condução ---------------- */

/**
 * Cria o "motorista": a cada quadro recebe a posição, a direção e a velocidade da bike e
 * devolve os comandos do teclado (frente, curva, turbo) que a mantêm na rota.
 * Técnica: "pure pursuit" — a bike sempre aponta para um ponto da rota alguns metros à frente.
 *
 * @param {{pts:{x:number,z:number}[], vlim:number[]}} route rota de planRoute()
 * @param {object} cfg AUTOPILOT + { maxSpeed, boostSpeed } de BIKE
 */
export function createFollower(route, cfg) {
  const { pts, vlim } = route
  const N = pts.length
  let idx = 0
  return {
    /** Índice do ponto da rota mais próximo da bike (1 ponto = 1 m). */
    get index() {
      return idx
    },
    /**
     * @param {number} x posição da bike
     * @param {number} z
     * @param {number} heading direção da bike (rad)
     * @param {number} speed velocidade atual (m/s)
     * @returns {{forward:number, turn:number, boost:boolean, done:boolean, progress:number, offRoute:number}}
     */
    step(x, z, heading, speed) {
      // ponto da rota mais perto da bike (só procura para a frente: nunca volta atrás)
      let bestD = Infinity
      for (let i = idx; i < Math.min(N, idx + 14); i++) {
        const d = (pts[i].x - x) ** 2 + (pts[i].z - z) ** 2
        if (d < bestD) {
          bestD = d
          idx = i
        }
      }
      const done = idx >= N - 2
      const look = clamp(cfg.lookahead[0] + Math.abs(speed) * 0.3, cfg.lookahead[0], cfg.lookahead[1])
      const T = pts[Math.min(N - 1, idx + Math.round(look))]
      const err = angleDelta(heading, Math.atan2(-(T.x - x), -(T.z - z)))
      let want = Math.min(cfg.cruiseSpeed, vlim[Math.min(N - 1, idx + 2)])
      want = Math.min(want, Math.max(4, cfg.cruiseSpeed * (1 - Math.abs(err) / 1.4))) // vira primeiro, acelera depois
      if (bestD > 25) want = Math.min(want, 8) // longe da rota (começo): vai com calma até ela
      if (done) want = 0
      const boost = want > cfg.maxSpeed + 0.01
      return {
        forward: want / (boost ? cfg.boostSpeed : cfg.maxSpeed),
        turn: clamp(err * 2.5, -1, 1),
        boost,
        done,
        progress: idx / Math.max(1, N - 1),
        offRoute: Math.sqrt(bestD),
      }
    },
  }
}
