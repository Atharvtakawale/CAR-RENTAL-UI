import React, { useState, useEffect } from 'react'
import axios from 'axios'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../../context/AdminContext';

const CarList = () => {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([])
  const navigate = useNavigate()
  const [sortOption, setSortOption] = useState('Popular')
  const { isAdmin } = useAdmin();
  const { searchData } = useAdmin();

  const fetchCars = async () => {
    setLoading(true)
    setError(null)
    navigate('/cars/reversed')
    try {
      let sortBy = 'carId'
      let direction = 'desc'

      if (sortOption === 'Price: Low to High') {
        sortBy = 'bookingPrice'
        direction = 'asc'
      }

      if (sortOption === 'Price: High to Low') {
        sortBy = 'bookingPrice'
        direction = 'desc'
      }

      if (sortOption === 'Newest') {
        sortBy = 'manifactureDate'
        direction = 'desc'
      }

      let url = '';
      let requestPayload = {};

      console.log("isAdmin:", isAdmin);
      if (isAdmin == true) {
        url = 'http://localhost:8087/api/booking/fetch/search';

        requestPayload = {
          pickupDate: searchData.pickupDate,
          dropoffDate: searchData.dropoffDate,
          pickupLocation: searchData.pickupLocation,
          dropLocation: searchData.dropoffLocation,
          paginationRequestDto: {
            page: 0,
            size: 6,
            sortBy: sortBy,
            direction: direction
          }
        };
      } else {
        url = 'http://localhost:8087/api/cars/reserved';

        requestPayload = {
          paginationRequestDto: {
            page: 0,
            size: 6,
            sortBy: sortBy,
            direction: direction
          }
        };
      }

      const response = await axios.post(url, requestPayload);
      setCars(response.data.content || [])
    } catch (err) { 
      setError('Failed to fetch cars. Please try again.')
      console.error('Error fetching cars:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCars()
  }, [sortOption])

  const handleTypeToggle = (type) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  const handlePriceRangeToggle = (range) => {
    setSelectedPriceRanges(prev =>
      prev.includes(range)
        ? prev.filter(r => r !== range)
        : [...prev, range]
    )
  }

  const clearFilters = () => {
    setSelectedTypes([])
    setSelectedPriceRanges([])
  }

  const getFilteredCars = () => {
    let filtered = [...cars]

    if (selectedTypes.length > 0) {
      filtered = filtered.filter(car => selectedTypes.includes(car.type))
    }

    if (selectedPriceRanges.length > 0) {
      filtered = filtered.filter(car => {
        const price = car.bookingPrice
        return selectedPriceRanges.some(range => {
          if (range === 'Under 2500') return price < 2500
          if (range === '2500 - 3500') return price >= 2500 && price <= 3500
          if (range === '3500 - 4500') return price >= 3500 && price <= 4500
          if (range === '4500+') return price >= 4500
          return true
        })
      })
    }

    return filtered
  }

  const filteredCars = getFilteredCars()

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
          onClick={fetchCars}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    )
  }

  if (cars.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No cars available at the moment.</p>
      </div>
    )
  }

  if (filteredCars.length === 0 && (selectedTypes.length > 0 || selectedPriceRanges.length > 0)) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">No cars match your filters.</p>
        <button
          onClick={clearFilters}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Clear Filters
        </button>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <h3 className="font-bold text-gray-900 mb-4">Filter by Type</h3>
              <div className="space-y-3">
                {['SUV', 'SEDAN', 'HATCHBACK', 'MUV', , 'LUXURY', 'ELECTRIC', 'SPORTS'].map((type) => (
                  <label key={type} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => handleTypeToggle(type)}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-700">{type}</span>
                  </label>
                ))}
              </div>

              <h3 className="font-bold text-gray-900 mb-4 mt-6">Price Range</h3>
              <div className="space-y-3">
                {['Under 2500', '2500 - 3500', '3500 - 4500', '4500+'].map((range) => (
                  <label key={range} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes(range)}
                      onChange={() => handlePriceRangeToggle(range)}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-700">{range}</span>
                  </label>
                ))}
              </div>

              <button
                onClick={clearFilters}
                className="w-full mt-6 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Car List */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredCars.length} Cars Found
              </h2>
              <div className="flex items-center gap-2">

                <span className="text-gray-600">
                  Sort By:
                </span>

                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >

                  <option>Popular</option>

                  <option>Price: Low to High</option>

                  <option>Price: High to Low</option>

                  <option>Newest</option>

                </select>

              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCars.map((car, index) => (
                <CarCard key={index} car={car} isAdmin={isAdmin} searchData={searchData}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarList
