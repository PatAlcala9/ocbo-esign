import getApiMulti from './getApiMulti'

export default async (division: string) => {
  let response
  if (division === 'electrical') {
    response = await getApiMulti('x_8BYjs9hbZLJKPE_cY_PaAdo')
  } else if (division === 'occupancy') {
    response = await getApiMulti('i0UiEk3HemH_c5ZaBBLSbJm9i')
  } else if (division === 'mechanical') {
    response = await getApiMulti('7LTv9CJwfhXMHypO2S8tyDeOi')
  }
  return [response.result, response.result2]
}
