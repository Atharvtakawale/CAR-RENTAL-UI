import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CustomerInformation = () => {

    const initialFormData = {
        firstName: '',
        lastName: '',
        license: '',
        address: '',
        phone: '',
        isActive: true,
        userId: 1
    };

    const [formData, setFormData] = useState(initialFormData);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const fields = [
        {
            label: 'First Name',
            name: 'firstName',
            type: 'text',
            placeholder: 'Enter First Name'
        },
        {
            label: 'Last Name',
            name: 'lastName',
            type: 'text',
            placeholder: 'Enter Last Name'
        },
        {
            label: 'License Number',
            name: 'license',
            type: 'text',
            placeholder: 'Enter License Number'
        },
        {
            label: 'Phone Number',
            name: 'phone',
            type: 'number',
            placeholder: 'Enter Phone Number'
        }
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            console.log(formData);

            // API Call Here
            await axios.post('http://localhost:8087/api/cutomers/save', formData);

            localStorage.setItem(
                'customerInformation',
                JSON.stringify(formData)
            );

            setFormData(initialFormData);
            navigate('/');
            window.location.reload();

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Customer Information
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Fill customer details to continue booking
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Dynamic Fields */}
                    {fields.map((field) => (
                        <div key={field.name}>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {field.label}
                            </label>

                            <input
                                type={field.type}
                                name={field.name}
                                value={formData[field.name]}
                                onChange={handleChange}
                                placeholder={field.placeholder}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    ))}

                    {/* Address */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Address
                        </label>

                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Enter Address"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Active Checkbox */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="isActive"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleChange}
                            className="w-4 h-4"
                        />

                        <label
                            htmlFor="isActive"
                            className="ml-2 text-sm text-gray-700"
                        >
                            Active Customer
                        </label>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-400"
                    >
                        {loading ? 'Saving Customer...' : 'Save Customer'}
                    </button>

                </form>
            </div>

        </div>
    );
};

export default CustomerInformation;