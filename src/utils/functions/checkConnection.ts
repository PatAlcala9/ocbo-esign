import { ofetch } from 'ofetch'

const API = import.meta.env.VITE_BACKEND

export default async () => {
  try {
    const check = await ofetch(API + '3e9e21e59c08b2d5780b')
    const result = check.result
    return result
  } catch {
    return false
  }
}
