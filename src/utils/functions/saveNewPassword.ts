import { postApi } from './index.ts'

export default async(id: number, password: string) => {
  await postApi('OlykasgteDAKGmmSpohb7RgNc', {
      data: password,
      data2: id
    })
  }