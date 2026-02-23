import React from 'react'
import Banner from '../components/home/Banner'
import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import Testimonials from '../components/home/Testimonials'
import NewsLetter from '../components/home/NewsLetter'
import Footer from '../components/home/Footer'
import Conatctus from '../components/home/Conatctus'

const Home = () => {
  return (
    <div>
      <Banner />
      <Hero />
      <Features />
      <Testimonials />
      <Conatctus/>
      <Footer />
    </div>
  )
}

export default Home