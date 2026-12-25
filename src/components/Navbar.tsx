import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { type FocusSection } from '../data/portfolioData'
import { useLanguage } from '../context/LanguageContext'
import { smoothScrollToSection } from '../utils/smoothScroll'

interface NavbarProps {
  focusedSection: FocusSection
  onFocusChange: (section: FocusSection) => void
  onOpenContact: () => void
  onOpenBlogToast: () => void
}

export default function Navbar({
  focusedSection,
  onFocusChange,
  onOpenContact,
  onOpenBlogToast,
}: NavbarProps) {
  const { lang, setLang, data, t } = useLanguage()
  const { personal } = data
  const navLinks: Array<{ href: string; id: string; label: string; isBlog?: boolean }> = [
    { href: '#hero', id: 'home', label: t.nav.home },
    { href: '#skills', id: 'skills', label: t.nav.skills },
    { href: '#projects', id: 'projects', label: t.nav.projects },
    { href: '#about', id: 'about', label: t.nav.about },
    { href: '#experience', id: 'experience', label: t.nav.experience },
    { href: '#blog', id: 'blog', label: t.nav.blog, isBlog: true },
  ]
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
          className="flex items-center lg:justify-center gap-2 px-3.5 sm:px-5 lg:px-4 lg:w-[176px] xl:w-[220px] bg-[#B6F336] border-r-[3px] border-black font-sans-brutal font-bold text-xs sm:text-sm tracking-tight text-black hover:bg-[#a7e629] transition-colors shrink-0 whitespace-nowrap"
          aria-label={t.nav.goTop}
        >
          <span className="font-mono-brutal font-bold text-xs sm:text-sm">&lt;/&gt;</span>
          <span className="uppercase tracking-wide font-extrabold">{personal.brand}</span>
        </a>

        {/* Center Navigation Cell (White) — shown lg+ so md tablets/half-screens never crowd */}
        <nav
          className="hidden lg:flex flex-1 min-w-0 items-center justify-center lg:gap-4 xl:gap-6 2xl:gap-8 px-3 xl:px-6 bg-white"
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
                className={`relative py-1.5 font-sans-brutal text-[11px] xl:text-xs font-bold uppercase tracking-[0.06em] xl:tracking-widest transition-colors whitespace-nowrap ${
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
          {/* Language Switcher Cell (Neo-Brutalist framed pill inside white cell) */}
          <div className="flex items-center px-2.5 sm:px-3.5 border-l-[3px] border-black bg-white">
            <div className="inline-flex items-stretch border-2 border-black shadow-[2px_2px_0px_#000] bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                title="Bahasa Indonesia"
                className={`px-2 sm:px-2.5 py-1 font-mono-brutal text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider border-r-2 border-black transition-colors cursor-pointer ${
                  lang === 'id'
                    ? 'bg-[#FDE047] text-black'
                    : 'bg-white text-black/65 hover:bg-[#B6F336] hover:text-black'
                }`}
              >
                IN
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                title="English"
                className={`px-2 sm:px-2.5 py-1 font-mono-brutal text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#FDE047] text-black'
                    : 'bg-white text-black/65 hover:bg-[#B6F336] hover:text-black'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Desktop & Tablet Contact CTA Cell (Purple) */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenContact()
            }}
            className="hidden sm:flex items-center justify-center gap-2 px-4 xl:px-7 bg-[#7B4DFF] border-l-[3px] border-black text-white font-sans-brutal font-bold text-[11px] xl:text-xs uppercase tracking-wider hover:bg-[#6938f0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{t.nav.contact}</span>
            <ArrowRight size={15} strokeWidth={2.5} />
          </button>

          {/* Mobile & Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden w-12 sm:w-14 flex items-center justify-center bg-white border-l-[3px] border-black text-black hover:bg-[#B6F336] transition-colors cursor-pointer"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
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
            <nav className="flex flex-col divide-y-2 divide-black" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const isActive = (focusedSection ?? activeSection) === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`px-5 py-3.5 text-xs font-sans-brutal font-bold uppercase tracking-widest hover:bg-[#B6F336] transition-colors flex items-center justify-between ${
                      isActive ? 'bg-[#F7F7F5] text-[#7B4DFF]' : 'text-black'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {isActive && (
                        <span
                          className="size-2 bg-[#7B4DFF] border border-black shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{link.label}</span>
                    </span>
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
                className="sm:hidden px-5 py-4 text-xs font-sans-brutal font-bold uppercase tracking-widest bg-[#7B4DFF] hover:bg-[#6938f0] text-white flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>{t.nav.contact}</span>
                <ArrowRight size={15} />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
