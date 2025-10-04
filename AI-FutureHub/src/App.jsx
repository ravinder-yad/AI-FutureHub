import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home' // ✅ Import Home
import AuthTabs from './components/AuthTabs'
import Footer from './components/Footer'  // ✅ Import Footer

const App = () => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      background: '#0a0a0a'
    }}>
      <Navbar/>
      
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} /> {/* ✅ Use Home Component */}
          <Route path="/login" element={<AuthTabs />} />
          <Route path="/signup" element={<AuthTabs />} />
        </Routes>
      </main>

      <Footer />  {/* ✅ Footer Add Karo */}
    </div>
  )
}

export default App