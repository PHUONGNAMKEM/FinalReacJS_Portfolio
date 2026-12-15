import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'styles/global.scss';
import Layout from '@/layout';
import {
  createBrowserRouter,
  RouteObject,
  RouterProvider,
} from "react-router-dom";
import HomePage from 'pages/home';
import ProjectPage from 'pages/project';
import NotFoundPage from 'pages/not.found';
import { AppContextProvider } from 'components/context/app.context';
import { HAS_API } from '@/api/client';
import '@/i18n';

// Pages that need PortfolioAPI. The editor and the admin page are only downloaded when they are opened
const apiRoutes: RouteObject[] = !HAS_API ? [] : [
  { path: "/blog", lazy: async () => ({ Component: (await import('pages/blog')).default }) },
  { path: "/blog/:slug", lazy: async () => ({ Component: (await import('pages/blog.post')).default }) },
  { path: "/section/:slug", lazy: async () => ({ Component: (await import('pages/section')).default }) },
  { path: "/admin/*", lazy: async () => ({ Component: (await import('pages/admin/routes')).default }) },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "/project",
        element: <ProjectPage />,
      },
      {
        path: "/project/:slug",
        lazy: async () => ({ Component: (await import('pages/project.detail')).default }),
      },
      {
        path: "/about",
        lazy: async () => ({ Component: (await import('pages/about')).default }),
      },
      ...apiRoutes,
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ]
  }

]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppContextProvider>
      <RouterProvider router={router} />
    </AppContextProvider>
  </StrictMode>,
)
