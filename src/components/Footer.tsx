import { portfolioData } from '../data/portfolioData'
import { smoothScrollToSection } from '../utils/smoothScroll'
import { SocialButtonsRow } from './SocialIcons'
import SectionFocusVeil from './SectionFocusVeil'

interface FooterProps {
  isBlurred?: boolean
  onClearFocus?: () => void
  onOpenContact: () => void
}

export default function Footer({
  isBlurred = false,
  onClearFocus,
  onOpenContact,
}: FooterProps) {
  const { personal } = portfolioData.en

  return (
    <footer
      className="relative z-0 overflow-hidden bg-white"
      aria-label="Footer"
    >
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr_auto] items-stretch">
        {/* Left Brand Cell (Lime) */}
        <a
          href="#hero"
          aria-label="Go to top"
          onClick={(e) => {
            e.preventDefault()
            onClearFocus?.()
            smoothScrollToSection('hero', 680)
            window.history.replaceState(null, '', '#hero')
          }}
          className="bg-[#B6F336] px-5 py-4 border-b-[3px] md:border-b-0 md:border-r-[3px] border-black flex items-center justify-center md:justify-start gap-2 font-sans-brutal font-extrabold text-xs tracking-wide text-black hover:bg-[#a7e629] transition-colors"
        >
          <span
            className={`inline-flex items-center gap-2 section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
            <span className="font-mono-brutal">&lt;/&gt;</span>
            <span>{personal.brand}</span>
          </span>
        </a>

        {/* Center Copyright Cell */}
        <div className="px-6 py-4 border-b-[3px] md:border-b-0 md:border-r-[3px] border-black flex items-center justify-center bg-white text-center">
          <p
            className={`font-mono-brutal text-[11px] font-medium text-black section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
        </div>

        {/* Right Social Buttons Cell */}
        <div className="px-5 py-3.5 bg-white flex items-center justify-center">
          <div
            className={`section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
            <SocialButtonsRow onEmailClick={onOpenContact} sizeClass="size-8" />
          </div>
        </div>
      </div>

      {/* Softening Veil when Another Section is Focused */}
      <SectionFocusVeil
        active={isBlurred}
        onClear={onClearFocus}
        zIndexClass="z-20"
        label="Restore focus to Footer section"
      />
    </footer>
  )
}
