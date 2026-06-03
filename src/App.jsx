import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLand from './components/landing-page/MainLand'
import CarList from './components/landing-page/CarList'
import Navbar from "./components/landing-page/Navbar";
import CarDetails from './components/landing-page/CarDetails';
import BookingPage from './components/landing-page/BookingPage';
import CustomerInformation from './components/landing-page/CustomerInformation';
import CustomerInformationPopup from './components/landing-page/CustomerInformationPopup';
import PaymentModule from './components/landing-page/PaymentModule';
import ReviewPage from './components/landing-page/ReviewPage';
import About from './components/landing-page/About';
import Contact from './components/landing-page/Contact';

const App = () => {
  return (
    <>

      {/* Navbar Always Visible */}
      <Navbar />

      <Routes>

        <Route path="/" element={<MainLand />} />

        <Route path="/cars/reversed" element={<CarList />} />

        <Route path="/booking" element={<BookingPage />} />

        <Route path="/cars/reversed/:carId" element={<CarDetails />} />
        
        {/* <Route path="/signup" element={<Signup />} /> */}

        <Route path="/customer-information" element={<CustomerInformation />} />

        <Route path='/payment' element={<PaymentModule />} />

        <Route path='/review' element={<ReviewPage />} />
        
        <Route path='/about' element={<About />} />

        <Route path='/contact' element={<Contact />} />

      </Routes>

    </>
  )
}

export default App