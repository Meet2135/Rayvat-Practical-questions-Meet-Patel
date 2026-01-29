import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8 text-center">
                <div className="flex justify-center mb-6">
                    <CheckCircle className="h-24 w-24 text-green-500" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                    Order Placed Successfully!
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                    Thank you for your purchase. Your order has been processed.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default OrderSuccess;
