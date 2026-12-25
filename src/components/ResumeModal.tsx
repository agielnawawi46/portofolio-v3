import { Download, MapPin, Printer } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import NeoModal from './NeoModal'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { data, t } = useLanguage()
  const { personal, projects, experiences } = data
  const workExperiences = experiences.filter((e) => e.type === 'work')
  const educationExperiences = experiences.filter((e) => e.type === 'education')

  const handlePrint = () => {
    window.print()
  }

  return (
    <NeoModal
      open={open}
      onClose={onClose}
      title={t.modals.cvHeaderTitle}
      headerBg="bg-[#B6F336]"
      maxWidthClass="max-w-4xl"
      printRoot
      headerRight={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-black shadow-[2px_2px_0px_#000] font-mono-brutal text-[10px] font-bold uppercase hover:bg-[#FF7EA5] transition-colors cursor-pointer"
          >
            <Printer size={13} />
            <span className="hidden sm:inline">{t.modals.printPdf}</span>
          </button>
          <a
            href={personal.cvUrl}
            download="CV-Agiel-Nawawi.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#7B4DFF] text-white border-2 border-black shadow-[2px_2px_0px_#000] font-mono-brutal text-[10px] font-bold uppercase hover:bg-[#6938f0] transition-colors"
          >
            <Download size={13} />
            <span>{t.modals.downloadPdf}</span>
          </a>
        </div>
      }
    >
      <div className="p-6 sm:p-10 print:p-0 bg-white space-y-6 print:space-y-4 text-black">
        {/* CV Header */}
        <header className="pb-5 border-b-[3px] border-black flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight">
              {personal.name}
            </h1>
            <p className="font-sans-brutal text-xs sm:text-sm font-bold uppercase tracking-wider text-[#7B4DFF] mt-1">
              {t.modals.cvSubtitle}
            </p>
          </div>
          <div className="font-mono-brutal text-[11px] space-y-0.5 sm:text-right">
            <p>{personal.location} • {personal.phone}</p>
            <p>{personal.email}</p>
            <p>github.com/agielnawawi46 • linkedin.com/in/agielnawawi46</p>
          </div>
        </header>

        {/* Summary */}
        <section>
          <h2 className="font-display text-sm font-black uppercase tracking-wider mb-2 px-2 py-0.5 bg-[#B6F336] border-2 border-black w-fit">
            {t.modals.summary}
          </h2>
          <p className="font-mono-brutal text-xs leading-relaxed text-black/85">
            {personal.longBio.join(' ')}
          </p>
        </section>

        {/* Work & Internship Experience */}
        <section>
          <h2 className="font-display text-sm font-black uppercase tracking-wider mb-3 px-2 py-0.5 bg-[#FF7EA5] border-2 border-black w-fit">
            {t.modals.workExp}
          </h2>
          <div className="space-y-4">
            {workExperiences.map((exp) => (
              <div key={exp.id} className="border-l-[3px] border-black pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans-brutal text-sm font-extrabold uppercase">
                    {exp.role} — {exp.company}
                  </h3>
                  <span className="font-mono-brutal text-[10px] font-bold text-black/75">
                    {exp.period}
                  </span>
                </div>
                {exp.location && (
                  <p className="inline-flex items-start gap-1 font-mono-brutal text-[10px] text-black/65 mt-0.5">
                    <MapPin size={11} className="shrink-0 mt-0.5" />
                    <span>{exp.location}</span>
                  </p>
                )}
                <p className="font-mono-brutal text-xs text-black/85 mt-1">
                  {exp.description}
                </p>
                {exp.highlights.length > 0 && (
                  <ul className="mt-1.5 space-y-1 font-mono-brutal text-[11px] text-black/80 list-disc pl-4">
                    {exp.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section>
          <h2 className="font-display text-sm font-black uppercase tracking-wider mb-3 px-2 py-0.5 bg-[#FDE047] border-2 border-black w-fit">
            {t.modals.techSkills}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-brutal text-xs">
            <div className="p-3 border-2 border-black bg-[#F7F7F5]">
              <strong className="block uppercase text-[10px] mb-1">{t.modals.langFrontend}</strong>
              <span>HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS, Alpine.js, Chart.js, Axios, Bootstrap, Laravel Blade</span>
            </div>
            <div className="p-3 border-2 border-black bg-[#F7F7F5]">
              <strong className="block uppercase text-[10px] mb-1">{t.modals.backendDbTools}</strong>
              <span>PHP 8.3+, Laravel 13, Python, Django, Node.js, Express.js, REST API, Socialite SSO, Spatie RBAC, DomPDF, PHPWord, MySQL, SQLite, PHPUnit, Git, VS Code</span>
            </div>
          </div>
        </section>

        {/* Project Experience */}
        <section>
          <h2 className="font-display text-sm font-black uppercase tracking-wider mb-3 px-2 py-0.5 bg-[#7B4DFF] text-white border-2 border-black w-fit">
            {t.modals.projectExp}
          </h2>
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id} className="border-l-[3px] border-black pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans-brutal text-sm font-extrabold uppercase">
                    {proj.title}
                  </h3>
                  <span className="font-mono-brutal text-[10px] font-bold text-black/70">
                    {proj.techStack.join(' • ')}
                  </span>
                </div>
                <p className="font-mono-brutal text-xs text-black/80 mt-1 mb-1.5">
                  {proj.longDescription}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Languages */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
          <section className="md:col-span-8">
            <h2 className="font-display text-sm font-black uppercase tracking-wider mb-3 px-2 py-0.5 bg-[#B6F336] border-2 border-black w-fit">
              {t.modals.education}
            </h2>
            <div className="space-y-3">
              {educationExperiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between gap-2 font-sans-brutal text-xs font-extrabold uppercase">
                    <span>{exp.company} — {exp.role}</span>
                    <span className="font-mono-brutal font-bold text-black/70">{exp.period}</span>
                  </div>
                  <p className="font-mono-brutal text-[11px] text-black/80 mt-0.5">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="md:col-span-4">
            <h2 className="font-display text-sm font-black uppercase tracking-wider mb-3 px-2 py-0.5 bg-white border-2 border-black w-fit">
              {t.modals.languages}
            </h2>
            <ul className="font-mono-brutal text-xs space-y-1.5">
              {personal.languages.map((lang) => (
                <li key={lang.name} className="flex justify-between border-b border-black/15 pb-1">
                  <span className="font-bold">{lang.name}</span>
                  <span>{lang.level}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </NeoModal>
  )
}
