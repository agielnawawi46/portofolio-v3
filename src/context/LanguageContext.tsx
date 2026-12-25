import { createContext, useContext, useState, type ReactNode } from 'react'
import { portfolioData, uiCopy, type Lang } from '../data/portfolioData'

const STORAGE_KEY = 'agiel-portfolio-lang'

interface LanguageContextValue {
  lang: Lang
  setLang: (next: Lang) => void
  data: (typeof portfolioData)[Lang]
  t: (typeof uiCopy)[Lang]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved === 'id' || saved === 'en' ? saved : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  const setLang = (next: Lang) => {
    setLangState(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
  }

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        data: portfolioData[lang],
        t: uiCopy[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
