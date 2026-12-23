import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { portfolioData, type FocusSection } from '../data/portfolioData'
import { smoothScrollToSection } from '../utils/smoothScroll'

interface NavbarProps {
  focusedSection: FocusSection
  onFocusChange: (section: FocusSection) => void
  onOpenContact: () => void
  onOpenBlogToast: () => void
}

const navLinks = [
  { href: '#hero', id: 'home', label: 'HOME' },
  { href: '#skills', id: 'skills', label: 'SKILLS' },
  { href: '#projects', id: 'projects', label: 'PROJECTS' },
  { href: '#about', id: 'about', label: 'ABOUT' },
  { href: '#experience', id: 'experience', label: 'EXPERIENCE' },
  { href: '#blog', id: 'blog', label: 'BLOG', isBlog: true },
]

export default function Navbar({
  focusedSection,
  onFocusChange,
  onOpenContact,
  onOpenBlogToast,
}: NavbarProps) {
  const { personal } = portfolioData.en
  const [activeSection, setActiveSection] = useState('home')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const lockScrollSpyUntilRef = useRef(0)
  const focusedSectionRef = useRef<FocusSection>(focusedSection)

  useEffect(() => {
    focusedSectionRef.current = focusedSection
    if (focusedSection) {
      lockScrollSpyUntilRef.current = Date.now() + 850
    }
  }, [focusedSection])

  useEffect(() => {
    const syncActiveSectionFromScroll = () => {
      const skillsEl = document.getElementById('skills')
      const projectsEl = document.getElementById('projects')
      const aboutEl = document.getElementById('about')
      const experienceEl = document.getElementById('experience')

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      const eTop = experienceEl
        ? experienceEl.getBoundingClientRect().top
        : Number.POSITIVE_INFINITY
      const reachedExpBottom =
        atBottom && (!experienceEl || eTop < window.innerHeight * 0.65)

      if (window.scrollY < 80) {
        setActiveSection('home')
        return
      }

      if (reachedExpBottom) {
        setActiveSection('experience')
        return
      }

      const triggerY = 120
      const candidates: Array<{ id: string; top: number }> = [
        { id: 'home', top: -window.scrollY },
      ]

      if (skillsEl) candidates.push({ id: 'skills', top: skillsEl.getBoundingClientRect().top })
      if (projectsEl) {
        const pTop = projectsEl.getBoundingClientRect().top
        candidates.push({ id: 'projects', top: pTop })
        // Only track #about via scroll when stacked vertically below #projects (mobile/tablet)
        if (aboutEl) {
          const aTop = aboutEl.getBoundingClientRect().top
          if (aTop > pTop + 40) {
            candidates.push({ id: 'about', top: aTop })
          }
        }
      }
      if (experienceEl) {
        candidates.push({ id: 'experience', top: experienceEl.getBoundingClientRect().top })
      }

      let current = 'home'
      for (const item of candidates) {
        if (item.top <= triggerY) {
          current = item.id
        }
      }
      setActiveSection(current)
    }

    const handleScroll = () => {
      if (Date.now() < lockScrollSpyUntilRef.current) return

      const skillsEl = document.getElementById('skills')
      const projectsEl = document.getElementById('projects')
      const aboutEl = document.getElementById('about')
      const experienceEl = document.getElementById('experience')

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24

      // Keep spotlight focus locked while user stays within the active section band,
      // and release focus automatically once user scrolls out into another section.
      const currentFocus = focusedSectionRef.current
      const eTop = experienceEl
        ? experienceEl.getBoundingClientRect().top
        : Number.POSITIVE_INFINITY
      const reachedExpBottom =
        atBottom && (!experienceEl || eTop < window.innerHeight * 0.65)

      if (currentFocus === 'skills' && skillsEl && projectsEl) {
        const skillsRect = skillsEl.getBoundingClientRect()
        const projectsTop = projectsEl.getBoundingClientRect().top
        const leftSkills =
          window.scrollY < 80 ||
          skillsRect.top > 180 ||
          (projectsTop <= 130 && skillsRect.bottom <= 180)
        if (!leftSkills) {
          setActiveSection('skills')
          return
        }
        onFocusChange(null)
      } else if (currentFocus === 'projects' && projectsEl) {
        const pTop = projectsEl.getBoundingClientRect().top
        const aTop = aboutEl ? aboutEl.getBoundingClientRect().top : pTop
        const isStacked = aTop > pTop + 40
        const leftProjects =
          pTop > 220 ||
          (isStacked ? aTop <= 160 && pTop < 0 : eTop <= 280 || reachedExpBottom)
        if (!leftProjects) {
          setActiveSection('projects')
          return
        }
        onFocusChange(null)
      } else if (currentFocus === 'about' && aboutEl) {
        const pTop = projectsEl ? projectsEl.getBoundingClientRect().top : 0
        const aTop = aboutEl.getBoundingClientRect().top
        const leftAbout = aTop > 220 || pTop > 220 || eTop <= 280 || reachedExpBottom
        if (!leftAbout) {
          setActiveSection('about')
          return
        }
        onFocusChange(null)
      }

      syncActiveSectionFromScroll()
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false)
      }
      if (!focusedSectionRef.current && Date.now() >= lockScrollSpyUntilRef.current) {
        syncActiveSectionFromScroll()
      }
    }

    if (!focusedSection && Date.now() >= lockScrollSpyUntilRef.current) {
      syncActiveSectionFromScroll()
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [focusedSection, onFocusChange])

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    lockScrollSpyUntilRef.current = Date.now() + 850
    onFocusChange(null)
    setActiveSection('home')
    setMenuOpen(false)
    smoothScrollToSection('hero', 680)
    window.history.replaceState(null, '', '#hero')
  }

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof navLinks)[number]
  ) => {
    if (link.id === 'home') {
      scrollToTop(e)
      return
    }

    if (link.isBlog) {
      e.preventDefault()
      setMenuOpen(false)
      onOpenBlogToast()
      return
    }

    lockScrollSpyUntilRef.current = Date.now() + 850
    setActiveSection(link.id)
    setMenuOpen(false)

    if (link.id === 'skills' || link.id === 'projects' || link.id === 'about') {
      onFocusChange(link.id)
    } else {
      onFocusChange(null)
    }

    const targetId = link.href.replace('#', '')
    if (document.getElementById(targetId)) {
      e.preventDefault()
      smoothScrollToSection(targetId, 680)
      window.history.replaceState(null, '', link.href)
    }
  }

  const indicatorId = hoveredId ?? focusedSection ?? activeSection

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b-[3px] border-black">
      <div className="flex items-stretch justify-between h-12 sm:h-14">
        {/* Left Brand Cell (Lime) */}
        <a
          href="#hero"
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 sm:px-6 bg-[#B6F336] border-r-[3px] border-black font-sans-brutal font-bold text-xs sm:text-sm tracking-tight text-black hover:bg-[#a7e629] transition-colors shrink-0"
          aria-label="Go to top"
        >
          <span className="font-mono-brutal font-bold text-xs sm:text-sm">&lt;/&gt;</span>
          <span className="uppercase tracking-wide font-extrabold">{personal.brand}</span>
        </a>

        {/* Center Navigation Cell (White) — shown lg+ so md tablets/half-screens never crowd */}
        <nav
          className="hidden lg:flex flex-1 items-center justify-center gap-5 xl:gap-8 px-4 bg-white"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const isHighlighted = indicatorId === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                onMouseEnter={() => setHoveredId(link.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(link.id)}
                onBlur={() => setHoveredId(null)}
                className={`relative py-1.5 font-sans-brutal text-[11px] lg:text-xs font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${
                  isHighlighted ? 'text-[#7B4DFF]' : 'text-black hover:text-[#7B4DFF]'
                }`}
              >
                {link.label}
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-purple-underline"
                    className="absolute bottom-0 inset-x-0 h-[3px] bg-[#7B4DFF]"
                    transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-stretch shrink-0">
          {/* Desktop & Tablet Contact CTA Cell (Purple) */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenContact()
            }}
            className="hidden sm:flex items-center gap-2 px-5 lg:px-7 bg-[#7B4DFF] border-l-[3px] border-black text-white font-sans-brutal font-bold text-xs uppercase tracking-wider hover:bg-[#6938f0] transition-colors cursor-pointer"
          >
            <span>CONTACT ME</span>
            <ArrowRight size={15} strokeWidth={2.5} />
          </button>

          {/* Mobile & Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center px-4 bg-white border-l-[3px] border-black text-black hover:bg-[#B6F336] transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Navigation (absolute so opening never shifts scrollY targets) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute inset-x-0 top-full z-40 border-t-[3px] border-b-[3px] border-black bg-white shadow-[0_6px_0_#000]"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const isActive = (focusedSection ?? activeSection) === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`px-5 py-3.5 text-xs font-sans-brutal font-bold uppercase tracking-widest border-b-2 border-black hover:bg-[#B6F336] transition-colors flex items-center justify-between ${
                      isActive ? 'text-[#7B4DFF] border-l-[5px] border-l-[#7B4DFF]' : 'text-black'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={14} />
                  </a>
                )
              })}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenContact()
                }}
                className="sm:hidden px-5 py-4 text-xs font-sans-brutal font-bold uppercase tracking-widest bg-[#7B4DFF] text-white flex items-center justify-between cursor-pointer"
              >
                <span>CONTACT ME</span>
                <ArrowRight size={15} />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
