import { createBrowserRouter } from 'react-router'
import Layout from './components/layout'
import LandingPage from './pages/landing'
import Home from './pages/home'
import Userpage from './pages/userpage'
import NotFound from './pages/notfound'

export const router = createBrowserRouter([
  {
    path: "/", element: <Layout />,
    children: [
      {index: true, element: <LandingPage />},
      {path: "home", element: <Home />},
      {path: "users/:username", element: <Userpage />},
      {path: "notfound", element: <NotFound />},
    ]
  }
])
