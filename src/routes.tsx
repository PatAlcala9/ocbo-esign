// import type { RouteDefinition } from '@solidjs/router'
// import Index from './pages/IndexPage/Index'
// // @ts-ignore
// import { lazy } from 'solid-js'

// export const routes: RouteDefinition[] = [
//   {
//     path: '/',
//     component: Index,
//   },
//   {
//     path: '/esign',
//     component: lazy(() => import('./pages/ESign/IndexPage/Index')),
//   },
//   {
//     path: '/esign/main',
//     component: lazy(() => import('./pages/ESign/MainPage/Main')),
//   },
//   {
//     path: '/esign/register',
//     component: lazy(() => import('./pages/ESign/RegisterPage/Register.tsx')),
//   },
//   {
//     path: '/esign/login',
//     component: lazy(() => import('./pages/ESign/LoginPage/Login.tsx')),
//   },
//   {
//     path: '/esign/assessor',
//     component: lazy(() => import('./pages/ESign/AssessorPage/Assessor.tsx')),
//   },
//   {
//     path: '/esign/profile',
//     component: lazy(() => import('./pages/ESign/ProfilePage/Profile.tsx')),
//   },
//   {
//     path: '/bldgpermitreleaser',
//     component: lazy(() => import('./pages/IIPSBldgPermitPage/IndexPage/Index.tsx')),
//   },
//   {
//     path: '**',
//     component: lazy(() => import('./errors/404')),
//   },
// ]

import type { RouteDefinition } from '@solidjs/router'
import Index from './pages/ESign/IndexPage/Index'
// @ts-ignore
import { lazy } from 'solid-js'

export const routes: RouteDefinition[] = [
  {
    path: '/',
    component: Index,
  },
  {
    path: '/main',
    component: lazy(() => import('./pages/ESign/MainPage/Main')),
  },
  {
    path: '/register',
    component: lazy(() => import('./pages/ESign/RegisterPage/Register.tsx')),
  },
  {
    path: '/login',
    component: lazy(() => import('./pages/ESign/LoginPage/Login.tsx')),
  },
  {
    path: '/assessor',
    component: lazy(() => import('./pages/ESign/AssessorPage/Assessor.tsx')),
  },
  {
    path: '/profile',
    component: lazy(() => import('./pages/ESign/ProfilePage/Profile.tsx')),
  },
  // {
  //   path: '/bldgpermitreleaser',
  //   component: lazy(() => import('./pages/IIPSBldgPermitPage/IndexPage/Index.tsx')),
  // },
  {
    path: '**',
    component: lazy(() => import('./errors/404')),
  },
]
