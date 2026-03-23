import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './components/Landing/LandingPage'
import About from './components/About/About'
import YourStory from './components/YourStory'
import WhyYuvana from './components/WhyYuvana'
import IngredientSpotlight from './components/IngredientSpotlight'
import CustomerLove from './components/CustomerLove'
import OurPhilosophy from './components/OurPhilosophy'
import Navbar from './components/Landing/Navbar'
import AdminDashboard from './admindashboard/AdminDashboard'
import UserDashboard from './userdashboard/UserDashboard'
import AdminHome from './admindashboard/AdminHome'
import AdminProduct from './admindashboard/AdminProduct'
import ProductLayout from './admindashboard/ProductLayout'
import AddProduct from './admindashboard/AddProduct'
import ViewProduct from './admindashboard/ViewProduct'
import Login from './components/Login'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navbar />}>
            <Route index element={<LandingPage />} />
            <Route path="/story" element={<YourStory />} />
            <Route path="/whyyuvana" element={<WhyYuvana />} />
            <Route path="/ingredient" element={<IngredientSpotlight />} />
            <Route path="/custmer-love" element={<CustomerLove />} />
            <Route path="/our-philosophy" element={<OurPhilosophy />} />
            <Route path="/login" element={<Login />} />
          </Route>

          {/* admin dashboard routes */}

          <Route path='/admin' element={<AdminDashboard />}>
            <Route index element={<AdminHome/>} />
            <Route path='products' element={<ProductLayout/>}>
            <Route index element={<AdminProduct/>}/>
            <Route path='add-product' element={<AddProduct/>}/>
            <Route path='view-product' element={<ViewProduct/>}/>
            </Route>
          </Route>


          {/* user dashboard routes */}

          <Route path='/user' element={<UserDashboard />} />

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App