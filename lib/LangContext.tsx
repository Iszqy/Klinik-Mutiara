'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import type { Lang } from '@/lib/constants'

interface LangContextType {
  lang: Lang
  toggleLang: () => void
  t: (text: { en: string; bm: string } | string) => string
}

const LangContext = createContext<LangContextType>({
  lang: 'en',
  toggleLang: () => {},
  t: (text) => (typeof text === 'string' ? text : text.en),
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'bm' : 'en'))

  const t = (text: { en: string; bm: string } | string): string => {
    if (typeof text === 'string') return text
    return text[lang]
  }

  return (
    <LangContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
