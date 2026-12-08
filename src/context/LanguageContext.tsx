import React, { createContext, useContext, useEffect, useState } from 'react'
import { Language, TRANSLATIONS } from '../i18n/translations'

const LANG_STORAGE_KEY = 'lokamart_lang_v1'

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  toggleLang: () => void
  t: (typeof TRANSLATIONS)[Language]
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

function loadInitialLang(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // ignore storage errors
  }
  return 'id'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(loadInitialLang)

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // ignore
    }
    document.documentElement.lang = lang
    document.title = TRANSLATIONS[lang].metaTitle
  }, [lang])

  const setLang = (next: Language) => setLangState(next)
  const toggleLang = () => setLangState((prev) => (prev === 'id' ? 'en' : 'id'))

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return ctx
}
