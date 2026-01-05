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

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navbar/>}>
            <Route index element={<LandingPage />} />
            <Route path="/story" element={<YourStory />} />
            <Route path="/whyyuvana" element={<WhyYuvana />} />
            <Route path="/ingredient" element={<IngredientSpotlight />} />
            <Route path="/custmer-love" element={<CustomerLove />} />
            <Route path="/our-philosophy" element={<OurPhilosophy />} />
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App