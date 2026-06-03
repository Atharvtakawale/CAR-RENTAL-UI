import React, { useState, useEffect } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CarDetails = () => {

  const navigate = useNavigate()
  const { carId } = useParams()
  const [car, setCar] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const location = useLocation();
  const isAdmin = location.state?.isAdmin;
  const searchData = location.state?.searchData;
  const carData = location.state?.car;

  const handleBookNow = () => {
    navigate('/booking', { state: { isAdmin: isAdmin, searchData: searchData, car: carData } });
  console.log('Book now clicked');
};

  useEffect(() => {

    const fetchCarDetails = async () => {

      setLoading(true)
      setError(null)

      try {

        const response = await axios.post(
          'http://localhost:8087/api/cars/reserved',
          {
            carId: carId
          }
        )

        setCar(response.data.content[0] || {})

      } catch (err) {

        setError('Failed to fetch car details. Please try again.')

        console.error('Error fetching car details:', err)

      } finally {

        setLoading(false)

      }
    }

    fetchCarDetails()

  }, [])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        navigate('/cars/reversed')
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [navigate])

  if (loading) {

    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {

    return (
      <div className="text-center py-12">

        <p className="text-red-600">{error}</p>

        <button
          onClick={() => navigate('/cars/reversed')}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Back to Cars
        </button>

      </div>
    )
  }

  if (!car) {

    return (
      <div className="text-center py-12">

        <p className="text-gray-600">
          Car not found.
        </p>

        <button
          onClick={() => navigate('/cars/reversed')}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          Back to Cars
        </button>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={() => navigate('/cars/reversed')}
    >
      <div
        className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto scrollbar-hide"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <button
            onClick={() => navigate('/cars/reversed')}
            className="flex items-center text-gray-600 hover:text-gray-900 transition text-sm font-medium"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Cars
          </button>

          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition ${isWishlisted ? 'bg-red-50' : 'bg-gray-100 hover:bg-red-50'
              }`}
          >
            <svg
              className={`w-5 h-5 transition ${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-500 hover:text-red-500'
                }`}
              fill={isWishlisted ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>

        {/* MAIN IMAGE */}
        <div className="px-5">
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
            <img
              src={
                car.imgUrl
                  ? `http://localhost:8087/uploads/${car.imgUrl}`
                  : '/placeholder-car.jpg'
              }
              alt={car.carName}
              className="w-full h-52 object-cover"
            />
          </div>
        </div>

        {/* THUMBNAILS */}
        <div className="flex gap-2 px-5 mt-3 overflow-x-auto scrollbar-hide">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="min-w-[60px] h-14 rounded-xl overflow-hidden border-2 border-gray-200 cursor-pointer hover:border-blue-500 transition"
            >
              <img
                src={
                  car.imgUrl
                    ? `http://localhost:8087/uploads/${car.imgUrl}`
                    : '/placeholder-car.jpg'
                }
                alt="car"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* DETAILS */}
        <div className="px-5 py-4">
          {/* TITLE */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 leading-tight">
                {car.carName}
              </h1>
              <p className="text-gray-500 text-sm">
                {car.brand}
              </p>
            </div>

            {/* RATING */}
            <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
              <svg
                className="w-4 h-4 text-yellow-500 fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="ml-1 text-sm font-semibold text-gray-800">
                4.8
              </span>
              <span className="ml-1 text-xs text-gray-500">
                (120)
              </span>
            </div>
          </div>

          {/* TYPE BADGE */}
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
              {car.type}
            </span>
          </div>

          {/* FEATURES GRID */}
          <div className="grid grid-cols-5 gap-2 mb-4">
            <div className="bg-gray-50 rounded-xl p-2 text-center">
              <p className="text-lg">👥</p>
              <p className="text-[10px] text-gray-600">5 Seats</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-2 text-center">
              <p className="text-lg">🚪</p>
              <p className="text-[10px] text-gray-600">4 Doors</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-2 text-center">
              <p className="text-lg">⚙️</p>
              <p className="text-[10px] text-gray-600">{car.transmission}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-2 text-center">
              <p className="text-lg">⛽</p>
              <p className="text-[10px] text-gray-600">{car.fuelType}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-2 text-center">
              <p className="text-lg">❄️</p>
              <p className="text-[10px] text-gray-600">AC</p>
            </div>
          </div>

          {/* EXTRA DETAILS */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] text-gray-500 uppercase tracking-wide">KM Driven</p>
              <h3 className="font-semibold text-gray-900 text-sm">{car.kmDriven} KM</h3>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] text-gray-500 uppercase tracking-wide">Manufacture</p>
              <h3 className="font-semibold text-gray-900 text-sm">{car.manifactureDate}</h3>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 col-span-2">
              <p className="text-[10px] text-gray-500 uppercase tracking-wide">Chassis Number</p>
              <h3 className="font-semibold text-gray-900 text-xs break-all">{car.chassiNo}</h3>
            </div>
          </div>

          {/* FEATURES TAGS */}
          <div className="mb-4">
            <h2 className="font-semibold text-gray-900 text-sm mb-2">Features</h2>
            <div className="flex flex-wrap gap-2">
              {['Bluetooth', 'USB', 'Rear Camera', 'Airbags', 'GPS', 'Music System'].map((feature, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs font-medium"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* ABOUT */}
          <div className="mb-4">
            <h2 className="font-semibold text-gray-900 text-sm mb-2">About Car</h2>
            <p className="text-xs text-gray-500 leading-relaxed">
              The {car.carName} is a premium vehicle known for comfort, safety, stylish design and smooth driving experience perfect for city and long trips.
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="border-t border-gray-100 px-5 py-4 flex items-center justify-between bg-white sticky bottom-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">₹{car.bookingPrice}</h2>
            <p className="text-xs text-gray-400">/ day</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${isWishlisted ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500'
                }`}
            >
              <svg
                className="w-5 h-5"
                fill={isWishlisted ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>

            <button
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2 rounded-xl font-semibold text-sm"
            >
              {
                isAdmin === true ? (

                  <button
                    onClick={() => {
                      handleBookNow();
                    }}
                    className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-2 rounded-xl font-semibold text-sm"
                  >
                    Book Now
                  </button>

                ) : (

                  <button
                    onClick={() => {
                      navigate('/')
                    }}
                    className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2 rounded-xl font-semibold text-sm"
                  >
                    Search Available Cars
                  </button>

                )
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarDetails