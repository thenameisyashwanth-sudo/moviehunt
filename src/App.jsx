import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AllRoutes } from './Components/AllRoutes'
import {Header} from './Components/Header'
import {Footer} from './Components/Footer'

function App() {

  return (
    <>
     <Header></Header>
     <AllRoutes></AllRoutes>
     <Footer></Footer>
    </>
  )
}

export default App
