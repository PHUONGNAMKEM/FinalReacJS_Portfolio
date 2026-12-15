import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'styles/global.scss';
import Layout from '@/layout';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import HomePage from 'pages/home';
import ProjectPage from 'pages/project';
import NotFoundPage from 'pages/not.found';
import { AppContextProvider } from 'components/context/app.context';
import '@/i18n';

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
