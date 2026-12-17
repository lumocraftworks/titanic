/*! Three.js and addons distributed under the MIT license. See ./three-license.txt */
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Water } from 'three/addons/objects/Water.js'
import { length, water, break as bow } from '../exterior/controls.json'

const frame = document.querySelector('.aerial')
const toggle = document.querySelector('.motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const centre = new T.Vector3(0, 1, length / 2 - bow)
const canvas = document.createElement('canvas')
canvas.setAttribute('aria-hidden', 'true')

async function exterior() {
  const url = './explore/shell.glb'
  try {
    const decoder = new DecompressionStream('brotli')
    const response = await fetch(url + '.br', { priority: 'low' })
    if (!response.ok) throw Error(response.status)
    const data = await new Response(response.body.pipeThrough(decoder)).arrayBuffer()
    return (await new GLTFLoader().parseAsync(data, './explore/')).scene
  } catch {
    return (await new GLTFLoader().loadAsync(url)).scene
  }
}

// Periodic wave slopes for Water's four moving normal samples.
function ripples() {
  const n = 256
  const bytes = new Uint8ClampedArray(n * n * 4)
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x * 2 * Math.PI / n, v = y * 2 * Math.PI / n
      const a = 7*u + 3*Math.sin(3*v + Math.sin(u*4)) + Math.cos(11*v)
      const b = 13*v + 3*Math.sin(5*u + Math.cos(v*7)) + Math.sin(14*u)
      bytes.set([128 + 17*Math.cos(a) + 9*Math.sin(21*u + b),
        128 + 24*Math.sin(b) + 13*Math.cos(32*v - a), 255, 255], (y*n+x)*4)
    }
  }
  const texture = new T.DataTexture(new Uint8Array(bytes.buffer), n, n)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.generateMipmaps = true
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.magFilter = T.LinearFilter
  texture.needsUpdate = true
  return texture
}

