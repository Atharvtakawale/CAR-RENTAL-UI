import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import SearchForm from './SearchForm'
import Features from './Features'

const MainLand = () => {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <SearchForm />
      <Features />
    </div>
  )
}

export default MainLand
