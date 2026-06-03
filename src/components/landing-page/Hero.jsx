import React, { useState } from 'react'
import rollsImage from "../../assets/roll.png";
import CarList from './CarList';


const Hero = () => {
  const [showCars, setShowCars] = useState(false);

  const handleExploreCars = () => {
    setShowCars(true);
  }

  return (
    <>
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Find Your Perfect Car Rental
              </h1>
              <p className="text-xl text-blue-100">
                Choose from our wide selection of vehicles at the best prices.
                Book your ride today and hit the road with confidence.
              </p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                onClick={() => {
                  handleExploreCars();
                }}>
                Explore Cars
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-full h-64 md:h-80 bg-blue-500/20 rounded-2xl flex items-center justify-center overflow-hidden">

                  <img
                    src={rollsImage}
                    alt="Rolls Royce"
                    className="w-full h-full object-contain"
                  />

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showCars && <CarList />}
    </>
  )
}

export default Hero
