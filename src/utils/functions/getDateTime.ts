import getApi from "./getApi.ts"

export default async () => {
  const response = await getApi('9b8252593c09cbd0533d')
  return response.result
}