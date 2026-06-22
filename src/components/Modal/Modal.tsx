import './Modal.sass'
import type { JSXElement } from 'solid-js'
import { Show } from 'solid-js/web'

interface Props {
  children: JSXElement
  background?: string
  color?: string
  border?: string
  opacity?: number
  trigger: boolean
  width?: string
}

export default (props: Props) => {
  return (
    <>
      <Show when={props.trigger}>
        <div class="modal">
          <Show when={props.border}>
            <div  class="modal__content" style={`background-color: ${props.background}; color: ${props.color}; border: 2px solid ${props.border}; opacity: ${props.opacity || 1}; min-width: ${props.width || 'auto'}`}>
              {props.children}
            </div>
          </Show>

          <Show when={!props.border}>
            <div class="modal__content" style={`background-color: ${props.background}; color: ${props.color}; opacity: ${props.opacity || 1}; box-shadow: 5px 4px 6px rgba(0, 0, 0, 0.5); min-width: ${props.width || 'auto'}`}>
              {props.children}
            </div>
          </Show>
        </div>
      </Show>
    </>
  )
}
