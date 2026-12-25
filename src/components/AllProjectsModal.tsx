import { ArrowRight, GitFork, Layout, Lock } from 'lucide-react'
import { type Project } from '../data/portfolioData'
import { useLanguage } from '../context/LanguageContext'
import NeoModal from './NeoModal'

interface AllProjectsModalProps {
  open: boolean
  onClose: () => void
  onSelectProject: (project: Project) => void
}

export default function AllProjectsModal({
  open,
  onClose,
  onSelectProject,
}: AllProjectsModalProps) {
  const { data, t } = useLanguage()
  const { projects } = data

  return (
    <NeoModal
      open={open}
      onClose={onClose}
      title={`${t.modals.allProjectsTitle} (${projects.length})`}
      headerBg="bg-[#B6F336]"
      maxWidthClass="max-w-5xl"
    >
      <div className="p-5 sm:p-8 bg-[#F7F7F5]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className="border-[3px] border-black bg-white shadow-[5px_5px_0px_#000] flex flex-col justify-between overflow-hidden"
            >
              {/* Pink Frame */}
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onSelectProject(project)
                }}
                aria-label={`${t.projects.openDetailsPrefix} ${project.title}`}
                className="w-full text-left bg-[#FF7EA5] p-3 border-b-[3px] border-black cursor-pointer group"
              >
                <div className="relative h-44 border-2 border-black bg-[#FAF8F2] subtle-grid-bg overflow-hidden">
                  <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 bg-black text-white font-mono-brutal text-[10px] font-bold uppercase">
                    0{idx + 1} • {project.category}
                  </span>
                  <span className="absolute top-2.5 right-2.5 z-10 px-2 py-0.5 bg-[#FDE047] text-black border border-black font-mono-brutal text-[9px] font-bold uppercase inline-flex items-center gap-1">
                    <Layout size={10} />
                    <span>
                      {t.projects.uiuxPrefix} {project.uiux.screens.length}{' '}
                      {t.projects.uiuxScreensUnit}
                    </span>
                  </span>
                  <div className="absolute inset-0 p-6 flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`max-h-[84%] max-w-[82%] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                        project.image.endsWith('.jpg') ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </div>
                </div>
              </button>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-black uppercase text-black mb-1">
                    {project.title}
                  </h3>
                  <p className="font-mono-brutal text-[10px] font-bold text-[#7B4DFF] uppercase tracking-wide mb-2">
                    {project.uiux.layoutStyle}
                  </p>
                  <p className="font-mono-brutal text-xs text-black/80 leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-white border border-black font-mono-brutal text-[10px] font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 6 && (
                      <span className="px-2 py-0.5 bg-[#B6F336] border border-black font-mono-brutal text-[10px] font-bold">
                        +{project.techStack.length - 6}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t-2 border-black/15">
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onSelectProject(project)
                    }}
                    className="nb-btn bg-[#B6F336] text-black px-3.5 py-1.5 text-[11px]"
                  >
                    <span>{t.modals.viewDetails}</span>
                    <ArrowRight size={13} />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-brutal text-xs font-bold text-black hover:text-[#7B4DFF]"
                    >
                      <GitFork size={13} />
                      <span>{t.modals.github}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono-brutal text-[10px] font-bold uppercase text-black/65">
                      <Lock size={12} />
                      <span>{t.modals.internal}</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </NeoModal>
  )
}
