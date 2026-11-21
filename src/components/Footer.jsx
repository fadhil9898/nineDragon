'use client'

import { Flame, MessageCircle, Mail } from 'lucide-react'
import { NAV_LINKS } from '../lib/data'
import { useSite } from './SiteProvider'

const Instagram = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

const TikTok = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
)

const makeSocials = (waLink, email) => [
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/moch_fadhlil?bqrl=MW5yMXI4Mzh6d3A5Mw%3D%3D&utm_source=qr' },
  { icon: TikTok, label: 'TikTok', href: 'https://www.tiktok.com/@verldolaga?_r=1&_t=ZS-9BZqs89axDI' },
  { icon: MessageCircle, label: 'WhatsApp', href: waLink() },
  { icon: Mail, label: 'Email', href: 'mailto:' + email },
]

export default function Footer() {
  const { settings, waLink } = useSite()
  const SOCIALS = makeSocials(waLink, settings.email)
  return (
    <footer className="px-6 pb-10 pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <a href="#top" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-white">
                <Flame size={16} strokeWidth={2.4} />
              </span>
              9 Dragon
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink/50">
              Makan praktis, lezat, dan terjangkau untuk mahasiswa yang jadwalnya tidak pernah longgar.
            </p>
          </div>

          <nav aria-label="Tautan cepat" className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-ink/60 transition-colors hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-full bg-snow text-ink/70 transition-all duration-300 hover:-translate-y-1 hover:bg-brand hover:text-white hover:shadow-[0_10px_30px_rgba(0,113,227,0.35)]"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-black/5 pt-6 text-xs text-ink/40 sm:flex-row">
          <p>© 2026 9 Dragon. Seluruh hak cipta dilindungi.</p>
          <div className="flex gap-5">
            <a href="#top" className="hover:text-ink">Kebijakan Privasi</a>
            <a href="#top" className="hover:text-ink">Syarat &amp; Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
