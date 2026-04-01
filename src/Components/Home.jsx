import React from 'react'
import Navbar from './Fnav/Navbar'
import HeroSection from './Fhoro/HeroSection'
import ServiceCard from './ServiceCard'
import TeamCard from '../FteamCard/TeamCard'
import Contact from './Contact'
import Footer from './Footer'

export default function Home() {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <ServiceCard/>
      <TeamCard/>
      <Contact/>
      <Footer/>
    </div>
  )
}
