import axios from 'axios';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const BookingPage = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const isAdmin = location.state?.isAdmin;
    const searchData = location.state?.searchData;
    const carData = location.state?.car;
    const booking = location.state?.booking;

    const [showBookingPopup, setShowBookingPopup] = useState(true);

    const customer = JSON.parse(
        localStorage.getItem('customerInformation')
    );

    console.log(isAdmin);
    console.log(searchData);    
    console.log(carData);
    console.log(customer);

    const handlePaymentpage = async () => {
        
        const response = await axios.post("http://localhost:8087/api/booking/save", {
            license: customer.license,
            carId: carData.carId,
            pickupLocation: searchData.pickupLocation,
            dropLocation: searchData.dropoffLocation,
            pickupDate: searchData.pickupDate,
            dropoffDate: searchData.dropoffDate,
            totalAmount: carData.bookingPrice * 4,
            bookingStatus: "PENDING"
        });
        
        const bookingData = response.data;
        console.log(bookingData);

        navigate('/payment', {
            state: {
                isAdmin: isAdmin,
                searchData: searchData,
                car: carData,
                customer: customer,
                booking: bookingData
            }
        });
    };

    return (

        showBookingPopup && (

            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            >

                <div
                    className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto scrollbar-hide"
                >

                    {/* HEADER */}
                    <div className="bg-blue-600 px-6 py-4">

                        <div className="flex items-center justify-between">

                            <h2 className="text-xl font-bold text-white">
                                BOOKING PAGE
                            </h2>

                            <button
                                onClick={() => navigate('/')}
                                className="text-white hover:text-gray-200 transition"
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>

                        </div>

                    </div>

                    {/* CONTENT */}
                    <div className="p-6 space-y-6">

                        {/* PICK-UP & DROP-OFF */}
                        <div className="space-y-4">

                            {/* PICKUP */}
                            <div className="bg-gray-50 rounded-xl p-4">

                                <div className="flex items-center gap-3 mb-2">

                                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">

                                        <svg
                                            className="w-4 h-4 text-green-600"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M5 10l7-7m0 0l7 7m-7-7v18"
                                            />
                                        </svg>

                                    </div>

                                    <div>

                                        <p className="text-xs text-gray-500 uppercase">
                                            Pick-up
                                        </p>

                                        <p className="font-semibold text-gray-900 text-sm">
                                            {searchData.pickupLocation}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {searchData.pickupDate}
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* DROPOFF */}
                            <div className="bg-gray-50 rounded-xl p-4">

                                <div className="flex items-center gap-3">

                                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">

                                        <svg
                                            className="w-4 h-4 text-red-600"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                                            />
                                        </svg>

                                    </div>

                                    <div>

                                        <p className="text-xs text-gray-500 uppercase">
                                            Drop-off
                                        </p>

                                        <p className="font-semibold text-gray-900 text-sm">
                                            {searchData.dropoffLocation}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {searchData.dropoffDate}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* VEHICLE INFO */}
                        <div className="border border-gray-200 rounded-xl p-4">

                            <h3 className="font-semibold text-gray-900 mb-3">
                                Vehicle Information
                            </h3>

                            <div className="flex gap-4">

                                <img
                                    src={
                                        carData?.imgUrl
                                            ? `http://localhost:8087/uploads/${carData.imgUrl}`
                                            : '/placeholder-car.jpg'
                                    }
                                    alt={carData?.carName}
                                    className="w-24 h-16 object-cover rounded-lg"
                                />

                                <div className="flex-1">

                                    <h4 className="font-semibold text-gray-900 text-sm">
                                        {carData?.carName}
                                    </h4>

                                    <p className="text-xs text-gray-500">
                                        {carData?.brand}
                                    </p>

                                    <div className="flex gap-2 mt-1">

                                        <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">
                                            {carData?.type}
                                        </span>

                                        <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">
                                            {carData?.transmission}
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* PRICE DETAILS */}
                        <div className="border border-gray-200 rounded-xl p-4">

                            <h3 className="font-semibold text-gray-900 mb-3">
                                Price Details
                            </h3>

                            <div className="space-y-2 text-sm">

                                <div className="flex justify-between">

                                    <span className="text-gray-500">
                                        Base Price (5 days)
                                    </span>

                                    <span className="text-gray-900">
                                        ₹{carData?.bookingPrice * 5}
                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span className="text-gray-500">
                                        Taxes & Fees
                                    </span>

                                    <span className="text-gray-900">
                                        ₹500
                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span className="text-gray-500">
                                        Insurance
                                    </span>

                                    <span className="text-gray-900">
                                        ₹300
                                    </span>

                                </div>

                                <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-semibold">

                                    <span className="text-gray-900">
                                        Total
                                    </span>

                                    <span className="text-blue-600">
                                        ₹{carData?.bookingPrice * 5 + 800}
                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* USER DETAILS */}
                        <div className="border border-gray-200 rounded-xl p-4">

                            <h3 className="font-semibold text-gray-900 mb-3">
                                Customer Details
                            </h3>

                            <div className="space-y-2 text-sm">

                                <div className="flex justify-between">
                                    <span className="text-gray-500">Name</span>
                                    <span className="text-gray-900">{customer?.firstName} {customer?.lastName}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-gray-500">Phone</span>
                                    <span className="text-gray-900">{customer?.phone}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-gray-500">License</span>
                                    <span className="text-gray-900">{customer?.license}</span>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* FOOTER */}
                    <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">

                        <button
                            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold"
                            onClick={() => {
                                handlePaymentpage();
                            }}>
                            Continue to Payment
                        </button>
                                    
                    </div>

                </div>

            </div>

        )

    )
}

export default BookingPage;