import React from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerInformationPopup = ({ onClose }) => {

    const navigate = useNavigate();

    const customer = JSON.parse(
        localStorage.getItem('customerInformation') || '{}'
    );

    const handleLogout = () => {
        localStorage.removeItem('customerInformation');
        onClose = false;
        navigate('/');
        window.location.reload();
    };

    return (
        <div className="absolute top-12 right-0 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 z-50">

            {/* Header */}
            <div className="bg-blue-600 text-white p-4 rounded-t-xl flex justify-between items-center">
                <h2 className="text-lg font-semibold text-center">
                    Customer Profile
                </h2>

                <button
                    onClick={() => {
                        // Close the popup
                        onClose = false;
                        window.location.reload();
                    }}
                    className="text-xl font-bold hover:text-gray-200"
                >
                    ×
                </button>
            </div>

            {/* User Icon */}
            <div className="flex justify-center -mt-6">
                <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8 text-blue-600"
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
                </div>
            </div>

            

            {/* Customer Details */}
            <div className="p-4 space-y-3 text-sm">

                <div>
                    <p className="text-gray-500">Name</p>
                    <p className="font-medium">
                        {customer.firstName} {customer.lastName}
                    </p>
                </div>

                <div>
                    <p className="text-gray-500">Phone</p>
                    <p className="font-medium">{customer.phone}</p>
                </div>

                <div>
                    <p className="text-gray-500">License</p>
                    <p className="font-medium">{customer.license}</p>
                </div>

                <div>
                    <p className="text-gray-500">Status</p>

                    <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${customer.isActive
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                    >
                        {customer.isActive ? 'Active' : 'Inactive'}
                    </span>
                </div>

                <hr />

                <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                >
                    Logout
                </button>

            </div>
        </div>
    );
};

export default CustomerInformationPopup;