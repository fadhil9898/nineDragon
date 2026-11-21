'use client'
import { useCallback, useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Eye, EyeOff, ImagePlus, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react'
import { getSupabase } from '@/lib/supabase-browser'
import { revalidateContent } from '@/app/admin/actions'
import { Btn, Field, compressImage, inputCls } from './ui'

export default function CrudManager({ table, title, fields, summary }) {
  const sb = getSupabase()
  const [rows, setRows] = useState(null)
  const [form, setForm] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    const { data, error } = await sb.from(table).select('*').order('sort_order')
    if (error) setErr(error.message)
    else setRows(data)
  }, [sb, table])

  useEffect(() => { load() }, [load])

  // Jalankan operasi database, lalu segarkan website publik dan daftar
  async function run(promise) {
    setBusy(true)
    setErr('')
    const { error } = await promise
    if (error) setErr(error.message)
    else {
      await revalidateContent()
      await load()
    }
    setBusy(false)
    return !error
  }

  async function save(e) {
    e.preventDefault()
    const payload = {}
    fields.forEach((f) => {
      const v = form[f.key]
      payload[f.key] = f.type === 'rating' ? Number(v ?? 5) : (v ?? '')
    })
    const ok = await run(
      form.id
        ? sb.from(table).update(payload).eq('id', form.id)
        : sb.from(table).insert({ ...payload, sort_order: (rows.at(-1)?.sort_order ?? 0) + 1 }),
    )
    if (ok) setForm(null)
  }

  const toggle = (r) => run(sb.from(table).update({ is_active: !r.is_active }).eq('id', r.id))

  function move(i, dir) {
    const next = [...rows]
    ;[next[i], next[i + dir]] = [next[i + dir], next[i]]
    return run(
      Promise.all(next.map((r, idx) => sb.from(table).update({ sort_order: idx + 1 }).eq('id', r.id))).then(
        (rs) => rs.find((r) => r.error) ?? { error: null },
      ),
    )
  }

  async function remove(r) {
    if (!confirm('Hapus item ini? Tindakan ini tidak bisa dibatalkan.')) return
    const ok = await run(sb.from(table).delete().eq('id', r.id))
    if (ok && r.image_url?.includes('/menu/')) sb.storage.from('menu').remove([r.image_url.split('/menu/').pop()])
  }

  async function pickImage(key, file) {
    if (!file) return
    setBusy(true)
    setErr('')
    try {
      const blob = await compressImage(file)
      const path = `${Date.now()}.jpg`
      const { error } = await sb.storage.from('menu').upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' })
      if (error) throw error
      setForm((f) => ({ ...f, [key]: sb.storage.from('menu').getPublicUrl(path).data.publicUrl }))
    } catch (e) {
      setErr(e.message)
    }
    setBusy(false)
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <Btn onClick={() => setForm({ rating: 5 })}><Plus size={16} /> Tambah</Btn>
      </div>

      {err && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{err}</p>}
      {rows === null && !err && <Loader2 className="mx-auto my-12 animate-spin text-ink/30" />}
      {rows?.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-ink/50">Belum ada data. Klik Tambah.</p>}

      <ul className="space-y-3">
        {rows?.map((r, i) => {
          const s = summary(r)
          return (
            <li key={r.id} className={`flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-4 transition ${r.is_active ? '' : 'opacity-50'}`}>
              {s.image !== undefined && (
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-snow">
                  {s.image && <img src={s.image} alt="" className="h-full w-full object-cover" />}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{s.title}</p>
                <p className="truncate text-sm text-ink/50">{s.sub}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button disabled={busy || i === 0} onClick={() => move(i, -1)} className="rounded-full p-2 hover:bg-black/5 disabled:opacity-30" aria-label="Naikkan"><ArrowUp size={16} /></button>
                <button disabled={busy || i === rows.length - 1} onClick={() => move(i, 1)} className="rounded-full p-2 hover:bg-black/5 disabled:opacity-30" aria-label="Turunkan"><ArrowDown size={16} /></button>
                <button disabled={busy} onClick={() => toggle(r)} className="rounded-full p-2 hover:bg-black/5" aria-label="Tampil/sembunyikan" title={r.is_active ? 'Tampil di website' : 'Disembunyikan'}>
                  {r.is_active ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button onClick={() => setForm(r)} className="rounded-full p-2 hover:bg-black/5" aria-label="Edit"><Pencil size={16} /></button>
                <button disabled={busy} onClick={() => remove(r)} className="rounded-full p-2 text-red-500 hover:bg-red-50" aria-label="Hapus"><Trash2 size={16} /></button>
              </div>
            </li>
          )
        })}
      </ul>

      {form && (
        <div className="fixed inset-0 z-30 grid place-items-end bg-black/30 backdrop-blur-sm sm:place-items-center" onClick={() => !busy && setForm(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-t-[2rem] bg-white p-7 shadow-2xl sm:rounded-[2rem]">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold tracking-tight">{form.id ? 'Edit' : 'Tambah'} {title}</h3>
              <button type="button" onClick={() => setForm(null)} className="rounded-full p-2 hover:bg-black/5" aria-label="Tutup"><X size={18} /></button>
            </div>

            {fields.map((f) => (
              <Field key={f.key} label={f.label} hint={f.hint}>
                {f.type === 'textarea' ? (
                  <textarea rows={3} required={f.required} value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} className={inputCls} />
                ) : f.type === 'rating' ? (
                  <select value={form[f.key] ?? 5} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} className={inputCls}>
                    {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
                  </select>
                ) : f.type === 'image' ? (
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-snow">
                      {form[f.key] && <img src={form[f.key]} alt="" className="h-full w-full object-cover" />}
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-black/5 px-4 py-2 text-sm font-medium hover:bg-black/10">
                      <ImagePlus size={16} /> {form[f.key] ? 'Ganti foto' : 'Pilih foto'}
                      <input type="file" accept="image/*" hidden onChange={(e) => pickImage(f.key, e.target.files[0])} />
                    </label>
                    {form[f.key] && <button type="button" onClick={() => setForm({ ...form, [f.key]: '' })} className="text-sm text-red-500">Hapus</button>}
                  </div>
                ) : (
                  <input required={f.required} value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} className={inputCls} />
                )}
              </Field>
            ))}

            {err && <p className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">{err}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <Btn type="button" variant="ghost" onClick={() => setForm(null)}>Batal</Btn>
              <Btn type="submit" disabled={busy}>{busy && <Loader2 size={15} className="animate-spin" />} Simpan</Btn>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
