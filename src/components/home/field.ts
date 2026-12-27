type Point = { x: number; y: number }
const clamp = (n: number) => Math.min(1, Math.max(0, n))

// A single pen stroke crosses the type, loops back and dots the i.
// The two segments meet with the same tangent above the last letter.
function flight(progress: number, dot: Point): Point {
  const loop = progress > .64
  const t = loop ? (progress - .64) / .36 : progress / .64
  const s = 1 - t
  const cubic = (a: number, b: number, c: number, d: number) =>
    s*s*s*a + 3*s*s*t*b + 3*s*t*t*c + t*t*t*d
  return loop
    ? { x: cubic(1.014, 1.088, dot.x, dot.x), y: cubic(.38, -.36, -.425, dot.y) }
    : { x: cubic(-.08, .19, .88, 1.014), y: cubic(.97, -.22, 1.92, .38) }
}

function surface(canvas: HTMLCanvasElement, width: number, height: number) {
  const scale = Math.min(2, devicePixelRatio)
  canvas.width = Math.round(canvas.clientWidth * scale)
  canvas.height = Math.round(canvas.clientHeight * scale)
  const ctx = canvas.getContext('2d')
  ctx?.setTransform(scale, 0, 0, scale, (canvas.width - width*scale)/2, (canvas.height - height*scale)/2)
  return ctx
}

export function starStroke(signature: HTMLElement) {
  const title = signature.querySelector('h1')!
  const letter = signature.querySelector<HTMLElement>('.letter')!
  const star = signature.querySelector<HTMLButtonElement>('#star')!
  const spark = star.querySelector('span')!
  const trail = signature.querySelector<HTMLCanvasElement>('#wave')!
  const dust = signature.querySelector<HTMLCanvasElement>('#dust')!
  let ink: CanvasRenderingContext2D | null = null
  let flecks: CanvasRenderingContext2D | null = null
  let width = 0, height = 0, radius = 0
  let dot: Point = { x: .64, y: .2 }

  function measure() {
    const rect = signature.getBoundingClientRect()
    const stem = letter.getBoundingClientRect()
    width = rect.width
    height = rect.height
    if (!width || !height) return
    const spacing = parseFloat(getComputedStyle(title).letterSpacing)
    dot = { x: (stem.left - rect.left + (stem.width - spacing) / 2) / width, y: .202 }
    // The target never moves. Only the glint inside it travels.
    star.style.left = dot.x * 100 + '%'
    star.style.top = dot.y * 100 + '%'
    radius = spark.offsetWidth / 2
    ink = null
    flecks = null
  }

  function finish() {
    title.style.removeProperty('--reveal')
    spark.style.removeProperty('transform')
    // Release backing stores once the stroke fades. The resting mark is all HTML.
    for (const canvas of [trail, dust]) canvas.width = canvas.height = 1
    ink = null
    flecks = null
  }

  function draw(elapsed: number) {
    if (!width || !height) return
    ink ??= surface(trail, width, height)
    flecks ??= surface(dust, width, height)
    const color = getComputedStyle(star).color
    const t = clamp(elapsed / 1490)
    const p = .5 - .5 * Math.cos(t * Math.PI)
    const point = flight(p, dot)
    const tail = clamp((1980 - elapsed) / 560)
    const landing = Math.sin(clamp((elapsed - 1340) / 420) * Math.PI)
    const size = (.85 + .15 * p + .32 * landing) * clamp(t * 8)
    const x = (point.x - dot.x) * width, y = (point.y - dot.y) * height
    spark.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (p-1)*270 + 'deg) scale(' + size + ')'
    title.style.setProperty('--reveal', (p < .64 ? point.x * 118 : 122) + '%')

    if (!ink || !flecks) return
    ink.clearRect(-width, -height, width * 3, height * 3)
    flecks.clearRect(-width, -height, width * 3, height * 3)
    ink.strokeStyle = flecks.fillStyle = color
    ink.lineCap = 'round'
    let last = point
    for (let i=1; i<=90; i++) {
      const age = i/90
      const previous = p - age * tail * .34
      if (previous < 0) break
      const pos = flight(previous, dot)
      const taper = (1-age) ** 2
      ink.beginPath()
      ink.moveTo(last.x * width, last.y * height)
      ink.lineTo(pos.x * width, pos.y * height)
      ink.lineWidth = Math.max(.3, radius * .28 * taper * tail)
      ink.globalAlpha = taper * tail * .95
      ink.stroke()
      last = pos
    }
    // Fixed launch points keep each spark attached to the stroke at low frame rates.
    for (let i=1; i<150; i++) {
      const time = i/150
      const age = (elapsed/1490 - time) / .33
      if (age < 0 || age >= 1) continue
      const pos = flight(.5 - .5 * Math.cos(time * Math.PI), dot)
      const spread = age * radius
      flecks.beginPath()
      flecks.arc(pos.x*width - spread*Math.sin(i*71), pos.y*height + spread*Math.cos(i*47)*2,
        (.6 + i%4 * .26) * (1-age*.5), 0, 2*Math.PI)
      flecks.globalAlpha = (1-age) * .92
      flecks.fill()
    }
  }
  return { measure, draw, finish }
}
