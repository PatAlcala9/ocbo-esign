import { postApi } from './index.ts'

export default async(id: number, signature: string) => {
    await postApi('update-signature', {
      data: signature,
      data2: id
    })
  }