import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionFocusVeil from './SectionFocusVeil'

interface ExperienceContactRowProps {
  isBlurred?: boolean
  onClearFocus?: () => void
  onOpenResume: () => void
  onOpenContact: () => void
}

export default function ExperienceContactRow({
  isBlurred = false,
  onClearFocus,
  onOpenResume,
  onOpenContact,
}: ExperienceContactRowProps) {
  const { data, t } = useLanguage()
  const { experiences } = data
  // Show Work/Internship + College milestones on main timeline; full schooling & addresses appear in ResumeModal
  const featuredTimeline = experiences.filter(
    (exp) => exp.type === 'work' || exp.id === 'exp-001'
  )

  return (
    <section
      className="relative z-0 overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-122px)] border-b-[3px] border-black"
    >
      {/* ══════════════════════════════════════════════════
          LEFT 8 COLS: PINK LABEL + WHITE TIMELINE
      ══════════════════════════════════════════════════ */}
      <div
        id="experience"
        className="lg:col-span-8 flex flex-col md:flex-row border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black"
      >
        {/* Pink Experience Label Strip */}
        <div className="md:w-[220px] lg:w-[240px] shrink-0 bg-[#FF7EA5] p-6 sm:p-8 border-b-[3px] md:border-b-0 md:border-r-[3px] border-black flex flex-col justify-center">
          <div className={`section-focus-content ${isBlurred ? 'section-focus-blurred' : ''}`}>
            <h2 className="font-display text-lg sm:text-xl font-black uppercase tracking-tight text-black">
              {t.experience.heading}
            </h2>
            <span className="inline-block mt-1.5 text-black" aria-hidden="true">
              <ArrowRight size={20} strokeWidth={2.5} />
            </span>
          </div>
        </div>

        {/* White Timeline Content */}
        <div className="flex-1 bg-white px-6 py-8 sm:px-8 sm:py-9 lg:px-10 lg:py-9 flex flex-col">
          <div
            className={`flex-1 flex flex-col justify-between gap-7 section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
          <div className="relative pl-7 flex-1 flex flex-col justify-between gap-6">
            {/* Vertical Black Line */}
            <div
              className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-black"
              aria-hidden="true"
            />

            {featuredTimeline.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Black Node Dot */}
                <span
                  className="absolute -left-7 top-1.5 size-3 rounded-full bg-black border-2 border-black"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1.5">
                  <h3 className="font-sans-brutal text-xs sm:text-sm lg:text-[15px] font-extrabold uppercase tracking-wide text-black leading-snug">
                    <span>{exp.role}</span>
                    <span className="mx-1.5 text-[#7B4DFF]">•</span>
                    <span className="xl:whitespace-nowrap">{exp.company}</span>
                  </h3>
                  <span className="font-mono-brutal text-[10px] sm:text-xs font-bold uppercase tracking-wider text-black/75 shrink-0 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <p className="font-mono-brutal text-xs sm:text-[13.5px] text-black/80 leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <button
              type="button"
              onClick={onOpenResume}
              className="nb-btn bg-white text-[#7B4DFF] px-5 py-3 text-xs"
            >
              <span>{t.experience.viewResume}</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </button>
          </motion.div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          RIGHT 4 COLS: PURPLE CTA + PINK STARBURST
      ══════════════════════════════════════════════════ */}
      <div className="lg:col-span-4 purple-grid-bg relative overflow-hidden px-6 pt-9 pb-24 sm:px-8 sm:pt-10 sm:pb-28 lg:px-6 xl:px-8 2xl:px-9 flex flex-col justify-start min-h-[280px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 w-full section-focus-content ${
            isBlurred ? 'section-focus-blurred' : ''
          }`}
        >
          <h2 className="font-display text-[2.35rem] sm:text-[3.5rem] md:text-[4rem] lg:text-[2.4rem] xl:text-[2.95rem] 2xl:text-[3.65rem] font-black uppercase text-white leading-[1.02] tracking-tight mb-7">
            {t.experience.ctaLines.map((line, idx) => (
              <Fragment key={line}>
                {idx > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h2>

          <button
            type="button"
            onClick={onOpenContact}
            className="nb-btn bg-white text-black px-7 py-3.5 xl:px-8 xl:py-4 text-[13px] xl:text-sm"
          >
            <span>{t.experience.getInTouch}</span>
            <ArrowRight size={15} strokeWidth={2.5} />
          </button>
        </motion.div>

        {/* Spiky Pink Starburst Decoration (Bottom-Right) */}
        <svg
          className={`absolute -bottom-8 -right-8 w-36 h-36 sm:w-44 sm:h-44 lg:w-40 lg:h-40 xl:w-48 xl:h-48 pointer-events-none select-none section-focus-content ${
            isBlurred ? 'section-focus-blurred' : ''
          }`}
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="60,4 73,28 98,14 91,41 118,48 97,67 114,90 87,90 89,117 65,100 48,118 44,92 17,100 28,74 4,62 27,46 14,21 41,28"
            fill="#FF7EA5"
            stroke="#000000"
            strokeWidth="4"
            strokeLinejoin="miter"
          />
        </svg>
      </div>

      {/* Softening Veil when Another Section is Focused */}
      <SectionFocusVeil
        active={isBlurred}
        onClear={onClearFocus}
        zIndexClass="z-20"
        label={t.veil.experience}
      />
    </section>
  )
}
