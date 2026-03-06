import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import FlashSale from './components/FlashSale'
import Testimonials from './components/Testimonals'
import StorySection from './components/Story'
import ServiceFeatures from './components/ServiceFeatures'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Products />
        <FlashSale />
        <ServiceFeatures />

        {/* <Newsletter /> */}
        <Testimonials />
        <StorySection />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App