async function setup() {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(35, 1, 1, 12000)
  const ship = await exterior()
  ship.traverse(mesh => {
    if (mesh.isMesh) mesh.castShadow = mesh.receiveShadow = true
  })
  const sun = new T.DirectionalLight(0xffdfb1, 2.85)
  sun.target.position.copy(centre)
  sun.position.copy(centre).add(new T.Vector3(170, 135, -110))
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left:-145, right:145, top:95, bottom:-95, near:40, far:450 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.09
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  scene.add(ship, sun, sun.target, new T.HemisphereLight(0xd9edff, 0x63879c, 1.65))
  scene.background = new T.Color(0xacc6cf)
  scene.fog = new T.Fog(0xacc6cf, 490, 1550)
  const sea = new Water(new T.PlaneGeometry(14000, 14000), {
    textureWidth: 512, textureHeight: 512, waterNormals: ripples(),
    sunDirection: sun.position.clone().sub(centre).normalize(),
    sunColor: 0x917f68, waterColor: 0x09475c, distortionScale: 5, fog: true
  })
  sea.rotation.x = -Math.PI / 2
  sea.position.y = water
  sea.material.uniforms.size.value = 3
  scene.add(sea)
  frame.append(canvas)

  // Fit the projected hull and mastheads, including perspective at the near end.
  const bounds = new T.Box3().setFromObject(ship)
  const points = Array.from({ length: 8 }, (_, i) => new T.Vector3(
    i & 1 ? bounds.max.x : bounds.min.x,
    i & 2 ? bounds.max.y : water,
    i & 4 ? bounds.max.z : bounds.min.z
  ))
  const projected = new T.Box3(), point = new T.Vector3()
  // Coordinates in metres (starboard, up, aft). Each cut starts in motion.
  // Vertical framing gives the desktop headline space above the subject.
  const passes = [
    // Skim the waterline, tracking aft past the bow.
    { duration: 9, from: [27, -8, -58], to: [35, -3, -6],
      lookFrom: [4, -4, -27], lookTo: [11, -1, 26], fov: 39 },
    // Rise over the lifeboats and look inboard along the boat deck.
    { duration: 10, from: [22, 16, 9], to: [14, 22, 71],
      lookFrom: [9, 5, 35], lookTo: [4, 6, 97], fov: 43 },
    // Cross the stern quarter, looking forward along the ship.
    { duration: 8, from: [-78, 43, 246], to: [-34, 32, 272],
      lookFrom: [0, 0, 177], lookTo: [0, 2, 193], fov: 34 }
  ]
  const wideDuration = 5, revealDuration = 14
  const duration = passes.reduce((sum, shot) => sum + shot.duration, wideDuration + revealDuration)
  const position = new T.Vector3(), target = new T.Vector3()
  const compactLayout = matchMedia('(max-aspect-ratio: 3/2)')

  function direct(seconds, w, h) {
    const compact = compactLayout.matches
    const lift = compact ? 0 : 0.12
    let time = seconds % duration - wideDuration
    if (time >= 0) {
      for (const shot of passes) {
        if (time < shot.duration) {
          const t = time / shot.duration
          camera.position.fromArray(shot.from).lerp(position.fromArray(shot.to), t)
          camera.lookAt(target.fromArray(shot.lookFrom).lerp(position.fromArray(shot.lookTo), t))
          camera.fov = shot.fov + (compact ? 8 : 0)
          camera.setViewOffset(w, h, 0, -h*lift, w, h)
          return
        }
        time -= shot.duration
      }
    }

    // Pull away from the funnels and keep gliding through the loop boundary.
    // Match the poster at second zero. Ease the dolly to a stop at full width.
    const remaining = time < 0 ? 0 : 1 - time / revealDuration
    const close = T.MathUtils.smoothstep(remaining, 0, 1)
    const angle = -0.32 - 0.042 * (time < 0 ? time + wideDuration : time - revealDuration)
    const across = Math.cos(angle), along = Math.sin(angle)
    const elevation = 0.19 + 0.44*along*along + 0.07*Math.cos(angle*3)
    const distance = 270 + 85*across*across - 250*close
    camera.position.set(across*Math.cos(elevation), Math.sin(elevation), along*Math.cos(elevation))
      .multiplyScalar(distance).add(centre)
    camera.lookAt(centre)
    camera.updateMatrixWorld()
    projected.makeEmpty()
    for (const corner of points) {
      point.copy(corner).applyMatrix4(camera.matrixWorldInverse)
      projected.expandByPoint(point.divideScalar(-point.z))
    }
    const { min, max } = projected
    const spanX = (max.x - min.x) / (0.94*w/h)
    const spanY = (max.y - min.y) / (compact ? 0.75 : 0.63)
    const span = Math.pow(spanX**8 + spanY**8, 1/8)
    const fit = T.MathUtils.radToDeg(2*Math.atan(span / 2))
    camera.fov = T.MathUtils.lerp(fit, compact ? 36 : 29, close)
    const x = (min.x + max.x) / (2*span)
    const y = (min.y + max.y) / (2*span)
    camera.setViewOffset(w, h, h*x*(1-close), -h*(y*(1-close) + lift), w, h)
  }

  return seconds => {
    const w = frame.clientWidth, h = frame.clientHeight
    if (!w || !h) return
    const scale = Math.min(devicePixelRatio, 2, Math.sqrt(2100000 / (w*h)))
    const width = Math.round(w*scale), height = Math.round(h*scale)
    if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false)

    direct(seconds, w, h)
    sea.material.uniforms.time.value = seconds * 0.18
    renderer.render(scene, camera)
    if (!canvas.classList.contains('ready')) canvas.classList.add('ready')
  }
}

let draw, request, last, elapsed = 0, visible = false, loading = false, failed = false
let playing = !reduced.matches && !navigator.connection?.saveData

function tick(now) {
  request = null
  if (!last || now - last >= 32) {
    if (last) elapsed += Math.min(now - last, 100) / 1000
    last = now
    draw(elapsed)
  }
  if (!failed) request = requestAnimationFrame(tick)
}

function fallback() {
  failed = true
  cancelAnimationFrame(request)
  canvas.remove()
  toggle.hidden = true
}

function sync() {
  if (failed) return
  cancelAnimationFrame(request)
  last = 0
  toggle.hidden = !draw && playing
  toggle.textContent = playing ? 'Pause motion' : 'Play motion'
  if (!visible || document.hidden) return
  if (draw) {
    if (playing) request = requestAnimationFrame(tick)
    else draw(elapsed)
  } else if (playing && !loading) {
    loading = true
    setup().then(render => {
      draw = render
      sync()
    }).catch(fallback)
  }
}

canvas.addEventListener('webglcontextlost', fallback)
toggle.addEventListener('click', () => { playing = !playing; sync() })
reduced.addEventListener('change', () => { playing = !reduced.matches; sync() })
document.addEventListener('visibilitychange', sync)
new ResizeObserver(sync).observe(frame)
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }).observe(frame)
