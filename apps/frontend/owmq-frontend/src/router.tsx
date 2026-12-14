import { createBrowserRouter } from 'react-router'
import Layout from './components/layout'
import LandingPage from './pages/landing'
import Home from './pages/home'


export const router = createBrowserRouter([
  {
    path: "/", element: <Layout />,
    children: [
      {index: true, element: <LandingPage />},
      {path: "home", element: <Home />}
    ]
  }
])
