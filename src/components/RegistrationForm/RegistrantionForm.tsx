import { Button, Logo, Link, Box, Page, Form, Row, Column, Image, Copyright, OptimizeLogo, Display, Padding } from '../../../fwt/'
import Input from '../../components/Input/Input'
import Combobox from '../../components/Combobox/Combobox'
import { ofetch } from 'ofetch'
import { createSignal } from 'solid-js'

const api = import.meta.env.BACKEND
const assessors = await ofetch(api + 'get-list-assessors', { parseResponse: JSON.parse })
const assessorsIDList = assessors.result
const assessorsNameList = assessors.result2

const [sample, setSample] = createSignal('')

export default () => {
  return (
    <>
      <Column>
        <Form>
          <span>Name</span>
          {/* <Combobox placeholder="Enter Name" value="1" onChange={() => console.log(1)} /> */}
          <span>{assessorsNameList}</span>
        </Form>
      </Column>
    </>
  )
}
