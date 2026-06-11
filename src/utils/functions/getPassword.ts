import getApi from './getApi'

export default async (id: string) => {
  const response = await getApi('Sd1CuUVPJygL4HkpJ2fVI6ddj', id)
  return response
}
