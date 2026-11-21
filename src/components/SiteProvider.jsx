'use client'
import { createContext, useContext, useMemo } from 'react'
import { waLink as buildWaLink } from '../lib/data'

const Ctx = createContext(null)

export function SiteProvider({ settings, children }) {
  const value = useMemo(() => {
    const number = String(settings.wa_number).replace(/\D/g, '')
    return { settings, waLink: (msg) => buildWaLink(msg, number) }
  }, [settings])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useSite = () => useContext(Ctx)
