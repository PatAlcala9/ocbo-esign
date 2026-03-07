import { ofetch } from 'ofetch'

// const STATUS = 'https://gateway.davaocity.gov.ph/api/pops/statusOP.ashx?oprefid='
const API = import.meta.env.VITE_BACKEND

export default async (application: string) => {
  try {
    // const fetch = await ofetch(STATUS + application, { parseResponse: JSON.parse, retry: 3, retryDelay: 500, retryStatusCodes: [400, 404, 405, 500, 502] })
    // const result = fetch
    // return result

    const fetch = await ofetch(API + `pops/statusOP/${application}/check-status-pops`, { parseResponse: JSON.parse, retry: 3, retryDelay: 500, retryStatusCodes: [400, 404, 405, 500, 502] })
    const result = fetch
    return result
  } catch {
    return null
  }
}
