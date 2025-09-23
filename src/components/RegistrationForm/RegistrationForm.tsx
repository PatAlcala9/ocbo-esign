import './RegistrationForm.sass'
import { Button, Logo, Link, Box, Page, Form, Row, Column, Image, Display, Padding } from '../../components'
import { ofetch } from 'ofetch'
import { Combobox } from '@kobalte/core/combobox'
import { AiTwotoneCheckCircle } from 'solid-icons/ai'
import { TiArrowSortedDown } from 'solid-icons/ti'
import { createMemo, createSignal, createUniqueId, For, Show } from 'solid-js'

const OPTIONS = ['Apple', 'Banana', 'Blueberry', 'Grapes', 'Pineapple']

// const api = import.meta.env.BACKEND
// const assessors = await ofetch(api + 'get-list-assessors', { parseResponse: JSON.parse })
// const assessorsIDList = assessors.result
// const assessorsNameList = assessors.result2

// const [sample, setSample] = createSignal('')

export default () => {
  return (
    <>
      {/* <Form> */}
      {/* <span>{OPTIONS}</span>
      <span>{assessorsNameList}</span> */}

      {/* <span>{sample()}</span> */}
      {/* </Form> */}
    </>
  )
}
