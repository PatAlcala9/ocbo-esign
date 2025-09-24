import { render } from 'solid-js/web'
import { Router } from '@solidjs/router'

import routes from './src/routers/router'

const root = document.getElementById('root') as HTMLElement

render(() => <Router>{routes}</Router>, root)
