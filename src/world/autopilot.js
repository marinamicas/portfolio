import * as THREE from 'three'
import { scene } from '../core/stage.js'
import { input } from '../core/input.js'
import { createFollower, planRoute } from '../core/route.js'
import { AUTOPILOT, BIKE, PALETTE, ROADS } from '../data/level.js'
import { bike } from './bike.js'
import { totems } from './totems.js'

/* ==========================================================================
   ROTA E PILOTO AUTOMÁTICO (a parte que aparece no jogo)

   Quem calcula o caminho é src/core/route.js (lógica pura, testada no Node). Este arquivo
   liga essa lógica ao jogo:
   1. TRAÇAR A ROTA (showRoute): calcula o caminho da bike até os recortes escolhidos na busca
      por tags e desenha no chão uma faixa de setas animadas (a "linha neon"), com um triângulo
      e um anel sobre cada recorte que será atropelado.
   2. PILOTO AUTOMÁTICO (startAutopilot): a bike percorre a rota sozinha. A cada quadro o motorista
      (createFollower) escreve no mesmo objeto `input` do teclado: por isso a bike acelera e curva
      exatamente como se alguém a estivesse pilotando. Só os recortes escolhidos são atropelados
      (checkHits recebe isRouteTarget como filtro).
   3. PARAR: qualquer tecla/botão de direção, arrastar a bike ou o botão "Parar" devolvem o controle.
      Janelas abertas só PAUSAM (a bike freia e, ao fechar a janela, ela retoma a rota).

   Regras do piloto automático: a bike fica imune às onças e o aviso de zoom/gestos não aparece;
   viagens e rebobinar cancelam a rota.

   Depende de: three, stage.js, input.js, route.js, level.js (AUTOPILOT, BIKE, ROADS, PALETTE),
   bike.js (posição) e totems.js (quais recortes estão de pé).
   Quem usa: main.js (stepAutopilot e updateRouteVisuals por quadro, isRouteTarget no atropelo)
   e ui/search.js (showRoute, startAutopilot, clearRoute, onRouteChange).

   Onde mexer:
   - Velocidade, curvas e desvios: AUTOPILOT em src/data/level.js.
   - Aparência da faixa: buildRibbon (largura RIBBON_WIDTH) e makeChevronTexture.
   - Aparência dos marcadores sobre os recortes: buildBeacon.
   ========================================================================== */

/** Estado público (lido pela interface: barra da rota, botões da busca). */
export const routeState = {
  active: false, // true enquanto a bike pilota sozinha
  showing: false, // true enquanto a rota está desenhada no chão
  total: 0, // quantos recortes a rota quer atropelar
  remaining: 0, // quantos ainda faltam
  length: 0, // comprimento da rota (m)
  paused: false, // true se uma janela aberta pausou o piloto
}

/** Largura da faixa neon no chão (m). */
const RIBBON_WIDTH = 0.7
/** Distância entre duas setas da faixa (m). */
const CHEVRON_SPACING = 2.4

/** Recortes que ainda precisam ser atropelados: id → totem. */
const remaining = new Map()
let route = null // rota atual de planRoute()
let follower = null // motorista da rota atual
let ribbon = null // malha da faixa
let ribbonTexture = null
const beacons = [] // marcadores sobre os recortes: { totem, group, cone, ring }
const listeners = []
let retries = 0 // quantas vezes a rota foi refeita no fim por recortes que ficaram para trás
let canDrive = () => true
let onFinishCb = null

/** Registra uma função chamada sempre que o estado da rota muda (a interface se atualiza). */
export const onRouteChange = (fn) => listeners.push(fn)
const notify = () => listeners.forEach((fn) => fn(routeState))

/**
 * Define quando o piloto automático pode começar (main.js: só com o jogo rodando e a bike livre).
 * @param {() => boolean} fn
 */
export const setDriveGuard = (fn) => (canDrive = fn)
/**
 * Função chamada quando o piloto automático termina a rota (main.js usa para mostrar "Você zerou!").
 * @param {() => void} fn
 */
export const onAutopilotFinish = (fn) => (onFinishCb = fn)

/** true se este recorte está na rota atual: usado para o piloto atropelar SÓ os escolhidos. */
export const isRouteTarget = (totem) => remaining.has(totem.item.id)

/* ---------------- Desenho da rota ---------------- */

/** Textura de setas (>) em fila: o brilho de cada seta tem um halo suave. */
function makeChevronTexture() {
  const c = document.createElement('canvas')
  c.width = 128
  c.height = 64
  const ctx = c.getContext('2d')
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const [width, alpha] of [[22, 0.25], [12, 0.6], [6, 1]]) {
    ctx.strokeStyle = `rgba(201,182,255,${alpha})`
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.moveTo(30, 12)
    ctx.lineTo(78, 32)
    ctx.lineTo(30, 52)
    ctx.stroke()
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.anisotropy = 4
  return tex
}

