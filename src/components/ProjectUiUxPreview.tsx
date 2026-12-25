import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ImagePlus, Layout, Monitor, Palette, Users } from 'lucide-react'
import type { Project } from '../data/portfolioData'
import { useLanguage } from '../context/LanguageContext'

interface ProjectUiUxPreviewProps {
  project: Project
}

/**
 * Interactive Neo-Brutalist UI/UX screenshot stage and architecture overview
 * inside ProjectModal. Renders actual website screenshots when provided,
 * or clean ready-to-fill screenshot placeholder slots in the meantime.
 */
export default function ProjectUiUxPreview({ project }: ProjectUiUxPreviewProps) {
  const { t } = useLanguage()
  const [activeIdx, setActiveIdx] = useState(0)
  const { uiux } = project
  if (uiux.screens.length === 0) return null
  const safeIdx = activeIdx < uiux.screens.length ? activeIdx : 0
  const activeScreen = uiux.screens[safeIdx]
  const slug = uiux.domainUrl.split('.')[0].split('-')[0]
  const slotPath = `public/screenshots/${slug}-${activeScreen.id}.png`

  return (
    <section
      aria-label={t.modals.uiuxSectionTitle}
      className="border-[3px] border-black bg-[#F7F7F5] shadow-[5px_5px_0px_#000] p-4 sm:p-5 space-y-4"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-black">
        <h3 className="font-display text-sm sm:text-base font-black uppercase tracking-wide flex items-center gap-2 text-black">
          <Monitor size={16} className="text-[#7B4DFF]" />
          <span>{t.modals.uiuxSectionTitle}</span>
        </h3>
        <span className="px-2.5 py-0.5 bg-[#FDE047] border-2 border-black font-mono-brutal text-[10px] font-bold uppercase tracking-wider text-black">
          {uiux.screens.length} {t.modals.wireframeBadge}
        </span>
      </div>

      {/* Browser Frame Holding Actual Website Screenshot (or Ready Slot) */}
      <div className="border-[2.5px] border-black bg-white shadow-[4px_4px_0px_#000] overflow-hidden">
        {/* Browser Chrome Bar */}
        <div className="bg-black text-white px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#FF7EA5] border border-white/40" />
              <span className="size-2.5 rounded-full bg-[#FDE047] border border-white/40" />
              <span className="size-2.5 rounded-full bg-[#B6F336] border border-white/40" />
            </div>
            <span className="font-mono-brutal text-[10px] text-white/85 truncate px-2 py-0.5 bg-white/10 border border-white/25">
              https://{uiux.domainUrl}/{activeScreen.id}
            </span>
          </div>

          <span className="font-mono-brutal text-[10px] font-bold uppercase tracking-wider text-[#B6F336] shrink-0">
            {activeScreen.tab}
          </span>
        </div>

        {/* 16:9 Screenshot Stage (min-h ensures placeholder fits cleanly on narrow mobile) */}
        <div className="relative w-full min-h-[215px] sm:min-h-0 sm:aspect-[16/9] border-b-2 border-black bg-[#FAF8F2] subtle-grid-bg overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-${activeScreen.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              {activeScreen.screenshot ? (
                <img
                  src={activeScreen.screenshot}
                  alt={`${project.title} — ${activeScreen.title}`}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full p-3 sm:p-5 flex items-center justify-center">
                  <div className="w-full h-full border-2 border-dashed border-black/45 bg-white/90 flex flex-col items-center justify-center p-4 text-center gap-2">
                    <div className="size-11 sm:size-12 bg-[#FDE047] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center text-black">
                      <ImagePlus size={22} strokeWidth={2.25} />
                    </div>
                    <span className="px-2 py-0.5 bg-black text-white font-mono-brutal text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                      {activeScreen.tab}
                    </span>
                    <h4 className="font-display text-xs sm:text-sm font-black uppercase text-black">
                      {t.modals.screenshotSlotTitle}
                    </h4>
                    <p className="font-mono-brutal text-[10px] sm:text-xs text-black/75 max-w-md leading-relaxed">
                      {t.modals.screenshotSlotDesc}
                    </p>
                    <div className="inline-flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1 bg-[#F7F7F5] border border-black font-mono-brutal text-[10px] text-black/80">
                      <span className="font-bold uppercase">{t.modals.screenshotPathPrefix}</span>
                      <code className="font-bold text-[#7B4DFF]">{slotPath}</code>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic Screen Slots Selector Strip (adapts to each website's menu count) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 p-3 bg-[#F7F7F5] border-b-2 border-black">
          {uiux.screens.map((scr, idx) => {
            const isSelected = idx === safeIdx
            return (
              <button
                key={scr.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isSelected}
                className={`p-2 border-2 border-black text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#B6F336] shadow-[2px_2px_0px_#000]'
                    : 'bg-white hover:bg-[#FAF8F2]'
                }`}
              >
                <div className="size-9 border-2 border-black bg-[#FAF8F2] shrink-0 flex items-center justify-center overflow-hidden">
                  {scr.screenshot ? (
                    <img
                      src={scr.screenshot}
                      alt={scr.title}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <ImagePlus size={14} className="text-black/70" />
                  )}
                </div>
                <div className="min-w-0">
                  <span className="block font-mono-brutal text-[10px] font-extrabold uppercase text-black truncate">
                    {scr.tab}
                  </span>
                  <span className="block font-mono-brutal text-[9px] text-black/70 truncate">
                    {scr.title}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Screen Description & Elements */}
        <div className="p-3.5 sm:p-4 bg-white flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h4 className="font-sans-brutal text-sm font-extrabold uppercase text-black mb-1">
              {activeScreen.title}
            </h4>
            <p className="font-mono-brutal text-xs text-black/80 leading-relaxed">
              {activeScreen.summary}
            </p>
          </div>
          <div className="md:w-64 shrink-0">
            <span className="block font-mono-brutal text-[10px] font-bold uppercase tracking-wider text-black/60 mb-1.5">
              {t.modals.keyComponentsLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeScreen.elements.map((el) => (
                <span
                  key={el}
                  className="px-2 py-0.5 bg-[#F7F7F5] border border-black font-mono-brutal text-[10px] font-bold text-black"
                >
                  {el}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* UI/UX Metadata Grid: Flow, Layout, Users & Color Palette */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        {/* Core User Flow */}
        <div className="md:col-span-12 border-2 border-black bg-white p-3">
          <span className="block font-mono-brutal text-[10px] font-bold uppercase tracking-wider text-black/65 mb-2">
            {t.modals.userFlowLabel}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {uiux.userFlow.map((step, idx) => (
              <div key={step} className="inline-flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F2] border-2 border-black font-mono-brutal text-[11px] font-bold">
                  <span className="px-1 bg-[#7B4DFF] text-white text-[9px]">0{idx + 1}</span>
                  <span>{step}</span>
                </span>
                {idx < uiux.userFlow.length - 1 && (
                  <ArrowRight size={13} className="text-black shrink-0" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Layout Style */}
        <div className="md:col-span-4 border-2 border-black bg-white p-3">
          <span className="inline-flex items-center gap-1.5 font-mono-brutal text-[10px] font-bold uppercase tracking-wider text-black/65 mb-1">
            <Layout size={12} className="text-[#7B4DFF]" />
            <span>{t.modals.layoutStyleLabel}</span>
          </span>
          <p className="font-mono-brutal text-xs font-bold text-black leading-snug">
            {uiux.layoutStyle}
          </p>
        </div>

        {/* Target Users */}
        <div className="md:col-span-4 border-2 border-black bg-white p-3">
          <span className="inline-flex items-center gap-1.5 font-mono-brutal text-[10px] font-bold uppercase tracking-wider text-black/65 mb-1">
            <Users size={12} className="text-[#7B4DFF]" />
            <span>{t.modals.targetUsersLabel}</span>
          </span>
          <p className="font-mono-brutal text-xs font-bold text-black leading-snug">
            {uiux.targetUsers}
          </p>
        </div>

        {/* Palette */}
        <div className="md:col-span-4 border-2 border-black bg-white p-3">
          <span className="inline-flex items-center gap-1.5 font-mono-brutal text-[10px] font-bold uppercase tracking-wider text-black/65 mb-1.5">
            <Palette size={12} className="text-[#7B4DFF]" />
            <span>{t.modals.colorPaletteLabel}</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {uiux.palette.map((swatch) => (
              <div key={swatch.hex} className="inline-flex items-center gap-1.5">
                <span
                  className="size-4 border-2 border-black shrink-0"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <span className="font-mono-brutal text-[10px] font-bold text-black">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
