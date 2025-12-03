'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'changeme123'
const SESSION_COOKIE = 'leads-session'

export async function login(password: string) {
  if (password === ADMIN_PASSWORD) {
    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE, 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax', // Changed from 'strict' to 'lax' for better redirect support
      maxAge: 60 * 60 * 8, // 8 hours
      path: '/', // Ensure cookie is available across all paths
    })
    redirect('/leads') // Server-side redirect after setting cookie
  }
  return { success: false, error: 'Invalid password' }
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
  redirect('/leads/login')
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  return cookieStore.get(SESSION_COOKIE)?.value === 'authenticated'
}
