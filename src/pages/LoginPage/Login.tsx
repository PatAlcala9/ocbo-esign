import './Login.sass'
import { Logo, Link, Page, Row, Padding, Form, Box } from '../../components'
import { IoChevronBack } from 'solid-icons/io'

export default () => {
  return (
    <>
      <Page alignment="column">
        <Padding left={4.75} right={4.75} top={0} bottom={0}>
          <Row content="split">
            <Link to="/">
              <Row content="left" gap={2}>
                <Logo size={200} />
                <h1>OCBO e-Sign</h1>
              </Row>
            </Link>

            <Link to="/">
              <Row content="right">
                <IoChevronBack size={45} />
                <span class="back-button-text">Back</span>
              </Row>
            </Link>
          </Row>

          <Padding top={2} left={0} right={0} bottom={0}>
            <Row>
              <Box curved thickness={2} padding={2} color="#2f465cd7">
                <Row>
                  <span class="box-title">Login</span>
                </Row>
                <Form>
                  <h4>Role</h4>
                </Form>
              </Box>
            </Row>
          </Padding>
        </Padding>
      </Page>
    </>
  )
}