/**
 * Cria a faixa de setas ao longo dos pontos da rota: uma fita plana de 2 vértices por ponto.
 * As coordenadas de textura (uv.x) crescem 1 a cada CHEVRON_SPACING metros, então a textura
 * se repete como uma fila de setas apontando no sentido da marcha.
 */
function buildRibbon(pts) {
  const n = pts.length
  const pos = new Float32Array(n * 6)
  const uv = new Float32Array(n * 4)
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(n - 1, i + 1)]
    const len = Math.hypot(b.x - a.x, b.z - a.z) || 1
    const nx = (-(b.z - a.z) / len) * (RIBBON_WIDTH / 2) // normal à direita da marcha
    const nz = ((b.x - a.x) / len) * (RIBBON_WIDTH / 2)
    pos.set([pts[i].x + nx, 0.12, pts[i].z + nz, pts[i].x - nx, 0.12, pts[i].z - nz], i * 6)
    uv.set([i / CHEVRON_SPACING, 0, i / CHEVRON_SPACING, 1], i * 4)
  }
  const index = []
  for (let i = 0; i < n - 1; i++) index.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geo.setIndex(index)
  ribbonTexture = makeChevronTexture()
  const mat = new THREE.MeshBasicMaterial({
    map: ribbonTexture,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.frustumCulled = false // a faixa é comprida: nunca deixe o three.js "esconder" por engano
  mesh.renderOrder = 2
  return mesh
}

/** Marcador de um recorte-alvo: triângulo neon girando sobre o cartão + anel pulsante no chão. */
function buildBeacon(totem) {
  const group = new THREE.Group()
  const [x, z] = totem.item.position
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 3), new THREE.MeshBasicMaterial({ color: PALETTE.lilac }))
  cone.rotation.x = Math.PI // ponta para baixo, apontando para o cartão
  cone.position.set(x, totem.h + 1.9, z)
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 40),
    new THREE.MeshBasicMaterial({ color: PALETTE.lilac, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }),
  )
  ring.rotation.x = -Math.PI / 2
  ring.position.set(x, 0.14, z)
  group.add(cone, ring)
  scene.add(group)
  return { totem, group, cone, ring }
}

/** Remove da cena a faixa e os marcadores e libera a memória deles. */
function disposeVisuals() {
  if (ribbon) {
    scene.remove(ribbon)
    ribbon.geometry.dispose()
    ribbon.material.dispose()
    ribbonTexture?.dispose()
    ribbon = null
    ribbonTexture = null
  }
  for (const b of beacons.splice(0)) {
    scene.remove(b.group)
    b.cone.geometry.dispose()
    b.cone.material.dispose()
    b.ring.geometry.dispose()
    b.ring.material.dispose()
  }
}

/* ---------------- Planejar e desenhar ---------------- */

/** Configuração entregue ao planejador: AUTOPILOT + dados de BIKE. */
const config = () => ({ ...AUTOPILOT, maxSpeed: BIKE.maxSpeed, boostSpeed: BIKE.boostSpeed, turnRate: BIKE.turnRate })

/**
 * Calcula a rota a partir da posição atual da bike para os recortes em `remaining`
 * e a desenha. Recortes que não são alvo e continuam de pé viram obstáculos a contornar.
 * @returns {boolean} false se não há rota (nada a visitar)
 */
function replan() {
  disposeVisuals()
  const p = bike.body.position
  const targets = [...remaining.values()].map((t) => ({ id: t.item.id, x: t.mesh.position.x, z: t.mesh.position.z }))
  const obstacles = totems.filter((t) => t.alive && !remaining.has(t.item.id)).map((t) => ({ x: t.mesh.position.x, z: t.mesh.position.z }))
  route = planRoute({ roads: ROADS, start: { x: p.x, z: p.z }, targets, obstacles, config: config() })
  follower = route ? createFollower(route, config()) : null
  if (!route) return false
  ribbon = buildRibbon(route.pts)
  scene.add(ribbon)
  for (const t of remaining.values()) beacons.push(buildBeacon(t))
  routeState.length = route.length
  return true
}

/**
 * Traça a rota até os recortes `ids` que ainda não foram atropelados.
 * @param {Iterable<string>} ids ids dos recortes escolhidos na busca
 * @returns {{count:number, length:number}|null} resumo, ou null se não há nada a visitar
 */
export function showRoute(ids) {
  stopAutopilot()
  remaining.clear()
  const wanted = new Set(ids)
  for (const t of totems) if (t.alive && wanted.has(t.item.id)) remaining.set(t.item.id, t)
  routeState.total = remaining.size
  retries = 0
  if (!remaining.size || !replan()) {
    clearRoute()
    return null
  }
  routeState.remaining = remaining.size
  routeState.showing = true
  notify()
  return { count: remaining.size, length: Math.round(route.length) }
}

