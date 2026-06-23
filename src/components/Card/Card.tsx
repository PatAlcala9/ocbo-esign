import './Card.sass'
import { Column, Box, Row, Image } from '../index'
import esignboxA from '../../assets/images/optimized/esign-boxonly.avif'
import esignboxW from '../../assets/images/optimized/esign-boxonly.webp'
import esignboxcheckedA from '../../assets/images/optimized/esign-boxchecked.avif'
import esignboxcheckedW from '../../assets/images/optimized/esign-boxchecked.webp'
import { createSignal } from 'solid-js'
import { Show } from 'solid-js/web'

interface Props {
  division: string
  applicationNo: string
  name: string
  // onSelect?: (applicationNo: string, checked: boolean) => void
  onClick?: () => void
  onHover?: () => void
}

export default (props: Props) => {
  const [checked, setChecked] = createSignal(false)

  // const handleToggle = (isChecked: boolean) => {
  //   setChecked(isChecked)
  //   // if (props.onSelect) {
  //   //   props.onSelect(props.applicationNo, isChecked)
  //   // }
  //   if (checked() === true) {
  //     console.log('AA')
  //   }
  // }

  const handleMouseEnter = () => {
    setChecked(true)
    if (props.onHover) {
      props.onHover()
    }
  }

  const handleMouseLeave = () => {
    setChecked(false)
  }

  return (
    <section class="card" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} onClick={props.onClick}>
      <Show when={checked()}>
        <Box color="rgba(210, 215, 222, 0.4)" thickness={2} curved padding="1rem 4rem 1rem 1rem" background="rgba(22, 22, 26, 0.7)">
          <Column gap={1} content="top" alignment="left">
            <Row gap={0.5} content="left">
              <Image avif={esignboxcheckedA} webp={esignboxcheckedW} size={40}></Image>
              <span class="card-division">{props.division} Application</span>
            </Row>

            <span class="card-application">{props.applicationNo}</span>
            <span class="card-name">{props.name}</span>
          </Column>
        </Box>
      </Show>

      <Show when={!checked()}>
        <Box color="rgba(210, 215, 222, 0.2)" thickness={1} curved padding="1rem 4rem 1rem 1rem" background="rgba(25, 25, 27,0.2)">
          <Column gap={1} content="top" alignment="left">
            <Row gap={0.5} content="left">
              <Image avif={esignboxA} webp={esignboxW} size={40}></Image>
              <span class="card-division">{props.division} Application</span>
            </Row>

            <span class="card-application">{props.applicationNo}</span>
            <span class="card-name">{props.name}</span>
          </Column>
        </Box>
      </Show>
    </section>
  )
}
