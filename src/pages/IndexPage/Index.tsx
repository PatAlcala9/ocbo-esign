import './Index.sass'
import { Button, Page, Padding, Display, Row, Logo, Column, Box } from '../../components'
import { onMount } from 'solid-js'
import { ofetch } from 'ofetch'

const API = import.meta.env.VITE_BACKEND
let assessorsNameList: string[]

export default () => {
  const getAssessors = async () => {
    try {
      const assessors = await ofetch(API + 'get-list-assessors', { parseResponse: JSON.parse })
      assessorsNameList = [...assessors.result]
    } catch (error) {
      console.error(error)
    }
    sessionStorage.setItem('assessors', JSON.stringify([...assessorsNameList]))
  }

  onMount(async () => {
    await getAssessors()
  })

  return (
    <>
      <Page>
        <Padding left={4.75} right={4.75} top={0} bottom={0}>
          <Display desktop tablet>
            <Row content="split">
              <Row content="left" gap={2}>
                <Logo size={200} />
                <h1>OCBO e-Sign</h1>
              </Row>

              <Row content="left" gap={1}>
                <Button label="Login" edges="curved" design="bo-link" to="/login" />
                <Button label="Register" edges="curved" design="bo-primary" to="/register" />
              </Row>
            </Row>
          </Display>

          <Display mobile>
            <Column content="center">
              <Logo size={120} />
              <h1>OCBO e-Sign</h1>

              <Button label="Register" edges="curved" to="/main" />
            </Column>
          </Display>

          <Row content="spaced">
            <Box thickness={1} curved>
              <h2>Assessor</h2>
            </Box>
            <Box thickness={1} curved>
              <h2>Approver</h2>
            </Box>
          </Row>
        </Padding>
      </Page>
    </>
  )
}
