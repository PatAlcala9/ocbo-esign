import './Background.sass'
import { Show } from 'solid-js'

interface Props {
  image?: boolean | string
  color?: string
}

export default (props: Props) => {
  const getSources = () => {
    if (typeof props.image === 'string') {
      const webp = `/src/assets/images/optimized/${props.image}.webp`
      const avif = `/src/assets/images/optimized/${props.image}.avif`
      return { webp, avif }
    }
    return {
      webp: '/src/assets/images/optimized/background.webp',
      avif: '/src/assets/images/optimized/background.avif',
    }
  }

  const { webp, avif } = getSources()

  return (
    <>
      <Show when={props.image !== false}>
        <picture >
          <source srcset={avif} type="image/avif" />
          <source srcset={webp} type="image/webp" />
          <img class="fullscreen" width="1920" height="auto" decoding="async" loading="lazy" alt="An image background" />
        </picture>
      </Show>

      <Show when={props.image === false && !props.color}>
        <picture class="body">
          <source srcset="/src/assets/images/optimized/background.webp" type="image/webp" />
          <img class="fullscreen" width="1920" height="auto" decoding="async" loading="lazy" alt="An image background" />
        </picture>
      </Show>

      <Show when={!props.image && props.color}>
        <div style={{ background: props.color }} class="fullscreen" />
      </Show>
    </>
  )
}
