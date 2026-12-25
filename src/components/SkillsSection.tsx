import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { smoothScrollToSection } from '../utils/smoothScroll'
import SectionFocusVeil from './SectionFocusVeil'

const deviconMap: Record<string, string> = {
  React: 'devicon-react-original',
  'Next.js': 'devicon-nextjs-plain',
  TypeScript: 'devicon-typescript-plain',
  'Tailwind CSS': 'devicon-tailwindcss-original',
  Laravel: 'devicon-laravel-plain',
  'Node.js': 'devicon-nodejs-plain',
  MySQL: 'devicon-mysql-plain',
  Git: 'devicon-git-plain',
  HTML: 'devicon-html5-plain',
  CSS: 'devicon-css3-plain',
  JavaScript: 'devicon-javascript-plain',
  Bootstrap: 'devicon-bootstrap-plain',
  Blade: 'devicon-laravel-plain',
  PHP: 'devicon-php-plain',
  Python: 'devicon-python-plain',
  Django: 'devicon-django-plain',
  'Express.js': 'devicon-express-original',
  'REST API': 'devicon-fastapi-plain',
  GitHub: 'devicon-github-original',
  Postman: 'devicon-postman-plain',
  'VS Code': 'devicon-vscode-plain',
}

interface SkillsSectionProps {
  isBlurred?: boolean
  onFocusSkills?: () => void
  onClearFocus?: () => void
}

export default function SkillsSection({
  isBlurred = false,
  onFocusSkills,
  onClearFocus,
}: SkillsSectionProps) {
  const { data, t } = useLanguage()
  const { skills } = data
  const featuredSkills = skills.filter((s) => s.featured)
  const [showAll, setShowAll] = useState(false)
  const [activeCat, setActiveCat] = useState<'ALL' | 'Frontend' | 'Backend' | 'Tools'>('ALL')

  const filtered =
    activeCat === 'ALL' ? skills : skills.filter((s) => s.category === activeCat)

  const handleToggleShowAll = () => {
    const nextShowAll = !showAll
    setShowAll(nextShowAll)
    if (nextShowAll) {
      onFocusSkills?.()
      smoothScrollToSection('skills', 680)
      window.history.replaceState(null, '', '#skills')
    }
  }

  return (
    <section
      id="skills"
      className="relative z-0 overflow-hidden border-b-[3px] border-black bg-[#F7F7F5]"
      aria-label="Skills section"
    >
      {/* Main Horizontal Strip matching reference layout */}
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr]">
        {/* Left Purple Label Block */}
        <button
          type="button"
          onClick={handleToggleShowAll}
          className="bg-[#7B4DFF] text-white px-5 py-3 md:border-r-[3px] border-b-[3px] md:border-b-0 border-black flex items-center text-left hover:bg-[#6938f0] transition-colors cursor-pointer"
          aria-expanded={showAll}
          aria-label={t.skills.toggleAria}
        >
          <div
            className={`w-full flex md:flex-col items-center md:items-start justify-between md:justify-center gap-1 section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
            <span className="font-display text-lg sm:text-xl font-black uppercase tracking-wide">
              {t.skills.heading}
            </span>
            <span className="inline-flex items-center gap-2 font-mono-brutal text-xs font-bold">
              <ArrowRight size={18} strokeWidth={2.5} />
              <span className="md:hidden text-[11px] uppercase">
                {showAll
                  ? t.skills.hideAllMobile
                  : `${t.skills.allCountMobile} (${skills.length})`}
              </span>
            </span>
          </div>
        </button>

        {/* Right Clean Tech Icons Bar */}
        <div
          className={`relative bg-[#F7F7F5] px-5 py-2.5 sm:px-8 sm:py-3 flex flex-col justify-center section-focus-content ${
            isBlurred ? 'section-focus-blurred' : ''
          }`}
        >
          <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-y-2.5 gap-x-4 items-center">
            {featuredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.32, delay: idx * 0.035, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center gap-1 group"
                title={`${skill.name} — ${skill.level}%`}
              >
                <div className="size-7 flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-1">
                  <i
                    className={`${deviconMap[skill.name] || 'devicon-codepen-plain'} text-2xl text-black`}
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono-brutal text-[10px] font-bold text-black text-center leading-tight">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Subtle corner toggle for viewing all 21 skills */}
          <div className="mt-2 pt-1.5 border-t border-black/15 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <span className="font-mono-brutal text-[10px] uppercase tracking-wider text-black/60">
              {t.skills.coreStack}
            </span>
            <button
              type="button"
              onClick={handleToggleShowAll}
              className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 font-mono-brutal text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#B6F336] transition-colors cursor-pointer"
            >
              <span>
                {showAll ? t.skills.hideFullStack : `${t.skills.viewAll} (${skills.length})`}
              </span>
              {showAll ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Full Stack Drawer */}
      <AnimatePresence>
        {showAll && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t-[3px] border-black bg-white"
          >
            <div
              className={`p-6 sm:p-8 section-focus-content ${
                isBlurred ? 'section-focus-blurred' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3 className="font-display text-sm sm:text-base font-black uppercase">
                  {t.skills.toolkitHeading}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(['ALL', 'Frontend', 'Backend', 'Tools'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCat(cat)}
                      className={`px-3 py-1 font-mono-brutal text-[11px] font-bold uppercase border-2 border-black cursor-pointer transition-colors ${activeCat === cat
                        ? 'bg-[#B6F336] text-black shadow-[2px_2px_0px_#000]'
                        : 'bg-white text-black hover:bg-[#F3F3EE]'
                        }`}
                    >
                      {cat === 'ALL' ? t.skills.allCategory : cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {filtered.map((skill) => (
                  <div
                    key={skill.name}
                    className="border-2 border-black bg-[#F7F7F5] p-2.5 xl:p-3 shadow-[3px_3px_0px_#000] flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-1.5 xl:gap-2">
                      <i
                        className={`${deviconMap[skill.name] || 'devicon-codepen-plain'} text-base xl:text-lg text-black shrink-0`}
                        aria-hidden="true"
                      />
                      <span className="font-mono-brutal text-[11px] xl:text-xs font-bold truncate">
                        {skill.name}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-white border border-black overflow-hidden">
                      <div
                        className="h-full bg-[#7B4DFF]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Softening Veil when Another Section is Focused */}
      <SectionFocusVeil
        active={isBlurred}
        onClear={onClearFocus}
        zIndexClass="z-20"
        label={t.veil.skills}
      />
    </section>
  )
}
