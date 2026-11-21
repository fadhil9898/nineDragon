'use client'
import { useEffect, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { getSupabase } from '@/lib/supabase-browser'
import { revalidateContent } from '@/app/admin/actions'
import { Btn, Field, inputCls } from './ui'

const FIELDS = [
  { key: 'wa_number', label: 'Nomor WhatsApp', hint: 'Format internasional tanpa +, contoh: 6281234567890' },
  { key: 'address', label: 'Alamat' },
  { key: 'hours', label: 'Jam operasional', hint: 'Contoh: Senin–Sabtu · 07.00–21.00 WIB' },
  { key: 'email', label: 'Email' },
]

export default function SettingsManager() {
  const sb = getSupabase()
  const [vals, setVals] = useState(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    sb.from('settings').select('key,value').then(({ data, error }) => {
      if (error) return setErr(error.message)
      setVals(Object.fromEntries(FIELDS.map((f) => [f.key, data.find((d) => d.key === f.key)?.value ?? ''])))
    })
  }, [sb])

  async function save(e) {
    e.preventDefault()
    setBusy(true)
    setErr('')
    setMsg('')
    const rows = Object.entries(vals).map(([key, value]) => ({ key, value: value.trim() }))
    const { error } = await sb.from('settings').upsert(rows)
    if (error) setErr(error.message)
    else {
      await revalidateContent()
      setMsg('Tersimpan. Website sudah diperbarui.')
    }
    setBusy(false)
  }

  if (!vals) return err ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{err}</p> : <Loader2 className="mx-auto my-12 animate-spin text-ink/30" />

  return (
    <form onSubmit={save} className="space-y-5 rounded-[2rem] border border-black/5 bg-white p-7">
      <h2 className="text-2xl font-semibold tracking-tight">Pengaturan Kontak</h2>
      {FIELDS.map((f) => (
        <Field key={f.key} label={f.label} hint={f.hint}>
          <input value={vals[f.key]} onChange={(e) => setVals({ ...vals, [f.key]: e.target.value })} className={inputCls} />
        </Field>
      ))}
      {err && <p className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">{err}</p>}
      {msg && <p className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-sm text-emerald-700"><Check size={15} /> {msg}</p>}
      <Btn type="submit" disabled={busy}>{busy && <Loader2 size={15} className="animate-spin" />} Simpan perubahan</Btn>
    </form>
  )
}
