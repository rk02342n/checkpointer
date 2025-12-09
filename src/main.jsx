import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import GameDetailView from './components/GameDetailView'

const router = createBrowserRouter([
  {
  path: '/', element: <App/>
  },
  { path: 'game/:id', element: <GameDetailView/> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
