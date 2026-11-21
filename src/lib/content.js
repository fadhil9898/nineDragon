import { cacheLife, cacheTag } from 'next/cache'
import { supabase } from './supabase'
import { WA_NUMBER } from './data'

export const DEFAULT_SETTINGS = {
  wa_number: WA_NUMBER,
  address: 'Jl. Kampus Raya No. 9, dekat Gerbang Utama',
  hours: 'Senin–Sabtu · 07.00–21.00 WIB',
  email: 'halo@9dragon.id',
}

const FALLBACK = { items: null, reviews: null, settings: DEFAULT_SETTINGS }

// Hasil di-cache 60 detik; tag 'content' dipakai dashboard untuk menyegarkan seketika
export async function getContent() {
  'use cache'
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 })
  cacheTag('content')
  if (!supabase) return FALLBACK
  try {
    const [m, r, s] = await Promise.all([
      supabase.from('menu_items').select('*').eq('is_active', true).order('sort_order'),
      supabase.from('reviews').select('*').eq('is_active', true).order('sort_order'),
      supabase.from('settings').select('key,value'),
    ])
    if (m.error || r.error || s.error) {
      console.error('Supabase:', m.error || r.error || s.error)
      return FALLBACK
    }
    const settings = { ...DEFAULT_SETTINGS }
    for (const row of s.data ?? []) if (row.value) settings[row.key] = row.value
    return { items: m.data, reviews: r.data, settings }
  } catch (e) {
    console.error('Supabase:', e)
    return FALLBACK
  }
}
