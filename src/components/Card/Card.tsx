import './Card.sass'
import { Column, Image, Link } from '../index'

interface Props {
  avif: string
  webp: string
  name: string
  description: string
  site: string
}

export default (props: Props) => {
  return (
    <Link to={props.site}>
      <section class="card">
        <Column>
          <Image avif={props.avif} webp={props.webp} size={140} />
          <span class="card__name">{props.name}</span>
          <span class="card__description">{props.description}</span>
        </Column>
      </section>
    </Link>
  )
}
