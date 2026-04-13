import { Column, Display, Image, Padding, Page, Row, Card, Background } from '../../components'
import portalA from '../../assets/images/optimized/ocbo-portal.avif'
import portalW from '../../assets/images/optimized/ocbo-portal.webp'
import esignA from '../../assets/images/optimized/logo.avif'
import esignW from '../../assets/images/optimized/logo.webp'
import bldgReleaserA from '../../assets/images/optimized/iips-bldg-permit-releaser.avif'
import bldgReleaserW from '../../assets/images/optimized/iips-bldg-permit-releaser.webp'
import './Index.sass'

export default () => {
  return (
    <>
      <Page>
        <Display desktop tablet>
          <div class="portal-texts-group">
            <Row gap={0.5} content="center">
              <Image avif={portalA} webp={portalW} size={90} />
              <span class="logo-text">OCBO Apps Portal</span>
            </Row>

            <Row content="center">
              <Column>
                <h1 class="portal-title">A Portal to OCBO Applications</h1>
              </Column>
            </Row>
          </div>

          <Row gap={2.5}>
            <Card avif={esignA} webp={esignW} name="OCBO e-Sign" description="A secure way of signing permits" site="/esign" />
            <Card avif={bldgReleaserA} webp={bldgReleaserW} name="IIPS Building Permit Releaser" description="Web App version of Bldg Permit Releaser" site="/bldgpermitreleaser" />
          </Row>
        </Display>

        <Display mobile>
          <Column gap={0.5} content="center">
            <Image avif={portalA} webp={portalW} size={120} />
            <span class="logo-text">OCBO Apps Portal</span>
          </Column>

          <Padding top={4} bottom={2} left={0} right={0}>
            <Column gap={1.5}>
              <Card avif={esignA} webp={esignW} name="OCBO e-Sign" description="A secure way of signing permits" site="/esign" />
            </Column>
          </Padding>
        </Display>
      </Page>
    </>
  )
}
