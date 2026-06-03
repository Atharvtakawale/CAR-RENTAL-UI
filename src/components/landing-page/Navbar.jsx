import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CustomerInformationPopup from './CustomerInformationPopup'

const Navbar = () => {

  const navigate = useNavigate();
  const [customerExists, setCustomerExists] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // const createSignupPage = () => {
  //   navigate('/signup');  
  // };

  const fillCustomerInformation = () => {
    navigate('/customer-information');
  };

  const openInformationPopup = () => {
    setShowPopup(true);
  };

  useEffect(() => {
    const customerData = localStorage.getItem('customerInformation');

    if (customerData) {
      setCustomerExists(true);
    }
  }, []);

  return (

    <nav className="bg-white shadow-sm">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-16">

          <div className="flex items-center">

            <div className="text-2xl font-bold text-blue-600">
              CarRental
            </div>

          </div>

          <div className="hidden md:flex items-center space-x-8">

            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>

            <Link
              to="/cars/reversed"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Cars
            </Link>

            <Link
              to="/about"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>

            {/* <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    onClick={() => {
                      createSignupPage();
                    }}
            >
              Sign In
            </button> */}

            {
              customerExists ? (
                <button
                  className="bg-blue-100 p-2 rounded-full text-blue-600 hover:bg-blue-200"
                  title="Customer Information Available"
                  onClick={() => {
                    openInformationPopup();
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5.121 17.804A9 9 0 1118.88 17.804M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </button>
              ) : (
                <button
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={() => {
                    fillCustomerInformation();
                  }}
                >
                  Profile
                </button>
              )
            }

            {showPopup && (
              <CustomerInformationPopup
                onClose={() => setShowPopup(false)}
              />
            )}

          </div>

        </div>

      </div>

    </nav>
  )
}

export default Navbar