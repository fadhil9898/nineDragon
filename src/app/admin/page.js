'use client'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { getSupabase } from '@/lib/supabase-browser'
import Login from '@/components/admin/Login'
import Dashboard from '@/components/admin/Dashboard'

const HAS_ENV = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
)

function Center({ children }) {
  return <div className="grid min-h-screen place-items-center bg-snow px-6 text-center text-ink/60">{children}</div>
}

export default function AdminPage() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    if (!HAS_ENV) return
    const sb = getSupabase()
    sb.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  if (!HAS_ENV) return <Center>File .env.local belum diisi kunci Supabase.</Center>
  if (session === undefined) return <Center><Loader2 className="animate-spin" /></Center>
  return session ? <Dashboard email={session.user.email} /> : <Login />
}
