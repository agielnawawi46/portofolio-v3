import { useState, useEffect } from 'react'
import { type FocusSection } from './data/portfolioData'
import { useLanguage } from './context/LanguageContext'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import SkillsSection from './components/SkillsSection'
import FeaturedAboutRow from './components/FeaturedAboutRow'
import ExperienceContactRow from './components/ExperienceContactRow'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import AllProjectsModal from './components/AllProjectsModal'
import ContactModal from './components/ContactModal'
import ResumeModal from './components/ResumeModal'
import AboutModal from './components/AboutModal'
import ComingSoonToast from './components/ComingSoonToast'
import BackToHomeButton from './components/BackToHomeButton'

export default function App() {
  const { data } = useLanguage()
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [allProjectsOpen, setAllProjectsOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [toastMode, setToastMode] = useState<'demo' | 'blog' | null>(null)
  const [focusedSection, setFocusedSection] = useState<FocusSection>(null)

  const selectedProject =
    selectedProjectId !== null
      ? (data.projects.find((p) => p.id === selectedProjectId) ?? null)
      : null

  const hasOpenModal =
    selectedProject !== null ||
    allProjectsOpen ||
    contactOpen ||
    resumeOpen ||
    aboutOpen

  useEffect(() => {
    if (!focusedSection || hasOpenModal) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFocusedSection(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [focusedSection, hasOpenModal])

  const clearFocus = () => setFocusedSection(null)

  return (
    <div className="min-h-screen w-full bg-white text-black">
      {/* Full-Screen Framed Bento Container */}
      <div className="w-full min-h-screen border-[3px] border-black bg-white flex flex-col no-print">
        <Navbar
          focusedSection={focusedSection}
          onFocusChange={setFocusedSection}
          onOpenContact={() => setContactOpen(true)}
          onOpenBlogToast={() => setToastMode('blog')}
        />

        <main className="flex-1 [overflow-anchor:none]">
          {/* Screen 1: Full-Viewport Hero (Skills begins right below the fold) */}
          <div className="flex flex-col">
            <HeroSection
              isBlurred={focusedSection !== null}
              onClearFocus={clearFocus}
              onOpenResume={() => setResumeOpen(true)}
              onOpenContact={() => setContactOpen(true)}
            />

            <SkillsSection
              isBlurred={focusedSection !== null && focusedSection !== 'skills'}
              onFocusSkills={() => setFocusedSection('skills')}
              onClearFocus={clearFocus}
            />
          </div>

          {/* Screen 2: Featured Projects + About Me */}
          <FeaturedAboutRow
            focusedSection={focusedSection}
            onClearFocus={clearFocus}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
            onOpenAllProjects={() => setAllProjectsOpen(true)}
            onOpenFullProfile={() => setAboutOpen(true)}
          />

          {/* Screen 3: Experience + CTA (paired with Footer below to fill 100vh) */}
          <ExperienceContactRow
            isBlurred={focusedSection !== null}
            onClearFocus={clearFocus}
            onOpenResume={() => setResumeOpen(true)}
            onOpenContact={() => setContactOpen(true)}
          />
        </main>

        <Footer
          isBlurred={focusedSection !== null}
          onClearFocus={clearFocus}
          onOpenContact={() => setContactOpen(true)}
        />
      </div>

      <BackToHomeButton onBackHome={clearFocus} hidden={hasOpenModal} />

      {/* Interactive Modals & Notifications */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onShowDemoToast={() => setToastMode('demo')}
      />

      <AllProjectsModal
        open={allProjectsOpen}
        onClose={() => setAllProjectsOpen(false)}
        onSelectProject={(project) => setSelectedProjectId(project.id)}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <AboutModal
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <ComingSoonToast
        visible={toastMode !== null}
        mode={toastMode ?? 'demo'}
        onClose={() => setToastMode(null)}
      />
    </div>
  )
}
