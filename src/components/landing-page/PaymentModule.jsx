import React from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentModule = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const isAdmin = location.state?.isAdmin;
    const searchData = location.state?.searchData;
    const carData = location.state?.car;
    const booking = location.state?.booking;
    const customer = JSON.parse(
        localStorage.getItem('customerInformation')
    );

    const handlePayment = async () => {
        try {

            // Create Order
            const createOrderPayload = {
                bookingId: booking.bookingId
            };

            const { data: order } = await axios.post(
                "http://localhost:8087/payments/create-order",
                createOrderPayload
            );

            const options = {
                key: order.razorpayKey,
                amount: Number(order.amount) * 100,
                currency: order.currency,
                order_id: order.razorpayOrderId,

                name: "Car Rental",
                description: `Booking #${order.bookingId}`,

                handler: async function (response) {

                    try {

                        const verifyPayload = {
                            paymentId: order.paymentId,
                            bookingId: order.bookingId,
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature
                        };

                        const verifyResponse = await axios.post(
                            "http://localhost:8087/payments/verify",
                            verifyPayload
                        );

                        if (verifyResponse.data.paymentStatus == "SUCCESS") {

                            navigate("/review", {
                                state: {
                                    booking: booking,
                                    car: carData,
                                    searchData: searchData,
                                    payment: verifyResponse.data
                                }
                            });

                        }

                        console.log("Verify Response", verifyResponse.data);

                    } catch (error) {
                        console.error("Verification Failed", error);
                        alert("Payment Verification Failed");
                    }
                },

                prefill: {
                    name: customer?.firstName + " " + customer?.lastName || "",
                    contact: customer?.phone || ""
                },

                theme: {
                    color: "#2563eb"
                }
            };

            const razorpay = new window.Razorpay(options);

            razorpay.on("payment.failed", function (response) {
                console.error(response.error);
                alert("Payment Failed");
            });

            razorpay.open();

        } catch (error) {
            console.error("Create Order Error", error);
            alert("Unable to create payment order");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-8 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">

            {/* Header */}
            <div className="bg-blue-600 px-5 py-4">
                <h2 className="text-xl font-bold text-white">
                    Payment Summary
                </h2>
            </div>

            {/* Body */}
            <div className="p-5 space-y-3">

                <div className="flex justify-between">
                    <span className="text-gray-500">Booking ID</span>
                    <span className="font-medium">#{booking?.bookingId}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-500">Car</span>
                    <span className="font-medium">{carData?.carName}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-500">Pickup</span>
                    <span className="font-medium">{searchData?.pickupLocation}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-500">Dropoff</span>
                    <span className="font-medium">{searchData?.dropoffLocation}</span>
                </div>

                <hr />

                <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">
                        Total Amount
                    </span>

                    <span className="text-2xl font-bold text-green-600">
                        ₹{booking?.totalAmount}
                    </span>
                </div>

                <p className="text-xs text-center text-gray-500">
                    Secure payment powered by Razorpay
                </p>

                <button
                    onClick={handlePayment}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                >
                    Pay ₹{booking?.totalAmount}
                </button>

            </div>

        </div>
    );
};

export default PaymentModule;