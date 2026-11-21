export const inputCls =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink/70">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink/40">{hint}</span>}
    </label>
  )
}

const BTN = {
  primary: 'bg-brand text-white hover:bg-[#0077ed]',
  ghost: 'bg-black/5 text-ink hover:bg-black/10',
  danger: 'bg-red-50 text-red-600 hover:bg-red-100',
}

export function Btn({ variant = 'primary', className = '', ...p }) {
  return (
    <button
      {...p}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition active:scale-95 disabled:opacity-50 ${BTN[variant]} ${className}`}
    />
  )
}

// Perkecil foto (maks. 1280px, JPEG) supaya hemat penyimpanan dan website tetap cepat
export async function compressImage(file, maxW = 1280, quality = 0.82) {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, maxW / bmp.width)
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale)
  c.height = Math.round(bmp.height * scale)
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
  return new Promise((res) => c.toBlob(res, 'image/jpeg', quality))
}
