import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type CSSProperties } from 'react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { DimensionLine } from '../components/DimensionLine'
import { Picture } from '../components/Picture'
import { site } from '../data/site'
import { useElementSize } from '../hooks/useElementSize'

/** Ink widths of the poster lines in em, measured from League Gothic without its side bearings. */
const posterMetrics = {
  '--poster-word-em': 2.625,
} as CSSProperties
const posterLines = [
  { text: 'ENGI', em: 1.205 },
  { text: 'NEER', em: 1.35 },
]

function PosterWord() {
  let index = 0
  return (
    <div aria-hidden="true" className="poster-word" style={posterMetrics}>
      {posterLines.map(({ text, em }) => (
        <span key={text} className="poster-line" style={{ '--poster-em': em } as CSSProperties}>
          {[...text].map((letter) => {
            const delay = `${index++ * 45}ms`
            return (
              <span
                key={delay}
                className="poster-letter rise"
                style={{ '--delay': delay } as CSSProperties}
              >
                {letter}
              </span>
            )
          })}
        </span>
      ))}
    </div>
  )
}

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const [posterRef, posterSize] = useElementSize<HTMLDivElement>()
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const posterY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90])

  return (
    <section
      ref={section}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col [@media(min-width:40rem)_and_(max-height:31rem)_and_(orientation:landscape)]:min-h-[42rem] overflow-hidden pt-18"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(60%_55%_at_62%_38%,#2a0d13_0%,transparent_70%)]"
      />

      <div className="shell absolute inset-x-0 top-18 -z-10 pt-4 wide:pt-3">
        <m.div style={{ y: posterY }}>
          <DimensionLine length={posterSize?.width} className="mb-3 hidden wide:flex" />
          <div className="poster" ref={posterRef}>
            <PosterWord />
          </div>
        </m.div>
      </div>

      <div className="portrait-in pointer-events-none absolute right-1/2 -z-10 w-[min(98vw,30rem)] translate-x-1/2 top-[40vw] wide:top-auto wide:right-[7%] wide:bottom-0 wide:w-[min(47vw,74svh)] wide:translate-x-0">
        <Picture
          name="portrait/hero"
          widths={[460, 690]}
          width={690}
          height={844}
          sizes="(min-width: 64rem) 47vw, (orientation: landscape) and (max-height: 31rem) 40vw, 30rem"
          alt="Vihanga Tharuka smiling, wearing a dark suit and patterned tie"
          className="portrait-fade h-auto w-full"
          priority
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-ink from-25% via-ink/80 via-55% to-transparent wide:hidden"
      />

      <div className="shell mt-auto pt-[min(122vw,34rem)] pb-10 wide:pt-0 wide:pb-12">
        <div className="max-w-xl wide:max-w-[46%]">
          <h1
            id="hero-title"
            className="text-[clamp(3.25rem,14vw,4.5rem)] wide:text-[clamp(3rem,min(8.2vw,14.5svh),8.5rem)] [@media(min-width:40rem)_and_(max-height:50rem)_and_(orientation:landscape)]:text-[clamp(2.75rem,min(7vw,12svh),6rem)] leading-[0.96] font-semibold tracking-[-0.045em]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="rise block" style={{ '--delay': '250ms' } as CSSProperties}>
                Vihanga
              </span>
            </span>
            <span className="-mt-[0.08em] block overflow-hidden pb-[0.08em]">
              <span className="rise block" style={{ '--delay': '330ms' } as CSSProperties}>
                Tharuka
              </span>
            </span>
          </h1>
          <p className="mt-5 text-lg font-medium text-ember wide:text-xl">
            {site.roles.map((role, index) => (
              <span key={role} className="inline-block whitespace-pre max-sm:block">
                {role}
                {index < site.roles.length - 1 && <span className="max-sm:hidden"> | </span>}
              </span>
            ))}
          </p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-paper/85 wide:text-lg">
            {site.statement}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="group flex h-13 items-center gap-3 bg-crimson px-6 font-medium transition-colors hover:bg-paper hover:text-ink"
            >
              View selected work
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={site.cv}
              download
              className="flex h-13 items-center gap-3 border border-paper/30 bg-ink/40 px-6 font-medium transition-colors hover:border-paper"
            >
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between wide:absolute wide:right-[max(3.4vw,calc((100vw-100rem)/2+3.5rem))] wide:bottom-12 wide:mt-0 wide:flex-col wide:gap-3">
          <div className="flex gap-3 wide:flex-col">
            <a
              href={site.github}
              aria-label="GitHub profile"
              className="grid size-11 place-items-center border border-line bg-ink/60 transition-colors hover:border-paper"
            >
              <GitHubIcon />
            </a>
            <a
              href={site.linkedin}
              aria-label="LinkedIn profile"
              className="grid size-11 place-items-center border border-line bg-ink/60 transition-colors hover:border-paper"
            >
              <LinkedInIcon />
            </a>
          </div>
          <a
            href="#about"
            aria-label="Scroll to About"
            className="grid size-11 place-items-center text-mute transition-colors hover:text-paper"
          >
            <ArrowDown className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
