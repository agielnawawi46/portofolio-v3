import { ExternalLink, GitFork, CheckCircle2, Layers, Lock, Tag } from 'lucide-react'
import type { Project } from '../data/portfolioData'
import { useLanguage } from '../context/LanguageContext'
import NeoModal from './NeoModal'
import ProjectUiUxPreview from './ProjectUiUxPreview'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
  onShowDemoToast: () => void
}

export default function ProjectModal({
  project,
  onClose,
  onShowDemoToast,
}: ProjectModalProps) {
  const { t } = useLanguage()

  if (!project) return null

  const handleDemoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (project.liveDemoUrl === '#') {
      e.preventDefault()
      onShowDemoToast()
    }
  }

  return (
    <NeoModal
      open={Boolean(project)}
      onClose={onClose}
      title={`${t.modals.projectPrefix} ${project.title}`}
      headerBg="bg-[#FF7EA5]"
      maxWidthClass="max-w-4xl"
    >
      {/* Visual Banner */}
      <div className="bg-[#B6F336] p-4 sm:p-5 border-b-[3px] border-black">
        <div className="relative border-[3px] border-black bg-[#FAF8F2] h-40 sm:h-48 flex items-center justify-center p-5 subtle-grid-bg overflow-hidden">
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-black text-white font-mono-brutal text-[10px] font-bold uppercase tracking-wider">
            {project.category}
          </span>
          <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#7B4DFF] text-white border-2 border-black font-mono-brutal text-[10px] font-bold uppercase tracking-wider">
            {project.liveDemoUrl === '#'
              ? project.githubUrl
                ? t.modals.localReady
                : t.modals.internalEnterprise
              : t.modals.liveNow}
          </span>

          <div className="absolute inset-0 p-8 sm:p-10 flex items-center justify-center">
            <img
              src={project.image}
              alt={project.title}
              className={`max-h-[85%] max-w-[82%] w-auto h-auto object-contain ${
                project.image.endsWith('.jpg') ? 'mix-blend-multiply' : ''
              }`}
            />
          </div>
        </div>
      </div>

      {/* Modal Body */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Title & Action Links */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b-2 border-dashed border-black/30">
          <div>
            <p className="font-mono-brutal text-[11px] font-bold uppercase tracking-wider text-[#7B4DFF] mb-1">
              {project.subtitle}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-black leading-tight">
              {project.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={project.liveDemoUrl}
              target={project.liveDemoUrl === '#' ? undefined : '_blank'}
              rel={project.liveDemoUrl === '#' ? undefined : 'noopener noreferrer'}
              onClick={handleDemoClick}
              className="nb-btn bg-[#B6F336] text-black px-4 py-2 text-xs"
            >
              <ExternalLink size={14} />
              <span>{t.modals.liveDemo}</span>
            </a>

            {project.githubUrl ? (
              project.githubUrl2 ? (
                <>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nb-btn bg-white text-black px-3.5 py-2 text-xs"
                  >
                    <GitFork size={14} />
                    <span>{t.modals.frontend}</span>
                  </a>
                  <a
                    href={project.githubUrl2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nb-btn bg-white text-black px-3.5 py-2 text-xs"
                  >
                    <GitFork size={14} />
                    <span>{t.modals.backend}</span>
                  </a>
                </>
              ) : (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn bg-white text-black px-4 py-2 text-xs"
                >
                  <GitFork size={14} />
                  <span>{t.modals.sourceCode}</span>
                </a>
              )
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F7F7F5] border-2 border-black font-mono-brutal text-[11px] font-bold uppercase text-black">
                <Lock size={13} />
                <span>{t.modals.privateRepo}</span>
              </span>
            )}
          </div>
        </div>

        {/* Interactive UI/UX Website Preview & Architecture */}
        <ProjectUiUxPreview key={project.id} project={project} />

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Overview & Highlights */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="font-display text-sm font-black uppercase tracking-wide mb-2">
                {t.modals.overview}
              </h3>
              <p className="font-mono-brutal text-xs sm:text-sm leading-relaxed text-black/85">
                {project.longDescription}
              </p>
            </div>

            <div className="border-[2.5px] border-black bg-[#F7F7F5] shadow-[4px_4px_0px_#000] p-4 sm:p-5">
              <h4 className="font-mono-brutal text-xs font-bold uppercase tracking-wider flex items-center gap-2 mb-3">
                <CheckCircle2 size={15} className="text-[#7B4DFF]" />
                {t.modals.highlights}
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-mono-brutal text-xs text-black/85"
                  >
                    <span className="size-2 mt-1.5 bg-[#FF7EA5] border border-black shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack & Specs */}
          <div className="lg:col-span-5 space-y-5">
            <div className="border-[2.5px] border-black bg-white shadow-[4px_4px_0px_#000] p-4 sm:p-5">
              <h3 className="font-mono-brutal text-xs font-bold uppercase tracking-wider flex items-center gap-2 mb-3">
                <Tag size={14} className="text-[#7B4DFF]" />
                {t.modals.techStack}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-[#B6F336] border-2 border-black font-mono-brutal text-[11px] font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-[2.5px] border-black bg-[#7B4DFF] text-white shadow-[4px_4px_0px_#000] p-4 sm:p-5">
              <h3 className="font-mono-brutal text-xs font-bold uppercase tracking-wider flex items-center gap-2 mb-3">
                <Layers size={14} />
                {t.modals.specs}
              </h3>
              <div className="grid grid-cols-2 gap-3 font-mono-brutal text-xs">
                <div>
                  <span className="text-[10px] uppercase opacity-75 block">{t.modals.category}</span>
                  <span className="font-bold">{project.category}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase opacity-75 block">{t.modals.platform}</span>
                  <span className="font-bold">{t.modals.platformValue}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase opacity-75 block">{t.modals.stackCount}</span>
                  <span className="font-bold">
                    {project.techStack.length} {t.modals.technologies}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase opacity-75 block">{t.modals.developer}</span>
                  <span className="font-bold">Agiel Nawawi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NeoModal>
  )
}
