import './Layout.sass'
import type { JSXElement } from 'solid-js'

interface Props {
  children: JSXElement
}

export default (props: Props) => {
  return (
    <>
      <div class="layout">{props.children}</div>
    </>
  )
}
