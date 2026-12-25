import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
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
  const { data, t } = useLanguage()
  const { personal } = data

  const handleBackToHome = () => {
    onClearFocus?.()
    smoothScrollToSection('hero', 680)
    window.history.replaceState(null, '', '#hero')
  }

  return (
    <footer
      className="relative z-0 overflow-hidden bg-white"
      aria-label="Footer"
    >
      <div className="grid grid-cols-[1fr_56px] lg:grid-cols-[176px_1fr_auto_64px] xl:grid-cols-[220px_1fr_auto_64px] items-stretch">
        {/* Left Brand Cell (Lime) */}
        <a
          href="#hero"
          aria-label={t.nav.goTop}
          onClick={(e) => {
            e.preventDefault()
            handleBackToHome()
          }}
          className="order-1 col-span-1 bg-[#B6F336] px-4 py-3.5 lg:py-4 border-r-[3px] border-b-[3px] lg:border-b-0 border-black flex items-center justify-start lg:justify-center gap-2 font-sans-brutal font-extrabold text-xs tracking-wide text-black hover:bg-[#a7e629] transition-colors whitespace-nowrap"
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
        <div className="order-4 lg:order-2 col-span-2 lg:col-span-1 px-4 lg:px-5 xl:px-6 py-3 lg:py-4 bg-[#F7F7F5] lg:bg-white lg:border-r-[3px] border-black flex items-center justify-center text-center">
          <p
            className={`font-mono-brutal text-[11px] font-medium text-black section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
            © {new Date().getFullYear()} {personal.name}. {t.footer.copyright}
          </p>
        </div>

        {/* Social Buttons Cell */}
        <div className="order-3 col-span-2 lg:col-span-1 px-5 py-3.5 bg-white border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black flex items-center justify-center">
          <div
            className={`pb-0.5 pr-0.5 section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
            <SocialButtonsRow onEmailClick={onOpenContact} sizeClass="size-8" />
          </div>
        </div>

        {/* Far-Right Dedicated Back to Home Cell (Lime Arrow-Only) */}
        <button
          id="footer-home-btn"
          type="button"
          onClick={handleBackToHome}
          aria-label={t.footer.backToHomeAria}
          title={t.footer.backToHomeAria}
          className="order-2 lg:order-4 col-span-1 group bg-[#B6F336] hover:bg-[#a7e629] py-3.5 lg:py-4 border-b-[3px] lg:border-b-0 border-black flex items-center justify-center text-black transition-colors cursor-pointer"
        >
          <span
            className={`inline-flex items-center justify-center section-focus-content ${
              isBlurred ? 'section-focus-blurred' : ''
            }`}
          >
            <ArrowUp
              size={18}
              strokeWidth={2.75}
              className="transition-transform duration-150 group-hover:-translate-y-0.5"
            />
          </span>
        </button>
      </div>

      {/* Softening Veil when Another Section is Focused */}
      <SectionFocusVeil
        active={isBlurred}
        onClear={onClearFocus}
        zIndexClass="z-20"
        label={t.veil.footer}
      />
    </footer>
  )
}
