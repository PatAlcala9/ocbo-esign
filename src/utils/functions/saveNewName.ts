import { postApi } from './index.ts'

export default async(id: number, name: string) => {
    await postApi('ezZA-04_MYXo4KhG9A8QEkqZa', {
      data: name,
      data2: id
    })
  }