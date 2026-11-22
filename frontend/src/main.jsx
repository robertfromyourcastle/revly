import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'

import Layout from './pages/Layout.jsx'
import Revle from './pages/Revle.jsx'
import FiveRoundRevle from './pages/FiveRoundRevle.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />} >
      <Route index element={<Revle gamemode="revle" />} />
      <Route path='/revle' element={<Revle gamemode="revle" />} />
      <Route path='/five-rounds' element={<FiveRoundRevle gamemode="five-rounds" howManyRounds={5} />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
