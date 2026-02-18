import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Diningout from './pages/DiningOut/Diningout'
import Cart from './pages/Cart/Cart'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <>
    <div className='app'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Diningout/>} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </div>
    <Footer />
    </>
  )
}

export default App
