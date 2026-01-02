import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from '../Homepage'
import Header from '../Layout/Header'
import Footer from '../Layout/Footer'
import CategoryProd from '../Products/CategoryProd'
import SingleProduct from '../Products/SingleProduct'
import Login from '../User/Login'
import Registration from '../User/Registration'
import Dashboard from '../User/Dashboard'
import Cart from '../User/Cart'

const Routing = () => {
  return (
    <>
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<Homepage></Homepage>}></Route>
          <Route path='/products/:item' element={<CategoryProd></CategoryProd>}/>  
           <Route path='/products/:item/:id' element={<SingleProduct></SingleProduct>}></Route>
            <Route path='/login' element={<Login></Login>}></Route>
            <Route path='/registration' element={<Registration></Registration>}></Route>
            <Route path='/cart' element={<Cart></Cart>}></Route>
             <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
        </Routes>
        <Footer></Footer>
      </Router>
    </>
  )
}

export default Routing