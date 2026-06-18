import getApi from './getApi'

export default async (id: string) => {
  const response = await getApi('49dd42b9454f27280be0', id)
  return response
}
