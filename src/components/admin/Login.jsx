'use client'
import { useState } from 'react'
import { Flame, Loader2 } from 'lucide-react'
import { getSupabase } from '@/lib/supabase-browser'
import { Btn, Field, inputCls } from './ui'

export default function Login() {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setErr('')
    const { error } = await getSupabase().auth.signInWithPassword({ email, password: pw })
    if (error) setErr('Email atau password salah.')
    setBusy(false)
  }

  return (
    <div className="grid min-h-screen place-items-center bg-snow px-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[2rem] border border-black/5 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white"><Flame size={22} /></span>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Masuk Admin</h1>
        <p className="mt-1 text-sm text-ink/50">Kelola menu, ulasan, dan kontak 9 Dragon.</p>
        <div className="mt-6 space-y-4">
          <Field label="Email"><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} autoComplete="email" /></Field>
          <Field label="Password"><input type="password" required value={pw} onChange={(e) => setPw(e.target.value)} className={inputCls} autoComplete="current-password" /></Field>
        </div>
        {err && <p className="mt-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">{err}</p>}
        <Btn type="submit" disabled={busy} className="mt-6 w-full !py-3">
          {busy && <Loader2 size={16} className="animate-spin" />} Masuk
        </Btn>
      </form>
    </div>
  )
}
