import getApi from "./getApi.ts"

export default async () => {
  const response = await getApi('get-datetime')
  return response.result
}