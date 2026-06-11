import { postApi } from './index.ts'

export default async(id: number, signature: string) => {
    await postApi('Mojr0920t7k5bHLbBL7Ty2F1Q', {
      data: signature,
      data2: id
    })
  }