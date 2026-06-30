import { onMount, createSignal } from 'solid-js'
import { Show } from 'solid-js/web'
import pageLogoAvif from '../../assets/images/optimized/esign.avif'
import pageLogoWebp from '../../assets/images/optimized/esign.webp'
import ocboAvif from '../../assets/images/optimized/ocbologo.avif'
import ocboWebp from '../../assets/images/optimized/ocbologo.webp'
import patAvif from '../../assets/images/optimized/pat-alcala.avif'
import patWebp from '../../assets/images/optimized/pat-alcala.webp'
import { Box, Button, Column, Copyright, Display, Footer, Image, Logo, Padding, Page, Row } from '../../components'
import { checkConnection, getApi } from '../../utils/functions'
import { RiBusinessGlobalOffLine } from 'solid-icons/ri'
import './Index.sass'

let assessorsNameList: string[]
let registeredNameList: string[]
let headName: string
let headId: string

const [connected, setConnected] = createSignal(true)

export default () => {
  const getAssessors = async () => {
    const assessors = await getApi('e60dbde84b2a5307d399')
    assessorsNameList = [...assessors]
    sessionStorage.setItem('assessors', JSON.stringify([...assessorsNameList]))
  }

  const getRegistered = async () => {
    const registered = await getApi('289da0205ab91ea94824')
    registeredNameList = [...registered]

    sessionStorage.setItem('registered', JSON.stringify([...registeredNameList]))
  }

  const getHead = async () => {
    const response = await getApi('5a211530266757b41510')
    headName = response
    sessionStorage.setItem('head', headName)
  }

  const getHeadId = async () => {
    const response = await getApi('81af1f8ce65c9194a0f0')
    headId = response
    sessionStorage.setItem('headid', headId)
  }

  const clearCache = async () => {
    const cacheNames = await caches.keys()
    for (let i = 0; i < cacheNames.length; i++) {
      await caches.delete(cacheNames[i])
    }
  }

  const init = async () => {
    setConnected(await checkConnection())
  }

  onMount(async () => {
    await init()
    await clearCache()
    await getAssessors()
    await getRegistered()
    await getHead()
    await getHeadId()
  })

  return (
    <>
      <Page>
        <Display desktop>
          <Padding left={4.75} right={4.75} top={0} bottom={0}>
            <Row content="split">
              <Row content="left" gap={2}>
                <Logo size={200} />
                <h1>OCBO e-Sign</h1>
              </Row>

              <Show when={connected()}>
                <Box curved thickness={0} padding="0.75rem 1.25rem" background="#0f131d56">
                  <Row content="left" gap={1}>
                    <Button label="Login" edges="curved" design="bo-link" to="/login" />
                    <Button label="Register" edges="curved" design="bo-primary" to="/register" />
                  </Row>
                </Box>
              </Show>
              <Show when={!connected()}>
                <Box curved thickness={0} padding="0.75rem 1.25rem" background="#b21f2d56">
                  <Column alignment='center'>
                    <Row content="left" gap={1}>
                      <RiBusinessGlobalOffLine size={24} color="#e5585dba" />
                      <span style="color: #e5585dba; font-weight: 500;">OFFLINE</span>
                      <Button label="Login" edges="curved" design="bo-dark" />
                      <Button label="Register" edges="curved" design="bo-danger" />
                    </Row>
                    <Row content='left'><a class='offline-message'>Please check your server connection and reload the page</a></Row>
                  </Column>
                </Box>
              </Show>
            </Row>

            <Row content="split">
              <Box curved thickness={0} padding="2.75rem 2rem" background="#0f131d56">
                <section class="title">
                  <h1 class="title__main">Secure e-Signature</h1>
                  <span class="title__sub">for Office of the City Building Official</span>
                  <p class="title__paragraph">A paperless and effortless solution on signing permits</p>
                </section>
              </Box>

              <Display desktop>
                <Column padding="3rem 0 0 0">
                  <Image avif={pageLogoAvif} webp={pageLogoWebp} size={410} alt="e-Sign Logo"></Image>
                </Column>
              </Display>
            </Row>
          </Padding>

          <Footer>
            <Row content="split">
              <Row gap={0.5}>
                <Image avif={ocboAvif} webp={ocboWebp} size={20} alt="OCBO Logo"></Image>
                <Row gap={0.25}>
                  <Copyright year="2025-2026" name="Office of the City Building Official" />
                  <span>Davao City, Philippines</span>
                </Row>
              </Row>

              <Row gap={0.25}>
                <span>Developed by:</span>
                <Image avif={patAvif} webp={patWebp} size={70} alt="Pat Alcala Logo"></Image>
                <span>Pat Alcala</span>
              </Row>
            </Row>
          </Footer>
        </Display>

        <Display tablet>
          <Padding left={4.75} right={4.75} top={0} bottom={0}>
            <Row content="split">
              <Row content="left" gap={2}>
                <Logo size={150} />
                <h1>OCBO e-Sign</h1>
              </Row>

              <Show when={connected()}>
                <Box curved thickness={0} padding="0.75rem 1.25rem" background="#0f131d56">
                  <Row content="left" gap={1}>
                    <Button label="Login" edges="curved" design="bo-link" to="/login" />
                    <Button label="Register" edges="curved" design="bo-primary" to="/register" />
                  </Row>
                </Box>
              </Show>
              <Show when={!connected()}>
                <Box curved thickness={0} padding="0.75rem 1.25rem" background="#b21f2d56">
                  <Column alignment='center'>
                    <Row content="left" gap={1}>
                      <RiBusinessGlobalOffLine size={24} color="#e5585dba" />
                      <span style="color: #e5585dba; font-weight: 500;">OFFLINE</span>
                      <Button label="Login" edges="curved" design="bo-dark" />
                      <Button label="Register" edges="curved" design="bo-danger" />
                    </Row>
                    <Row content='left'><a class='offline-message'>Please check your server connection and reload the page</a></Row>
                  </Column>
                </Box>
              </Show>
            </Row>

            <Row content="split">
              <Padding top={2.75} bottom={0} left={0} right={0}>
                <Box curved thickness={0} padding="2.75rem 2rem" background="#0f131d56">
                  <section class="title">
                    <h1 class="title__main">Secure e-Signature</h1>
                    <span class="title__sub">for Office of the City Building Official</span>
                    <p class="title__paragraph">A paperless and effortless solution on signing permits</p>
                  </section>
                </Box>
              </Padding>

              <Column padding="3rem 0 0 0">
                <Image avif={pageLogoAvif} webp={pageLogoWebp} size={110} alt="e-Sign Logo"></Image>
              </Column>
            </Row>
          </Padding>

          <Footer>
            <Row content="split">
              <Row gap={0.5}>
                <Image avif={ocboAvif} webp={ocboWebp} size={20} alt="OCBO Logo"></Image>
                <Row gap={0.25}>
                  <Copyright year="2025-2026" name="Office of the City Building Official" />
                  <span>Davao City, Philippines</span>
                </Row>
              </Row>

              <Row gap={0.25}>
                <span>Developed by:</span>
                <Image avif={patAvif} webp={patWebp} size={70} alt="Pat Alcala Logo"></Image>
                <span>Pat Alcala</span>
              </Row>
            </Row>
          </Footer>
        </Display>

        <Display mobile>
          <Column>
            <Logo size={120} />
            <h1>OCBO e-Sign</h1>
            <span>Please use OCBO e-Sign Mobile Version</span>
          </Column>
        </Display>
      </Page>
    </>
  )
}
