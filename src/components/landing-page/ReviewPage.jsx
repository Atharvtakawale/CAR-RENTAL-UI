import React, { useState } from 'react'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'

const ReviewPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const booking = location.state?.booking;
    const car = location.state?.car;
    const searchData = location.state?.searchData;
    const payment = location.state?.payment;
    const customer = JSON.parse(localStorage.getItem('customerInformation'));

    const [rating, setRating] = useState(5);
    const [reviewMessage, setReviewMessage] = useState('');

    const handleSave = async () => {
        try {
            const payload = {
                license: customer?.license || 0,
                carId: car?.carId || 0,
                bookingId: booking?.bookingId || 0,
                rating: rating,
                reviewMessage: reviewMessage,
                isApproved: false,
                isActive: true
            };

            const response = await axios.post(
                'http://localhost:8087/api/reviews/save',
                payload
            );

            alert('Review submitted successfully!');
            console.log('Review Response:', response.data);

            navigate('/');

        } catch (error) {
            console.error('Error saving review:', error);
            alert('Failed to submit review');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg overflow-hidden">
                
                {/* Header */}
                <div className="bg-blue-600 px-6 py-5">
                    <h2 className="text-2xl font-bold text-white">
                        Write a Review
                    </h2>
                    <p className="text-blue-100 mt-1">
                        Share your experience with this booking
                    </p>
                </div>

                {/* Body */}
                <div className="p-6 space-y-6">

                    {/* Booking Information */}
                    <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                        <h3 className="font-semibold text-gray-700 border-b pb-2">
                            Booking Details
                        </h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <span className="text-gray-500 text-sm">Booking ID</span>
                                <p className="font-medium">#{booking?.bookingId}</p>
                            </div>
                            <div>
                                <span className="text-gray-500 text-sm">Customer Name</span>
                                <p className="font-medium">
                                    {customer?.firstName} {customer?.lastName}
                                </p>
                            </div>
                            <div>
                                <span className="text-gray-500 text-sm">Car Name</span>
                                <p className="font-medium">{car?.carName}</p>
                            </div>
                            <div>
                                <span className="text-gray-500 text-sm">Amount Paid</span>
                                <p className="font-medium text-green-600">
                                    ₹{booking?.totalAmount}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Rating */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Rating
                        </label>
                        <div className="flex items-center space-x-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className={`text-3xl transition-colors ${
                                        star <= rating ? 'text-yellow-400' : 'text-gray-300'
                                    }`}
                                >
                                    ★
                                </button>
                            ))}
                            <span className="ml-3 text-gray-600">
                                {rating}/5
                            </span>
                        </div>
                    </div>

                    {/* Review Message */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Review Message
                        </label>
                        <textarea
                            value={reviewMessage}
                            onChange={(e) => setReviewMessage(e.target.value)}
                            placeholder="Share your experience..."
                            rows={4}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        />
                    </div>

                    {/* Status Information (Read-only) */}
                    <div className="bg-blue-50 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Approval Status</span>
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                                Pending Approval
                            </span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                            <span className="text-gray-600">Active Status</span>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                Active
                            </span>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={handleSave}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg"
                    >
                        Submit Review
                    </button>

                </div>
            </div>
        </div>
    )
}

export default ReviewPage