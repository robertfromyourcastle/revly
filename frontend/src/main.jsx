import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ReactDOM from 'react-dom/client'
import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'

import Layout from './pages/Layout.jsx'
import Revle from './pages/Revle.jsx'
import FiveRoundRevle from './pages/FiveRoundRevle.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />} >
      <Route index element={<Revle />} />
      <Route path='/revle' element={<Revle />} />
      <Route path='/five-rounds' element={<FiveRoundRevle howManyRounds={5} />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
