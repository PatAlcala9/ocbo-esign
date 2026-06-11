import { ofetch } from 'ofetch'

const API = import.meta.env.VITE_BACKEND

export default async () => {
  try {
    const check = await ofetch(API + 'Pp4h5ZwIstV4C4BDErhBl1Xrg')
    const result = check.result
    return result
  } catch {
    return false
  }
}
