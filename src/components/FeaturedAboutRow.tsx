import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Layout, MapPin } from 'lucide-react'
import { type Project, type FocusSection } from '../data/portfolioData'
import { useLanguage } from '../context/LanguageContext'
import SectionFocusVeil from './SectionFocusVeil'

interface FeaturedAboutRowProps {
  focusedSection?: FocusSection
  onClearFocus?: () => void
  onSelectProject: (project: Project) => void
  onOpenAllProjects: () => void
  onOpenFullProfile: () => void
}

export default function FeaturedAboutRow({
  focusedSection = null,
  onClearFocus,
  onSelectProject,
  onOpenAllProjects,
  onOpenFullProfile,
}: FeaturedAboutRowProps) {
  const { data, t } = useLanguage()
  const { projects, personal, skills } = data
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const isProjectsBlurred = focusedSection !== null && focusedSection !== 'projects'
  const isAboutBlurred = focusedSection !== null && focusedSection !== 'about'

  const currentProject = projects[activeIndex]

  const goPrev = () => {
    setDirection(-1)
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
  }

  const goNext = () => {
    setDirection(1)
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))
  }

  const goTo = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  const statItems = t.about.stats.map((stat) => ({
    value:
      'valueKey' in stat
        ? stat.valueKey === 'projects'
          ? `${projects.length}+`
          : `${skills.length}+`
        : stat.value,
    label: stat.label,
    dot: stat.dot,
  }))

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-59px)] border-b-[3px] border-black">
      {/* ══════════════════════════════════════════════════
          LEFT COLUMN (8 COLS): FEATURED PROJECTS CAROUSEL
      ══════════════════════════════════════════════════ */}
      <div
        id="projects"
        className="relative z-0 overflow-hidden lg:col-span-8 bg-white p-5 sm:p-6 lg:px-8 lg:py-5 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black flex flex-col"
      >
        <div
          className={`flex-1 flex flex-col section-focus-content ${
            isProjectsBlurred ? 'section-focus-blurred' : ''
          }`}
        >
        {/* Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 flex flex-wrap items-end justify-between gap-3 mb-4"
        >
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
              {t.projects.heading}
            </h2>
            <button
              type="button"
              onClick={onOpenAllProjects}
              className="nb-btn bg-white text-black px-3.5 py-1.5 text-[11px] mt-2"
            >
              <span>{t.projects.viewAll}</span>
              <ArrowRight size={13} strokeWidth={2.5} />
            </button>
          </div>

          {/* Pink Square Carousel Prev/Next Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              className="size-9 bg-[#FF7EA5] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
              aria-label={t.projects.prev}
            >
              <ChevronLeft size={18} strokeWidth={2.75} />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="size-9 bg-[#FF7EA5] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
              aria-label={t.projects.next}
            >
              <ChevronRight size={18} strokeWidth={2.75} />
            </button>
          </div>
        </motion.div>

        {/* Active Project Showcase Card (pb-2.5 pr-2.5 prevents clipping 6px shadow) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 flex flex-col overflow-hidden pt-1 pb-2.5 pr-2.5"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={currentProject.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40, scale: 0.99 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40, scale: 0.99 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col w-full border-[3px] border-black bg-white shadow-[6px_6px_0px_#000]"
            >
              {/* Pink Frame Wrapping Visual Preview */}
              <button
                type="button"
                onClick={() => onSelectProject(currentProject)}
                className="w-full text-left flex-1 flex flex-col bg-[#FF7EA5] p-3 sm:p-3.5 border-b-[3px] border-black cursor-pointer group"
                aria-label={`${t.projects.openDetailsPrefix} ${currentProject.title}`}
              >
                <div className="relative w-full flex-1 min-h-[200px] sm:min-h-[225px] lg:min-h-[215px] xl:min-h-[240px] border-[3px] border-black bg-[#FAF8F2] overflow-hidden subtle-grid-bg">
                  {/* Index & Category Tag */}
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 bg-black text-white font-mono-brutal text-[10px] font-bold uppercase tracking-wider">
                    0{activeIndex + 1} / {currentProject.category}
                  </span>

                  {/* UI/UX Preview Indicator Tag */}
                  <span className="absolute top-3 right-3 z-10 px-2 py-0.5 bg-[#FDE047] text-black border-2 border-black font-mono-brutal text-[9px] sm:text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                    <Layout size={11} />
                    <span>
                      {t.projects.uiuxPrefix} {currentProject.uiux.screens.length}{' '}
                      {t.projects.uiuxScreensUnit}
                    </span>
                  </span>

                  {/* Absolute centered stage keeps card height 100% identical across all image aspect ratios */}
                  <div className="absolute inset-0 p-7 sm:p-9 flex items-center justify-center">
                    <img
                      src={currentProject.image}
                      alt={currentProject.title}
                      className={`max-h-[85%] max-w-[82%] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                        currentProject.image.endsWith('.jpg') ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </div>
                </div>
              </button>

              {/* Project Details */}
              <div className="shrink-0 p-4 sm:p-5">
                <h3 className="font-display text-lg sm:text-xl font-black uppercase tracking-tight text-black mb-1 truncate">
                  {currentProject.title}
                </h3>
                <p className="font-mono-brutal text-xs sm:text-[13px] text-black/80 leading-relaxed mb-3 line-clamp-2 min-h-[2.6em]">
                  {currentProject.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {currentProject.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-white border-2 border-black font-mono-brutal text-[10px] font-bold text-black"
                    >
                      {tech}
                    </span>
                  ))}
                  {currentProject.techStack.length > 5 && (
                    <span className="px-2.5 py-1 bg-[#B6F336] border-2 border-black font-mono-brutal text-[10px] font-bold text-black">
                      +{currentProject.techStack.length - 5} {t.projects.moreCount}
                    </span>
                  )}
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => onSelectProject(currentProject)}
                  className="nb-btn bg-white text-black px-4 py-2 text-[11px]"
                >
                  <span>{t.projects.viewDetails}</span>
                  <ArrowRight size={13} strokeWidth={2.5} />
                </button>
              </div>
            </motion.article>
          </AnimatePresence>
        </motion.div>

        {/* Pagination Dots */}
        <div className="shrink-0 flex items-center justify-center gap-2.5 mt-4">
          {projects.map((proj, idx) => {
            const isCurrent = idx === activeIndex
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`${t.projects.showProjectPrefix} ${idx + 1}: ${proj.title}`}
                className={`size-2.5 rounded-full border-2 border-black transition-transform cursor-pointer ${isCurrent ? 'bg-black scale-110' : 'bg-white hover:bg-[#FF7EA5]'
                  }`}
              />
            )
          })}
        </div>
        </div>

        {/* Softening Veil when About or Skills is Focused */}
        <SectionFocusVeil
          active={isProjectsBlurred}
          onClear={onClearFocus}
          zIndexClass="z-20"
          label={t.veil.projects}
        />
      </div>

      {/* ══════════════════════════════════════════════════
          RIGHT COLUMN (4 COLS): ABOUT ME & STATS (LIME)
      ══════════════════════════════════════════════════ */}
      <aside
        id="about"
        className="relative z-0 overflow-hidden lg:col-span-4 bg-[#B6F336] p-5 sm:p-6 lg:px-6 lg:py-5 flex flex-col justify-between gap-3"
        aria-label="About me and statistics"
      >
        <div
          className={`flex-1 flex flex-col justify-between gap-3 section-focus-content ${
            isAboutBlurred ? 'section-focus-blurred' : ''
          }`}
        >
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-black"
        >
          {t.about.heading}
        </motion.h2>

        {/* Uniform 3-Card Bento Stack matching Reference Column Rhythm */}
        <div className="flex-1 flex flex-col justify-center gap-3.5">
          {/* Card 1: Short Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="border-[2.5px] border-black bg-white shadow-[4px_4px_0px_#000] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-mono-brutal text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-[#7B4DFF] text-white border border-black">
                {t.about.whoAmI}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-brutal text-[10px] font-bold text-black/75">
                <MapPin size={11} />
                {personal.location}
              </span>
            </div>
            <p className="font-mono-brutal text-xs leading-relaxed text-black/85">
              {personal.longBio[0]}
            </p>
          </motion.div>

          {/* Card 2: Unified 2x2 Key Stats Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.11, ease: [0.22, 1, 0.36, 1] }}
            className="border-[2.5px] border-black bg-white shadow-[4px_4px_0px_#000] grid grid-cols-2"
          >
            {statItems.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-3 sm:p-3.5 flex flex-col justify-center ${
                  idx % 2 === 0 ? 'border-r-2 border-black' : ''
                } ${idx < 2 ? 'border-b-2 border-black' : ''}`}
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`size-2.5 border border-black shrink-0 ${stat.dot}`} />
                  <span className="font-display text-base sm:text-xl font-black leading-none text-black">
                    {stat.value}
                  </span>
                </div>
                <span className="font-mono-brutal text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-black/70">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Card 3: Core Specialties */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.17, ease: [0.22, 1, 0.36, 1] }}
            className="border-[2.5px] border-black bg-white shadow-[4px_4px_0px_#000] p-4"
          >
            <p className="font-mono-brutal text-[10px] font-bold uppercase tracking-widest text-black/70 mb-2">
              {t.about.specialtiesTitle}
            </p>
            <ul className="font-mono-brutal text-[11px] space-y-1.5 text-black">
              {t.about.specialties.map((item, idx) => {
                const dotBg =
                  idx === 0 ? 'bg-[#7B4DFF]' : idx === 1 ? 'bg-[#FF7EA5]' : 'bg-[#B6F336]'
                return (
                  <li key={item} className="flex items-center gap-2">
                    <span className={`size-2 ${dotBg} border border-black shrink-0`} />
                    <span>{item}</span>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>

        {/* Bottom CTA Button */}
        <motion.button
          id="about-profile-btn"
          type="button"
          onClick={onOpenFullProfile}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.42, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="nb-btn self-start bg-white text-black px-5 py-2.5 text-[11px]"
        >
          <span>{t.about.viewProfile}</span>
          <ArrowRight size={14} strokeWidth={2.5} />
        </motion.button>
        </div>

        {/* Softening Veil when Projects or Skills is Focused */}
        <SectionFocusVeil
          active={isAboutBlurred}
          onClear={onClearFocus}
          zIndexClass="z-20"
          label={t.veil.about}
        />
      </aside>
    </section>
  )
}
