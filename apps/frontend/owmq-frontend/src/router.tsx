import { createBrowserRouter } from 'react-router'
import Layout from './components/layout'
import LandingPage from './pages/landing'
import Home from './pages/home'
import Leaderboards from './pages/leaderboards'
import Discover from './pages/discover'
import Userpage from './pages/userpage'
import NotFound from './pages/notfound'
import ForceAuth from './components/forceauth'
import CreateRoom from './pages/createroom'
import Lobby from './pages/lobby'

export const router = createBrowserRouter([
  {
    path: "/", element: <Layout />,
    children: [
      {index: true, element: <LandingPage />},
      {path: "notfound", element: <NotFound />},
      {path: "users/:username", element: <Userpage />},
      {
        element: <ForceAuth />,
        children: [
          {path: "home", element: <Home />},
          {path: "leaderboards", element: <Leaderboards />},
          {path: "discover", element: <Discover />},
          {path: "create", element: <CreateRoom />},
          {path: "lobby/:id", element: <Lobby />},
        ]
      },
    ]
  }
])
