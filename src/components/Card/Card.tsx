import './Card.sass'
import { Column, Box, Row, Image } from '../index'
import esignboxA from '../../assets/images/optimized/esign-boxonly.avif'
import esignboxW from '../../assets/images/optimized/esign-boxonly.webp'

interface Props {
  division: string
  applicationNo: string
  name: string
}

export default (props: Props) => {
  return (
    <section class="card">
      <Box color="rgba(255,255,255,0.2)" thickness={1} curved padding="1rem" background="rgba(255,247,197,0.2)">
        <Column gap={1} content="top" alignment="left" width="16rem">
          <Row gap={0.5} content="left">
            <Image avif={esignboxA} webp={esignboxW} size={40}></Image>
            <span class="card-division">{props.division} Application</span>
          </Row>

          <span class="card-application">{props.applicationNo}</span>
          <span class="card-name">{props.name}</span>
        </Column>
      </Box>
    </section>
  )
}
