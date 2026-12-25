import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Zap } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { smoothScrollToSection } from '../utils/smoothScroll'
import { SocialButtonsRow } from './SocialIcons'
import SectionFocusVeil from './SectionFocusVeil'

interface HeroSectionProps {
  isBlurred?: boolean
  onClearFocus?: () => void
  onOpenResume: () => void
  onOpenContact: () => void
}

function StarburstSvg({
  sizeClass,
  fill = '#FFFFFF',
}: {
  sizeClass: string
  fill?: string
}) {
  return (
    <svg className={sizeClass} viewBox="0 0 60 60" fill="none">
      <polygon
        points="30,2 37,19 56,12 45,28 58,39 40,41 44,58 30,46 16,58 20,41 2,39 15,28 4,12 23,19"
        fill={fill}
        stroke="#000000"
        strokeWidth="3"
      />
    </svg>
  )
}

export default function HeroSection({
  isBlurred = false,
  onClearFocus,
  onOpenResume,
  onOpenContact,
}: HeroSectionProps) {
  const { data, t } = useLanguage()
  const { personal } = data
  const shouldReduceMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 90, damping: 24, mass: 0.7 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  // Silky 2D GPU translate parallax depths (no heavy 3D perspective blur)
  const limeShiftX = useTransform(springX, [-0.5, 0.5], [16, -16])
  const limeShiftY = useTransform(springY, [-0.5, 0.5], [14, -14])
  const photoShiftX = useTransform(springX, [-0.5, 0.5], [-10, 10])
  const photoShiftY = useTransform(springY, [-0.5, 0.5], [-10, 10])
  const codeShiftX = useTransform(springX, [-0.5, 0.5], [-20, 20])
  const codeShiftY = useTransform(springY, [-0.5, 0.5], [-16, 16])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="hero"
      className="relative z-0 overflow-hidden grid grid-cols-1 grid-rows-2 md:grid-cols-2 md:grid-rows-1 min-h-[calc(100dvh-51px)] sm:min-h-[calc(100dvh-59px)] border-b-[3px] border-black"
      aria-label="Hero section"
    >
      {/* ── LEFT COLUMN: Grid Canvas + Intro + CTAs ── */}
      <div className="hero-grid-bg px-5 py-3 sm:px-7 sm:py-4 md:px-6 md:py-5 lg:px-7 lg:py-6 xl:px-8 xl:py-7 2xl:px-10 border-b-[3px] md:border-b-0 md:border-r-[3px] border-black flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`w-full max-w-none section-focus-content ${isBlurred ? 'section-focus-blurred' : ''}`}
        >
          {/* Purple Greeting Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 lg:px-4 lg:py-1.5 xl:px-5 xl:py-2 bg-[#7B4DFF] text-white -rotate-1 mb-2.5 sm:mb-3 lg:mb-5 xl:mb-6">
            <span className="font-mono-brutal text-[11px] sm:text-sm lg:text-[14px] xl:text-[15px] font-bold uppercase tracking-wider">
              {t.hero.greeting} {personal.firstName} 👋
            </span>
          </div>

          {/* Heavy Neo-Brutalist Display Title */}
          <h1 className="font-display text-[2.25rem] sm:text-[2.75rem] md:text-[2.45rem] lg:text-[3.5rem] xl:text-[4.45rem] 2xl:text-[5.35rem] font-black uppercase leading-[0.92] tracking-tight text-black mb-2.5 sm:mb-3 lg:mb-5 xl:mb-6">
            {t.hero.titleLine1}
            <br />
            {t.hero.titleLine2}
          </h1>

          {/* Concise Bio */}
          <p className="font-mono-brutal text-[13px] sm:text-sm md:text-[13.5px] lg:text-[16px] xl:text-[18.5px] 2xl:text-[20px] leading-snug sm:leading-relaxed text-black/85 mb-3.5 sm:mb-4 lg:mb-7 xl:mb-8 max-w-3xl">
            {personal.shortBio}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 xl:gap-4 mb-3.5 sm:mb-4 lg:mb-7 xl:mb-9">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                onClearFocus?.()
                smoothScrollToSection('projects', 680)
                window.history.replaceState(null, '', '#projects')
              }}
              className="nb-btn bg-[#B6F336] text-black px-3.5 py-2.5 sm:px-5 sm:py-3 lg:px-6 lg:py-3.5 xl:px-8 xl:py-4 text-[11.5px] sm:text-[13px] lg:text-sm xl:text-[15px] 2xl:text-base"
            >
              <span>{t.hero.viewWork}</span>
              <ArrowUpRight className="size-4 xl:size-5" strokeWidth={2.75} />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="nb-btn bg-white text-black px-3.5 py-2.5 sm:px-5 sm:py-3 lg:px-6 lg:py-3.5 xl:px-8 xl:py-4 text-[11.5px] sm:text-[13px] lg:text-sm xl:text-[15px] 2xl:text-base"
            >
              <span>{t.hero.downloadCv}</span>
              <ArrowDown className="size-4 xl:size-5" strokeWidth={2.75} />
            </button>
          </div>

          {/* Connect With Me Row */}
          <div>
            <p className="font-mono-brutal text-[11px] sm:text-xs lg:text-xs xl:text-[13px] font-bold uppercase tracking-widest text-black/75 mb-2 sm:mb-2.5 lg:mb-3 xl:mb-3.5">
              {t.hero.connectWithMe}
            </p>
            <SocialButtonsRow
              onEmailClick={onOpenContact}
              sizeClass="size-10 sm:size-11 lg:size-11 xl:size-12 [&_svg]:size-[19px] sm:[&_svg]:size-[20px] xl:[&_svg]:size-[22px]"
            />
          </div>
        </motion.div>
      </div>

      {/* ── RIGHT COLUMN: Hot Pink Backdrop + GPU Smooth Parallax Portrait ── */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="pink-dot-bg flex relative overflow-hidden"
      >
        <div
          className={`relative flex-1 px-3 py-2.5 sm:px-5 sm:py-3.5 md:px-4 md:py-3.5 lg:px-6 lg:py-3.5 xl:px-7 xl:py-4 flex flex-col justify-between gap-1 sm:gap-2 section-focus-content ${
            isBlurred ? 'section-focus-blurred' : ''
          }`}
        >
        {/* Top Row: In-flow Status & Location Stickers (never overlap portrait) */}
        <div className="relative z-20 flex items-center justify-between gap-2 pointer-events-none select-none shrink-0">
          <motion.div
            style={shouldReduceMotion ? undefined : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }}
          >
            <div
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-2 py-0.5 sm:px-2.5 sm:py-1 xl:px-3 xl:py-1.5 bg-white border-2 border-black shadow-[3px_3px_0px_#000] xl:shadow-[4px_4px_0px_#000] ${shouldReduceMotion ? '-rotate-2' : 'anim-float-sticker-a'
                }`}
            >
              <span className="size-1.5 sm:size-2 xl:size-2.5 rounded-full bg-[#B6F336] border border-black animate-pulse" />
              <span className="font-mono-brutal text-[8px] sm:text-[9px] xl:text-[10px] font-bold uppercase tracking-wider text-black">
                {t.hero.openToWork}
              </span>
            </div>
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }}
            className="flex items-center gap-2.5 sm:gap-4"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? '' : 'anim-spin-star'}>
              <StarburstSvg sizeClass="size-4 sm:size-5 xl:size-6" />
            </div>
            <div className={`hidden sm:block ${shouldReduceMotion ? '-rotate-12' : 'anim-float-sticker-b'}`}>
              <StarburstSvg sizeClass="size-3.5 xl:size-4" fill="#FDE047" />
            </div>
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }}
          >
            <div
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 xl:px-3 xl:py-1.5 bg-[#FDE047] border-2 border-black shadow-[3px_3px_0px_#000] xl:shadow-[4px_4px_0px_#000] ${shouldReduceMotion ? 'rotate-2' : 'anim-float-sticker-b'
                }`}
            >
              <Zap size={10} strokeWidth={2.5} className="fill-black text-black shrink-0" />
              <span className="font-mono-brutal text-[8px] sm:text-[9px] xl:text-[10px] font-bold uppercase tracking-wider text-black">
                BATAM • ID
              </span>
            </div>
          </motion.div>
        </div>

        {/* Center Stage: Upper Side Accents + Varied Starbursts + Large Cutout Portrait + Biodata Card */}
        <div className="relative flex-1 flex items-center justify-center">
          {/* Upper-Mid Left Varied White Starburst */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }}
            className="absolute top-1.5 sm:top-2 left-[15%] sm:left-[18%] xl:left-[19%] z-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? '-rotate-12' : 'anim-float-sticker-a'}>
              <StarburstSvg sizeClass="size-4 sm:size-5 xl:size-7" />
            </div>
          </motion.div>

          {/* Upper-Mid Right Tiny White Starburst */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }}
            className="absolute top-1 sm:top-2 right-[28%] sm:right-[27%] xl:right-[26%] z-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? 'rotate-12' : 'anim-spin-star'}>
              <StarburstSvg sizeClass="size-3.5 sm:size-4 xl:size-5" />
            </div>
          </motion.div>

          {/* Lower-Left Open Pocket Starburst */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }}
            className="absolute bottom-5 left-0 sm:bottom-6 sm:left-1 xl:bottom-7 xl:left-2 z-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? 'rotate-6' : 'anim-float-sticker-b'}>
              <StarburstSvg sizeClass="size-4 md:size-5 xl:size-8" />
            </div>
          </motion.div>

          {/* Lower-Right Open Pocket Starburst */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }}
            className="absolute bottom-5 right-0 sm:bottom-6 sm:right-1 xl:bottom-7 xl:right-2 z-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? '-rotate-6' : 'anim-spin-star'}>
              <StarburstSvg sizeClass="size-4 sm:size-5 lg:size-7 xl:size-10" />
            </div>
          </motion.div>

          {/* Mid-Left Open Pocket Yellow Starburst (between {} and bottom-left) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }}
            className="absolute top-[34%] left-0.5 sm:left-1.5 xl:left-3 z-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? 'rotate-12' : 'anim-spin-star'}>
              <StarburstSvg sizeClass="size-3.5 sm:size-4 lg:size-5 xl:size-7" fill="#FDE047" />
            </div>
          </motion.div>

          {/* Mid-Right Open Pocket Yellow Starburst (between Lightning and bottom-right) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }}
            className="absolute top-[42%] right-0.5 sm:right-1.5 xl:right-3 z-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? '-rotate-12' : 'anim-float-sticker-a'}>
              <StarburstSvg sizeClass="size-3.5 sm:size-4 lg:size-6 xl:size-9" fill="#FDE047" />
            </div>
          </motion.div>

          {/* Upper-Left Geometric Accent (tucked cleanly beside head/neck area) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }}
            className="flex flex-col items-start gap-1.5 sm:gap-2 xl:gap-2.5 absolute top-1 sm:top-2 left-0 sm:left-1 z-20 pointer-events-none select-none"
            aria-hidden="true"
          >
            <div
              className={`size-7 sm:size-8 xl:size-10 bg-white border-2 border-black shadow-[2px_2px_0px_#000] xl:shadow-[3px_3px_0px_#000] flex items-center justify-center ${shouldReduceMotion ? 'rotate-3' : 'anim-float-sticker-b'
                }`}
            >
              <span className="font-mono-brutal text-[10px] sm:text-[11px] xl:text-xs font-extrabold text-[#7B4DFF]">
                &#123;&#125;
              </span>
            </div>
            <div
              className={`size-2.5 sm:size-3 xl:size-4 bg-[#FDE047] border-2 border-black rotate-45 ml-2 xl:ml-3 ${shouldReduceMotion ? '' : 'anim-float-sticker-a'
                }`}
            />
          </motion.div>

          {/* Upper-Right Mini Terminal & Lightning (tucked cleanly in open corner beside head) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }}
            className="flex flex-col items-end gap-1.5 sm:gap-2 xl:gap-2.5 absolute top-0 sm:top-1 right-0 sm:right-1 z-20 pointer-events-none select-none"
          >
            <div
              className={`w-[74px] sm:w-[88px] xl:w-[118px] bg-white border-2 border-black shadow-[3px_3px_0px_#000] xl:shadow-[4px_4px_0px_#000] overflow-hidden ${shouldReduceMotion ? 'rotate-1' : 'anim-float-sticker-a'
                }`}
            >
              <div className="px-1.5 py-0.5 xl:px-2 xl:py-1 bg-[#B6F336] border-b-2 border-black flex items-center justify-between">
                <span className="font-mono-brutal text-[7px] sm:text-[8px] xl:text-[9px] font-bold uppercase text-black">
                  STACK.TS
                </span>
                <span className="size-1 xl:size-1.5 rounded-full bg-black" />
              </div>
              <div className="p-1.5 xl:p-2 font-mono-brutal text-[7px] sm:text-[8px] xl:text-[9px] font-bold leading-tight xl:leading-snug text-black space-y-0.5">
                <div>• Laravel 13</div>
                <div>• Next.js</div>
                <div>• Express</div>
                <div>• MySQL</div>
              </div>
            </div>

            <div
              className={`size-6 sm:size-7 xl:size-8 bg-[#7B4DFF] border-2 border-black shadow-[2px_2px_0px_#000] xl:shadow-[3px_3px_0px_#000] flex items-center justify-center ${shouldReduceMotion ? '-rotate-3' : 'anim-float-sticker-b'
                }`}
              aria-hidden="true"
            >
              <svg className="size-3 sm:size-3.5 xl:size-4" viewBox="0 0 24 24" fill="#FDE047" stroke="#000000" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[260px] sm:max-w-[325px] md:max-w-[275px] lg:max-w-[350px] xl:max-w-[425px] 2xl:max-w-[475px]"
          >
            {/* Transparent Person Cutout (background-free, nested above Personal Biodata) */}
            <div className="relative z-10 w-[148px] sm:w-[190px] md:w-[190px] lg:w-[235px] xl:w-[265px] 2xl:w-[320px] mx-auto group">
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }
                }
                className="relative w-full"
              >
                <div
                  className={`w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${shouldReduceMotion ? '' : 'anim-float-photo'
                    }`}
                >
                  <img
                    src="/foto.png"
                    alt={t.hero.portraitAlt}
                    className="w-full h-auto block select-none nb-portrait-cutout transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </motion.div>
            </div>

            {/* Overlapping Purple Personal Biodata Card (covers flat waist edge cleanly) */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }
              }
              className="relative z-20 -mt-14 sm:-mt-20 md:-mt-16 lg:-mt-24 xl:-mt-28 2xl:-mt-32 mx-auto w-full sm:w-[315px] md:w-[272px] lg:w-[340px] xl:w-[405px] 2xl:w-[450px]"
            >
              {/* Spinning Yellow Starburst anchored to outer corner of Biodata card (never collides) */}
              <div
                className={`absolute -top-3.5 -left-2.5 sm:-top-5 sm:-left-3.5 z-30 pointer-events-none select-none ${shouldReduceMotion ? '' : 'anim-spin-star'
                  }`}
                aria-hidden="true"
              >
                <StarburstSvg sizeClass="size-6 sm:size-8 xl:size-10" fill="#FDE047" />
              </div>

              {/* Smaller Yellow Starburst echoing at bottom-right outer corner of Biodata card */}
              <div
                className={`absolute -bottom-2.5 -right-2 sm:-bottom-3 sm:-right-3 z-30 pointer-events-none select-none ${shouldReduceMotion ? 'rotate-12' : 'anim-float-sticker-b'
                  }`}
                aria-hidden="true"
              >
                <StarburstSvg sizeClass="size-4 sm:size-5 xl:size-6" fill="#FDE047" />
              </div>
            <div
              className={`w-full bg-[#7B4DFF] border-[3px] border-black shadow-[5px_5px_0px_#000] p-2 sm:p-2.5 lg:p-3 xl:p-3.5 text-white transition-transform duration-300 ease-out hover:scale-[1.02] ${shouldReduceMotion ? '' : 'anim-float-code'
                }`}
            >
              <div className="flex items-center justify-between gap-2 pb-1 sm:pb-1.5 mb-1 sm:mb-1.5 border-b-2 border-white/25">
                <span className="font-mono-brutal text-[8.5px] sm:text-[10px] xl:text-[11px] font-bold uppercase tracking-widest text-[#B6F336]">
                  {t.hero.biodataTitle}
                </span>
                <span
                  className={`inline-block size-2 bg-[#B6F336] border border-black ${shouldReduceMotion ? '' : 'animate-pulse'
                    }`}
                  aria-hidden="true"
                />
              </div>

              <dl className="font-mono-brutal text-[9.5px] sm:text-[10.5px] lg:text-[11px] xl:text-xs leading-tight sm:leading-snug space-y-0.5 sm:space-y-1">
                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <dt className="w-14 sm:w-16 shrink-0 text-white/75 uppercase text-[9px] sm:text-[10px]">
                    {t.hero.biodataLabels.name}
                  </dt>
                  <dd className="text-[#FDE047] font-bold truncate">{personal.name}</dd>
                </div>
                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <dt className="w-14 sm:w-16 shrink-0 text-white/75 uppercase text-[9px] sm:text-[10px]">
                    {t.hero.biodataLabels.status}
                  </dt>
                  <dd className="text-[#B6F336] font-bold truncate">
                    {t.hero.biodataStatus}
                  </dd>
                </div>
                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <dt className="w-14 sm:w-16 shrink-0 text-white/75 uppercase text-[9px] sm:text-[10px]">
                    {t.hero.biodataLabels.campus}
                  </dt>
                  <dd className="text-white font-semibold truncate">
                    Politeknik Negeri Batam
                  </dd>
                </div>
                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <dt className="w-14 sm:w-16 shrink-0 text-white/75 uppercase text-[9px] sm:text-[10px]">
                    {t.hero.biodataLabels.based}
                  </dt>
                  <dd className="text-[#FDE047] font-bold truncate">{personal.location}</dd>
                </div>
                <div className="flex items-baseline gap-1.5 sm:gap-2">
                  <dt className="w-14 sm:w-16 shrink-0 text-white/75 uppercase text-[9px] sm:text-[10px]">
                    {t.hero.biodataLabels.email}
                  </dt>
                  <dd className="text-white/95 font-medium truncate">{personal.email}</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </motion.div>
        </div>

        {/* Bottom Row: In-flow Stack Badges & White Starburst (never overlap Biodata) */}
        <div className="relative z-20 flex items-end justify-between gap-2 pointer-events-none select-none shrink-0">
          <motion.div
            style={shouldReduceMotion ? undefined : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            <div
              className={`px-2 py-0.5 sm:px-2.5 sm:py-1 xl:px-3 xl:py-1.5 bg-[#B6F336] border-2 border-black shadow-[3px_3px_0px_#000] xl:shadow-[4px_4px_0px_#000] ${shouldReduceMotion ? '-rotate-2' : 'anim-float-sticker-b'
                }`}
            >
              <span className="font-mono-brutal text-[8px] sm:text-[9px] xl:text-[10px] font-bold uppercase tracking-wider text-black">
                &lt;/&gt; LARAVEL + NEXT.JS
              </span>
            </div>
            <div
              className={`px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#7B4DFF] text-white border-2 border-black shadow-[2px_2px_0px_#000] xl:shadow-[3px_3px_0px_#000] ${shouldReduceMotion ? 'rotate-1' : 'anim-float-sticker-a'
                }`}
            >
              <span className="font-mono-brutal text-[8px] sm:text-[9px] xl:text-[10px] font-bold uppercase tracking-wider">
                {t.hero.projectsBuilt}
              </span>
            </div>
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }}
            className="hidden sm:flex items-center gap-3 xl:gap-4 shrink-0"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? 'rotate-12' : 'anim-float-sticker-a'}>
              <StarburstSvg sizeClass="size-4 lg:size-5 xl:size-6" />
            </div>
            <div className={shouldReduceMotion ? '-rotate-6' : 'anim-spin-star'}>
              <StarburstSvg sizeClass="size-3.5 lg:size-4 xl:size-5" fill="#FDE047" />
            </div>
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }}
            className="shrink-0"
            aria-hidden="true"
          >
            <div className={shouldReduceMotion ? '' : 'anim-spin-star'}>
              <StarburstSvg sizeClass="size-6 sm:size-9 xl:size-10" />
            </div>
          </motion.div>
        </div>
        </div>
      </div>

      {/* Softening Veil when Another Section is Focused */}
      <SectionFocusVeil
        active={isBlurred}
        onClear={onClearFocus}
        zIndexClass="z-30"
        label={t.veil.hero}
      />
    </section>
  )
}
