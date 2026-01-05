import { postApi } from './index.ts'

export default async(id: number, password: string) => {
  await postApi('update-password', {
      data: id,
      data2: password
    })
  }