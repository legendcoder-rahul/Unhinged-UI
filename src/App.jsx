import React, { useState } from 'react'
import SadMealsLanding from './pages/SadMealsLanding'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Delivery from './pages/Delivery'
import Login from './pages/Login'
import './styles/shared.css'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  return (
    <div>
      {currentPage === 'landing' && <SadMealsLanding setCurrentPage={setCurrentPage} />}
      {currentPage === 'login' && <Login setCurrentPage={setCurrentPage} />}
      {currentPage === 'home' && <Home setCurrentPage={setCurrentPage} />}
      {currentPage === 'menu' && <Menu setCurrentPage={setCurrentPage} />}
      {currentPage === 'delivery' && <Delivery setCurrentPage={setCurrentPage} />}
    </div>
  )
}

export default App
