import React, { useState, useEffect } from 'react'
import SadMealsLanding from './pages/SadMealsLanding'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Delivery from './pages/Delivery'
import Login from './pages/Login'
import FakeNavBar from './components/FakeNavBar'
import PageLoader from './components/PageLoader'
import './styles/shared.css'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [isLoading, setIsLoading] = useState(false)
  const [prevPage, setPrevPage] = useState('landing')

  const handlePageChange = (newPage) => {
    if (newPage !== currentPage) {
      setPrevPage(currentPage)
      setIsLoading(true)
      setTimeout(() => {
        setCurrentPage(newPage)
        setIsLoading(false)
      }, 1200)
    }
  }

  return (
    <div>
      <FakeNavBar />
      <PageLoader isLoading={isLoading} page={currentPage} />
      {currentPage === 'landing' && <SadMealsLanding setCurrentPage={handlePageChange} />}
      {currentPage === 'login' && <Login setCurrentPage={handlePageChange} />}
      {currentPage === 'home' && <Home setCurrentPage={handlePageChange} />}
      {currentPage === 'menu' && <Menu setCurrentPage={handlePageChange} />}
      {currentPage === 'delivery' && <Delivery setCurrentPage={handlePageChange} />}
    </div>
  )
}

export default App
