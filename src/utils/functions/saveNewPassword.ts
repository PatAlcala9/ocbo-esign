import { postApi } from './index.ts'

export default async(id: number, password: string) => {
  await postApi('update-password', {
      data: password,
      data2: id
    })
  }