/** Apaga a rota do chão e cancela o piloto automático. */
export function clearRoute() {
  stopAutopilot()
  remaining.clear()
  disposeVisuals()
  route = null
  follower = null
  Object.assign(routeState, { showing: false, total: 0, remaining: 0, length: 0, paused: false })
  notify()
}

/* ---------------- Piloto automático ---------------- */

/**
 * Liga o piloto automático: refaz a rota a partir de onde a bike está agora e começa a pilotar.
 * @returns {boolean} false se não foi possível (jogo parado, bike travada ou rota vazia)
 */
export function startAutopilot() {
  if (!canDrive() || !remaining.size) return false
  if (!replan()) return false
  routeState.active = true
  routeState.paused = false
  routeState.showing = true
  routeState.remaining = remaining.size
  bike.autopilot = true
  retries = 0
  notify()
  return true
}

/**
 * Desliga o piloto automático e devolve o controle à pessoa (a rota continua desenhada).
 * @returns {boolean} true se estava ligado
 */
export function stopAutopilot() {
  if (!routeState.active) return false
  routeState.active = false
  routeState.paused = false
  bike.autopilot = false
  input.forward = 0
  input.turn = 0
  input.boost = false
  notify()
  return true
}

/**
 * Avisa que um recorte foi atropelado: sai da lista de alvos e o marcador some.
 * @param {object} totem
 * @returns {number} quantos alvos ainda faltam
 */
export function noteHit(totem) {
  if (!remaining.delete(totem.item.id)) return remaining.size
  routeState.remaining = remaining.size
  notify()
  return remaining.size
}

/**
 * Passo do piloto automático (uma vez por quadro, DEPOIS de readInput): escreve em `input`
 * os mesmos comandos do teclado. Se uma janela abriu (`blocked`), só pausa: a bike freia e a
 * rota continua de onde parou. Se a pessoa mexer nos controles ou arrastar a bike, ele desliga.
 * @param {boolean} blocked true se uma janela cobre o jogo
 * @returns {{finished:boolean, stoppedByUser:boolean}}
 */
export function stepAutopilot(blocked) {
  const out = { finished: false, stoppedByUser: false }
  if (!routeState.active) return out
  if (bike.locked) {
    clearRoute() // rebobinar, viagem do inventário ou abertura: a rota antiga não vale mais
    return out
  }
  if (blocked) {
    if (!routeState.paused) {
      routeState.paused = true
      notify()
    }
    return out
  }
  if (routeState.paused) {
    routeState.paused = false
    notify()
  }
  // a pessoa assumiu: tecla, botão da tela ou arrasto (readInput já leu o teclado neste quadro)
  if (input.forward || input.turn || input.boost || bike.dragging) {
    stopAutopilot()
    out.stoppedByUser = true
    return out
  }
  const p = bike.body.position
  const cmd = follower.step(p.x, p.z, bike.heading, bike.speed)
  input.forward = cmd.forward
  input.turn = cmd.turn
  input.boost = cmd.boost
  if (ribbon) ribbon.geometry.setDrawRange(Math.max(0, follower.index - 2) * 6, Infinity) // some a parte já percorrida
  if (cmd.done) {
    if (remaining.size && retries < 2) {
      // algum alvo ficou para trás (ex.: a bike foi empurrada): refaz a rota a partir daqui
      retries++
      replan()
      routeState.remaining = remaining.size
      notify()
    } else {
      out.finished = true
      stopAutopilot()
      clearRoute()
      onFinishCb?.()
    }
  }
  return out
}

/**
 * Animação da rota (todo quadro): as setas correm no sentido da marcha e os marcadores
 * giram, sobem e descem. Marcadores de recortes já atropelados somem.
 * @param {number} time tempo total (s)
 * @param {number} dt tempo do quadro (s)
 */
export function updateRouteVisuals(time, dt) {
  if (!routeState.showing) return
  if (ribbonTexture) ribbonTexture.offset.x -= dt * 0.9
  for (const b of beacons) {
    const on = b.totem.alive && remaining.has(b.totem.item.id)
    b.group.visible = on
    if (!on) continue
    b.cone.rotation.y = time * 1.8
    b.cone.position.y = b.totem.h + 1.9 + Math.sin(time * 3 + b.totem.phase) * 0.25
    const pulse = (time * 0.9 + b.totem.phase * 0.3) % 1
    b.ring.scale.setScalar(0.85 + pulse * 0.45)
    b.ring.material.opacity = 0.9 * (1 - pulse)
  }
}
