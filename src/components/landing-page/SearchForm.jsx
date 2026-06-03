import React, { useState , useCallback } from 'react';
import axios from 'axios';
import CarList from './CarList';
import { useAdmin } from '../../context/AdminContext';
import debounce from "lodash/debounce";

const SearchForm = () => {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    dropoffDate: '',
  });

  const [locations, setLocations] = useState([]);
  const [showCars, setShowCars] = useState(false);
  const [activeField, setActiveField] = useState("");

  const { setSearchData, setIsAdmin } = useAdmin();

  const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

  const sessionToken = crypto.randomUUID();

  const handleExploreCars = () => {
    setIsAdmin(true);
    setShowCars(true);
  };

  const fetchLocations = async (value) => {
    if (!value || value.length < 5) {
      setLocations([]);
      return;
    }

    try {
      const res = await axios.post(
        'https://places.googleapis.com/v1/places:autocomplete',
        {
          input: value,
          sessionToken: sessionToken
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': GOOGLE_API_KEY,
          },
        }
      );

      setLocations(res.data.suggestions || []);
    } catch (error) {
      console.error('Error fetching locations:', error);
      console.log("Full Error:", error);
      console.log("Response:", error.response);
      console.log("Data:", error.response?.data);
    }
  };

  const debouncedFetchLocations = useCallback(
      debounce((value) => {
        fetchLocations(value);
      }, 500),
      []
    );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setActiveField(name);

    

    if (name === 'pickupLocation' || name === 'dropoffLocation') {
      debouncedFetchLocations(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Search submitted:', formData);
    setSearchData(formData);
  };

  return (
    <>
      <div className="bg-white shadow-lg -mt-8 mx-4 md:mx-auto max-w-6xl rounded-xl p-6 relative z-10">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {/* Pickup Location */}
          <div className="lg:col-span-1 relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pick-up Location
            </label>

            <input
              type="text"
              name="pickupLocation"
              value={formData.pickupLocation}
              onChange={handleChange}
              placeholder="Enter pickup location"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />

            {activeField === "pickupLocation" &&
              locations.length > 0 && (
                <ul className="absolute w-full bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto z-50 mt-1">
                  {locations.map((item, index) => (
                    <li
                      key={index}
                      className="p-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          pickupLocation:
                            item.placePrediction?.text?.text || "",
                        }));
                        setLocations([]);
                      }}
                    >
                      {item.placePrediction?.text?.text}
                    </li>
                  ))}
                </ul>
              )}
          </div>

          {/* Drop-off Location */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Drop-off Location
            </label>

            <input
              type="text"
              name="dropoffLocation"
              value={formData.dropoffLocation}
              onChange={handleChange}
              placeholder="Enter drop-off location"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />

            {activeField === "dropoffLocation" &&
              locations.length > 0 && (
                <ul className="absolute w-full bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto z-50 mt-1">
                  {locations.map((item, index) => (
                    <li
                      key={index}
                      className="p-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          dropoffLocation:
                            item.placePrediction?.text?.text || "",
                        }));
                        setLocations([]);
                      }}
                    >
                      {item.placePrediction?.text?.text}
                    </li>
                  ))}
                </ul>
              )}
          </div>

          {/* Pickup Date */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pick-up Date
            </label>

            <input
              type="date"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Drop-off Date */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Drop-off Date
            </label>

            <input
              type="date"
              name="dropoffDate"
              value={formData.dropoffDate}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Search Button */}
          <div className="lg:col-span-1 flex items-end">
            <button
              type="submit"
              onClick={handleExploreCars}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
            >
              Search Cars
            </button>
          </div>
        </form>
      </div>

      {showCars && <CarList />}
    </>
  );
};

export default SearchForm;