'use server'
import { updateTag } from 'next/cache'

// Dipanggil setelah admin menyimpan data, supaya website publik langsung diperbarui
export async function revalidateContent() {
  updateTag('content')
}
