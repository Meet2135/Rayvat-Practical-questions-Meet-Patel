import React from 'react';
import { useAppSelector, useAppDispatch } from '../hooks/redux';
import { removeFromCart, incrementQuantity, decrementQuantity, clearCart } from '../features/cart/cartSlice';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart: React.FC = () => {
    const { items, totalQuantity, totalPrice } = useAppSelector((state) => state.cart);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (items.length === 0) return;

        // Simulate checkout process
        const confirmed = window.confirm(`Proceed to checkout for $${totalPrice.toFixed(2)}?`);
        if (confirmed) {
            alert('Order placed successfully! Thank you for your purchase.');
            dispatch(clearCart());
            navigate('/');
        }
    };

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <div className="bg-gray-100 p-6 rounded-full mb-4">
                    <span className="text-4xl">🛒</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-600 mb-8">Looks like you haven't added anything yet.</p>
                <Link
                    to="/"
                    className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 transition-colors"
                >
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
                <span className="text-gray-600">{totalQuantity} items</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
                {/* Cart Items List */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row items-center border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                            <div className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-md overflow-hidden mb-4 sm:mb-0">
                                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                            </div>

                            <div className="flex-1 sm:ml-6 flex flex-col justify-between self-stretch">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900 line-clamp-1">{item.title}</h3>
                                        <p className="text-sm text-gray-500">{item.brand}</p>
                                    </div>
                                    <p className="text-lg font-bold text-gray-900 sm:hidden">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>

                                <div className="mt-4 flex justify-between items-end">
                                    <div className="flex items-center border border-gray-300 rounded-md">
                                        <button
                                            onClick={() => dispatch(decrementQuantity(item.id))}
                                            className="p-1 hover:bg-gray-100 text-gray-600"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="px-4 py-1 font-medium text-gray-900 min-w-[3rem] text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => dispatch(incrementQuantity(item.id))}
                                            className="p-1 hover:bg-gray-100 text-gray-600"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>

                                    <div className="flex items-center space-x-6">
                                        <p className="hidden sm:block text-lg font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                        <button
                                            onClick={() => dispatch(removeFromCart(item.id))}
                                            className="text-red-500 hover:text-red-700 transition-colors"
                                            title="Remove item"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Link to="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mt-4">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Continue Shopping
                    </Link>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax</span>
                                <span>${(totalPrice * 0.1).toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-gray-900">
                                <span>Total</span>
                                <span>${(totalPrice * 1.1).toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors shadow-lg"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
