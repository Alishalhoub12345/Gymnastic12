import React from 'react'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import Wyc from './components/wyc'
import Contact from './components/Contact'
import Opinions from './components/Opinions'
import Footer from './components/Footer'
const App = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <Wyc />
      <Contact />
      <Opinions />
      <Footer />
    </div>
  )
}


export default App