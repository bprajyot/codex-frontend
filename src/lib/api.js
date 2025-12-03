// FILE: src/lib/api.js
import { supabase } from './supabaseClient'

export async function apiFetch(path, options = {}) {
  const {
    data: { session }
  } = await supabase.auth.getSession()

  const token = session?.access_token

  return fetch(`${import.meta.env.VITE_API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  })
}
