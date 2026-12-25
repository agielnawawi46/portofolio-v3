import { MapPin, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import NeoModal from './NeoModal'

interface AboutModalProps {
  open: boolean
  onClose: () => void
  onOpenResume: () => void
  onOpenContact: () => void
}

export default function AboutModal({
  open,
  onClose,
  onOpenResume,
  onOpenContact,
}: AboutModalProps) {
  const { data, t } = useLanguage()
  const { personal, skills } = data

  const categories = ['Frontend', 'Backend', 'Tools'] as const

  return (
    <NeoModal
      open={open}
      onClose={onClose}
      title={`${t.modals.aboutPrefix} ${personal.name}`}
      headerBg="bg-[#B6F336]"
      maxWidthClass="max-w-4xl"
    >
      <div className="p-6 sm:p-8 bg-white space-y-6">
        {/* Top Profile Row */}
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="w-32 sm:w-40 shrink-0 border-[3px] border-black shadow-[5px_5px_0px_#000] bg-[#FF7EA5] pt-2 px-2 pb-0 overflow-hidden">
            <img
              src="/foto.png"
              alt={personal.name}
              className="w-full aspect-[4/5] object-contain object-bottom nb-portrait-cutout"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 bg-[#7B4DFF] text-white border-2 border-black font-mono-brutal text-[10px] font-bold uppercase">
                {personal.tagline}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#F7F7F5] border-2 border-black font-mono-brutal text-[10px] font-bold">
                <MapPin size={11} />
                {personal.location}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-black">
              {personal.name}
            </h2>

            <div className="space-y-2.5 font-mono-brutal text-xs sm:text-sm text-black/85 leading-relaxed">
              {personal.longBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {categories.map((cat) => (
            <div
              key={cat}
              className="border-[2.5px] border-black bg-[#F7F7F5] shadow-[4px_4px_0px_#000] p-4"
            >
              <h3 className="font-display text-xs font-black uppercase tracking-wider mb-3 pb-1.5 border-b-2 border-black">
                {cat}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills
                  .filter((s) => s.category === cat)
                  .map((s) => (
                    <span
                      key={s.name}
                      className="px-2 py-0.5 bg-white border border-black font-mono-brutal text-[10px] font-bold"
                    >
                      {s.name}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenResume()
            }}
            className="nb-btn bg-[#B6F336] text-black px-5 py-2.5 text-xs"
          >
            <span>{t.modals.viewResume}</span>
            <ArrowRight size={14} />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenContact()
            }}
            className="nb-btn bg-[#7B4DFF] text-white px-5 py-2.5 text-xs"
          >
            <span>{t.modals.getInTouch}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </NeoModal>
  )
}
