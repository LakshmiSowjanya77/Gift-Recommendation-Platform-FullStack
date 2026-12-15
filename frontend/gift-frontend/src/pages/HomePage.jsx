
// import gift from '../assets/gift.png'
// import { Link } from 'react-router-dom'

// function HomePage() {
//   return (
//     <main  className="flex min-h-[75vh]  items-center justify-between bg-[#FFF8F5] text-black px-16">
//       <div className="flex w-[40%] flex-col items-start justify-center">
//       <h1 className="text-5xl font-bold leading-[1.3] bg-[repeating-linear-gradient(135deg,black_0px,black_2px,transparent_2px,transparent_5px)] bg-clip-text text-transparent">Find the perfect gift</h1>
//       <p className="mt-4 text-lg text-grey-400">
//         Discover thoughtful gift ideas for every person and occasion.
//       </p>
//       <Link
//   to="/find-a-gift"
//   className="mt-6 self-center rounded-lg bg-black px-5 py-2 text-white shadow-md"
// >
//   Find a Gift
// </Link>
//       </div>
//       <img className="w-[28rem] drop-shadow-[0_12px_12px_rgba(0,0,0,0.25)]" src={gift}  alt="Gift box" />
//     </main>
//   )
// }

// export default HomePage
import { useMemo } from 'react'
import gift2 from '../assets/gift2.png'

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const GLITTER_COLORS = ['#E8B4A0', '#D98B7A', '#C2536B', '#B76E79', '#F2A88A', '#E8746A']

function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6D2B79F5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeDot(rand, x, y, size, opacity) {
  return {
    x,
    y,
    size,
    opacity,
    color: GLITTER_COLORS[Math.floor(rand() * GLITTER_COLORS.length)],
  }
}

function density(y) {
  return Math.exp(-y / 18)
}

function generateDots(rand) {
  const dots = []
  const attempts = 6000
  const regionHeight = 45

  for (let i = 0; i < attempts; i++) {
    const x = rand() * 100
    const y = rand() * regionHeight
    const d = density(y)

    if (rand() < d) {
      const isBig = rand() < 0.15
      const size = isBig ? rand() * 2.5 + 1.8 : rand() * 1 + 0.4
      const opacity = Math.min(1, d * 0.6 + rand() * 0.35 + 0.2)
      dots.push(makeDot(rand, x, y, size, opacity))
    }
  }

  for (let i = 0; i < 30; i++) {
    const x = rand() * 100
    const y = rand() * 100
    dots.push(makeDot(rand, x, y, rand() * 1.4 + 0.5, rand() * 0.25 + 0.15))
  }

  return dots
}

function GlitterLayer() {
  const dots = useMemo(() => {
    const rand = mulberry32(42)
    return generateDots(rand)
  }, [])

  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full">
      {dots.map((dot, i) => (
        <g key={i} opacity={dot.opacity}>
          <circle cx={`${dot.x}%`} cy={`${dot.y}%`} r={dot.size} fill={dot.color} />
          <circle
            cx={`${dot.x + 0.15}%`}
            cy={`${dot.y - 0.15}%`}
            r={dot.size * 0.35}
            fill="#FFE9DE"
          />
        </g>
      ))}
    </svg>
  )
}

function HomePage() {
  return (
    <main className="relative flex min-h-[80vh] items-center justify-between overflow-hidden bg-[#0d0d0d] px-16 text-black">
      <GlitterLayer />

      <div className="relative z-10 flex w-[40%] flex-col items-start justify-center">
        {/* Eyebrow line */}
        <p className="mb-4 mt-20 text-lg text-[#d99a8c]">
          Thoughtful gifts for every moment
        </p>

       <h1
            className="
              text-4xl
              font-bold
              leading-[1.3]
              text-white
              md:text-5xl
            "
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, white 0px, white 2px, black 2px, black 5px)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Find the perfect gift
          </h1>

       <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Discover thoughtful gift ideas for every person and occasion.
          </p>


        <Link
          to="/find-a-gift"
          className="mt-6 flex items-center gap-2 self-start rounded-full  bg-[#d99a8c] px-6 py-3 font-semibold text-black shadow-lg transition hover:scale-105"
        >
          Find a Gift
          <ArrowRight size={18} />
        </Link>
      </div>

      <img
        className="relative z-10 w-[28rem] drop-shadow-[0_12px_12px_rgba(0,0,0,0.25)]"
        src={gift2}
        alt="Gift box"
      />
    </main>
  )
}

export default HomePage