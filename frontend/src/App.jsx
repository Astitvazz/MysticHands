import React from 'react'

import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import LandingPage from './pages/ui/LandingPage';
import ProductPage from './pages/ui/ProductPage';
import { Routes, Route } from "react-router-dom";
import AnnouncementBar from './components/AnnouncementBar';
import Footer from './components/Footer';
import Header from './components/Header';

function App() {
  return (
    <div>
      <AnnouncementBar/>
      <Header/>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/product/:id" element={<ProductPage/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
