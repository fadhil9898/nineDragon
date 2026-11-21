'use client'
import { useState } from 'react'
import { ExternalLink, Flame, LogOut } from 'lucide-react'
import { getSupabase } from '@/lib/supabase-browser'
import CrudManager from './CrudManager'
import SettingsManager from './SettingsManager'
import { Btn } from './ui'

const MENU_FIELDS = [
  { key: 'title', label: 'Nama menu', required: true },
  { key: 'tag', label: 'Tag', hint: 'Contoh: Best Seller, Minuman, Sehat' },
  { key: 'description', label: 'Deskripsi', type: 'textarea' },
  { key: 'impact', label: 'Klaim singkat', hint: 'Contoh: 3.200+ porsi per bulan' },
  { key: 'image_url', label: 'Foto menu', type: 'image' },
]

const REVIEW_FIELDS = [
  { key: 'name', label: 'Nama pelanggan', required: true },
  { key: 'role', label: 'Peran / jurusan', hint: 'Contoh: Mahasiswa Akuntansi, Semester 5' },
  { key: 'body', label: 'Isi ulasan', type: 'textarea', required: true },
  { key: 'rating', label: 'Rating (bintang)', type: 'rating' },
]

const TABS = [
  { id: 'menu', label: 'Menu' },
  { id: 'reviews', label: 'Ulasan' },
  { id: 'settings', label: 'Pengaturan' },
]

export default function Dashboard({ email }) {
  const [tab, setTab] = useState('menu')

  return (
    <div className="min-h-screen bg-snow">
      <header className="sticky top-0 z-20 border-b border-black/5 bg-white/70 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-white"><Flame size={16} /></span>
            9 Dragon Admin
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink/60 hover:bg-black/5 sm:flex">
              Lihat website <ExternalLink size={14} />
            </a>
            <Btn variant="ghost" onClick={() => getSupabase().auth.signOut()} title={email}>
              <LogOut size={15} /> Keluar
            </Btn>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-8">
        <div className="mb-6 inline-flex rounded-full bg-black/5 p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${tab === t.id ? 'bg-white shadow-sm' : 'text-ink/50 hover:text-ink'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'menu' && (
          <CrudManager
            key="menu"
            table="menu_items"
            title="Menu Favorit"
            fields={MENU_FIELDS}
            summary={(r) => ({ title: r.title, sub: r.tag, image: r.image_url })}
          />
        )}
        {tab === 'reviews' && (
          <CrudManager
            key="reviews"
            table="reviews"
            title="Ulasan Pelanggan"
            fields={REVIEW_FIELDS}
            summary={(r) => ({ title: r.name, sub: `${'★'.repeat(r.rating)} · ${r.role ?? ''}` })}
          />
        )}
        {tab === 'settings' && <SettingsManager />}
      </main>
    </div>
  )
}
