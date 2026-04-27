import { postApi } from './index.ts'

export default async(id: number, name: string) => {
    await postApi('update-signature', {
      data: id,
      data2: name
    })
  }