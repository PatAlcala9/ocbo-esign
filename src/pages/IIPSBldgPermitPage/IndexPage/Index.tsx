import { Background, Page, Row } from '../../../components'
import './Index.sass'

export default () => {
  return (
    <>
      <Background image="new-background" color="rgba(15, 23, 42, 0.9)" />
      <Page>
        <Row gap={0.5} content="center">
          <span class="logo-text">IIPS Building Permit Releaser</span>
        </Row>
      </Page>
    </>
  )
}
