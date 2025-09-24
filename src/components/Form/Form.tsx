// import './Form.sass'
import type { JSXElement } from 'solid-js'

interface Props {
  children: JSXElement
  class?: string
}

export default (props: Props) => {
  return (
    <>
      <form method="post" enctype="application/x-www-form-urlencoded" class={props.class}>
        {props.children}
      </form>
    </>
  )
}
