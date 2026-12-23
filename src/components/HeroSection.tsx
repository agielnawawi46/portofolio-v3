import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { smoothScrollToSection } from '../utils/smoothScroll'
import { SocialButtonsRow } from './SocialIcons'
import SectionFocusVeil from './SectionFocusVeil'

interface HeroSectionProps {
  isBlurred?: boolean
  onClearFocus?: () => void
  onOpenResume: () => void
  onOpenContact: () => void
}

export default function HeroSection({
  isBlurred = false,
  onClearFocus,
  onOpenResume,
  onOpenContact,
}: HeroSectionProps) {
  const { personal } = portfolioData.en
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
      className="relative z-0 overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-54px)] sm:min-h-[calc(100vh-62px)] lg:min-h-[calc(100vh-175px)] border-b-[3px] border-black"
      aria-label="Hero section"
    >
      {/* ── LEFT COLUMN: Grid Canvas + Intro + CTAs ── */}
      <div className="hero-grid-bg px-5 py-3.5 sm:px-8 sm:py-4 md:px-6 md:py-5 lg:px-10 xl:px-16 lg:py-6 border-b-[3px] md:border-b-0 md:border-r-[3px] border-black flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`w-full max-w-xl section-focus-content ${isBlurred ? 'section-focus-blurred' : ''}`}
        >
          {/* Purple Greeting Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-0.5 sm:py-1 bg-[#7B4DFF] text-white -rotate-1 mb-2 sm:mb-3">
            <span className="font-mono-brutal text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
              HEY, I&apos;M {personal.firstName} 👋
            </span>
          </div>

          {/* Heavy Neo-Brutalist Display Title */}
          <h1 className="font-display text-[1.75rem] sm:text-4xl md:text-[2.25rem] lg:text-[2.95rem] xl:text-[3.8rem] font-black uppercase leading-[0.94] tracking-tight text-black mb-2 sm:mb-3">
            FULL-STACK
            <br />
            DEVELOPER
          </h1>

          {/* Concise Bio */}
          <p className="font-mono-brutal text-[11px] sm:text-xs xl:text-sm leading-snug sm:leading-relaxed text-black/85 mb-3 sm:mb-4 xl:mb-5 max-w-lg">
            {personal.shortBio}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mb-3 sm:mb-4 xl:mb-5">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                onClearFocus?.()
                smoothScrollToSection('projects', 680)
                window.history.replaceState(null, '', '#projects')
              }}
              className="nb-btn bg-[#B6F336] text-black px-4 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs"
            >
              <span>VIEW MY WORK</span>
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="nb-btn bg-white text-black px-4 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs"
            >
              <span>DOWNLOAD RESUME</span>
              <ArrowDown size={15} strokeWidth={2.5} />
            </button>
          </div>

          {/* Connect With Me Row */}
          <div>
            <p className="font-mono-brutal text-[10px] font-bold uppercase tracking-widest text-black/75 mb-1.5 sm:mb-2.5">
              CONNECT WITH ME
            </p>
            <SocialButtonsRow onEmailClick={onOpenContact} sizeClass="size-8 sm:size-9" />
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
          className={`relative flex-1 px-3 py-10 sm:px-8 sm:py-11 md:px-4 md:py-11 lg:px-8 lg:py-12 xl:px-10 xl:py-5 flex items-center justify-center section-focus-content ${
            isBlurred ? 'section-focus-blurred' : ''
          }`}
        >
        {/* Top-Left Floating Status Sticker */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }}
          className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-4 xl:top-6 xl:left-6 z-20 pointer-events-none select-none"
        >
          <div
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-2 py-0.5 sm:px-2.5 sm:py-1 xl:px-3 xl:py-1.5 bg-white border-2 border-black shadow-[3px_3px_0px_#000] xl:shadow-[4px_4px_0px_#000] ${shouldReduceMotion ? '-rotate-2' : 'anim-float-sticker-a'
              }`}
          >
            <span className="size-1.5 sm:size-2 xl:size-2.5 rounded-full bg-[#B6F336] border border-black animate-pulse" />
            <span className="font-mono-brutal text-[8px] sm:text-[9px] xl:text-[10px] font-bold uppercase tracking-wider text-black">
              OPEN TO WORK
            </span>
          </div>
        </motion.div>

        {/* Top-Right Floating Location / Edition Pill */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }}
          className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-4 xl:top-6 xl:right-6 z-20 pointer-events-none select-none"
        >
          <div
            className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 xl:px-3 xl:py-1.5 bg-[#FDE047] border-2 border-black shadow-[3px_3px_0px_#000] xl:shadow-[4px_4px_0px_#000] ${shouldReduceMotion ? 'rotate-2' : 'anim-float-sticker-b'
              }`}
          >
            <span className="font-mono-brutal text-[8px] sm:text-[9px] xl:text-[10px] font-bold uppercase tracking-wider text-black">
              ⚡ BATAM • ID
            </span>
          </div>
        </motion.div>

        {/* Bottom-Left Floating Stack Chip + Geometric Accent */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }}
          className="flex flex-row sm:flex-col items-start gap-1.5 xl:gap-2.5 absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-4 xl:bottom-6 xl:left-6 z-20 pointer-events-none select-none"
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
              5+ PROJECTS BUILT
            </span>
          </div>
        </motion.div>

        {/* Middle-Right Floating Mini Window & Geometric Accent */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }}
          className="flex flex-col items-end gap-1.5 sm:gap-2 xl:gap-3 absolute top-[32%] sm:top-[36%] xl:top-[44%] -translate-y-1/2 right-2.5 sm:right-4 xl:right-6 z-20 pointer-events-none select-none"
        >
          {/* Compact Mini Terminal Card */}
          <div
            className={`w-[78px] sm:w-[94px] xl:w-[124px] bg-white border-2 border-black shadow-[3px_3px_0px_#000] xl:shadow-[4px_4px_0px_#000] overflow-hidden ${shouldReduceMotion ? 'rotate-1' : 'anim-float-sticker-a'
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

          {/* Floating Purple Lightning Sticker */}
          <div
            className={`size-6 sm:size-7 xl:size-9 bg-[#7B4DFF] border-2 border-black shadow-[2px_2px_0px_#000] xl:shadow-[3px_3px_0px_#000] flex items-center justify-center ${shouldReduceMotion ? '-rotate-3' : 'anim-float-sticker-b'
              }`}
            aria-hidden="true"
          >
            <svg className="size-3 sm:size-3.5 xl:size-4" viewBox="0 0 24 24" fill="#FDE047" stroke="#000000" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
        </motion.div>

        {/* Middle-Left Balancing Geometric Accent */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }}
          className="flex flex-col items-start gap-1.5 sm:gap-2 xl:gap-3 absolute top-[34%] sm:top-[38%] xl:top-[45%] -translate-y-1/2 left-2.5 sm:left-4 xl:left-6 z-20 pointer-events-none select-none"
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

        {/* Bottom-Right Spinning Neo-Brutalist Badge */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }}
          className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-4 xl:bottom-6 xl:right-6 z-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className={shouldReduceMotion ? '' : 'anim-spin-star'}>
            <svg className="size-7 sm:size-9 xl:size-[46px]" viewBox="0 0 60 60" fill="none">
              <polygon
                points="30,2 37,19 56,12 45,28 58,39 40,41 44,58 30,46 16,58 20,41 2,39 15,28 4,12 23,19"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth="3"
              />
            </svg>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 14 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[275px] sm:max-w-[330px] md:max-w-[295px] lg:max-w-[360px] xl:max-w-[450px] py-1 sm:py-2"
        >
          {/* Smooth Spinning Neo-Brutalist Starburst Sticker */}
          <div
            className={`absolute -top-2 -left-1.5 sm:-top-2 sm:-left-2 z-30 pointer-events-none select-none ${shouldReduceMotion ? '' : 'anim-spin-star'
              }`}
            aria-hidden="true"
          >
            <svg className="size-7 sm:size-9 xl:size-[42px]" viewBox="0 0 60 60" fill="none">
              <polygon
                points="30,2 37,19 56,12 45,28 58,39 40,41 44,58 30,46 16,58 20,41 2,39 15,28 4,12 23,19"
                fill="#FDE047"
                stroke="#000000"
                strokeWidth="3"
              />
            </svg>
          </div>

          {/* Photo Wrapper positioned slightly left so lime offset & code card align like reference */}
          <div className="relative w-[134px] sm:w-[165px] md:w-[156px] lg:w-[215px] xl:w-[280px] h-[158px] sm:h-[195px] md:h-[184px] lg:h-[250px] xl:h-[315px] ml-2 sm:ml-3 xl:ml-4 group">
            {/* Offset Lime Square Behind Portrait (Top-Right): Mouse Parallax + GPU Float */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { x: limeShiftX, y: limeShiftY, willChange: 'transform' }
              }
              className="absolute -top-2.5 -right-2.5 sm:-top-3 sm:-right-3 xl:-top-3.5 xl:-right-3.5 w-full h-full"
              aria-hidden="true"
            >
              <div
                className={`w-full h-full bg-[#B6F336] border-[3px] border-black ${shouldReduceMotion ? '' : 'anim-float-lime'
                  }`}
              />
            </motion.div>

            {/* Portrait Image Frame: Mouse Parallax + GPU Float */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { x: photoShiftX, y: photoShiftY, willChange: 'transform' }
              }
              className="relative z-10 w-full h-full"
            >
              <div
                className={`w-full h-full border-[3px] border-black bg-[#F3F3EE] shadow-[5px_5px_0px_#000] overflow-hidden transition-transform duration-300 ease-out group-hover:scale-[1.03] ${shouldReduceMotion ? '' : 'anim-float-photo'
                  }`}
              >
                <img
                  src="/foto.jpg"
                  alt="Agiel Nawawi portrait"
                  className="w-full h-full object-cover object-[50%_54%] scale-105 transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>
            </motion.div>
          </div>

          {/* Overlapping Purple Code Snippet Card: Mouse Parallax + GPU Float */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { x: codeShiftX, y: codeShiftY, willChange: 'transform' }
            }
            className="relative z-20 -mt-10 sm:-mt-12 md:-mt-14 xl:-mt-20 ml-auto w-[84%] sm:w-[285px] md:w-[265px] lg:w-[300px] xl:w-[345px]"
          >
            <div
              className={`w-full bg-[#7B4DFF] border-[3px] border-black shadow-[5px_5px_0px_#000] p-2.5 sm:p-3 xl:p-4 text-white transition-transform duration-300 ease-out hover:scale-[1.02] ${shouldReduceMotion ? '' : 'anim-float-code'
                }`}
            >
              <pre className="font-mono-brutal text-[10px] sm:text-[11px] xl:text-xs leading-snug sm:leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-white/90">&gt; const developer = &#123;</span>
                  {'\n'}
                  <span className="text-white/90">  code: </span>
                  <span className="text-[#FDE047]">&apos;Next.js &amp; Laravel&apos;</span>,
                  {'\n'}
                  <span className="text-white/90">  backend: </span>
                  <span className="text-[#B6F336]">&apos;Express &amp; Django&apos;</span>,
                  {'\n'}
                  <span className="text-white/90">  db: </span>
                  <span className="text-[#FF7EA5]">&apos;MySQL&apos;</span>,
                  {'\n'}
                  <span className="text-white/90">  passion: </span>
                  <span className="text-[#FDE047]">&apos;Solving problems&apos;</span>
                  {'\n'}
                  <span className="text-white/90">&#125;</span>
                  <span
                    className={`inline-block w-2 h-3.5 ml-1 align-middle bg-[#B6F336] ${shouldReduceMotion ? '' : 'animate-pulse'
                      }`}
                    aria-hidden="true"
                  />
                </code>
              </pre>
            </div>
          </motion.div>
        </motion.div>
        </div>
      </div>

      {/* Softening Veil when Another Section is Focused */}
      <SectionFocusVeil
        active={isBlurred}
        onClear={onClearFocus}
        zIndexClass="z-30"
        label="Restore focus to Hero section"
      />
    </section>
  )
}
