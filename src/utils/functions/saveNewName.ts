import { postApi } from './index.ts'

export default async(id: number, name: string) => {
    await postApi('update-name', {
      data: id,
      data2: name
    })
  }