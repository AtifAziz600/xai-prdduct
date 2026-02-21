import React from 'react'
import Hero from './sections/Hero'
import InsightFlow from './sections/InsightFlow'
import Dashboard from './sections/Dashboard'
import SignatureInteraction from './sections/SignatureInteraction'
import NavBar from './component/NavBar'
import Footer from './sections/Footer'

const App = () => {
  return (
    <>
    <NavBar/>
    <Hero/> 
    <InsightFlow />
    <Dashboard />
    <SignatureInteraction />
    <Footer />
    </>
  )
}

export default App
