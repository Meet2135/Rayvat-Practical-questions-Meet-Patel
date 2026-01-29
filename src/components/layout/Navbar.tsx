import React from 'react';
import { ShoppingCart, LogOut, Package } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../hooks/redux';
import { logout } from '../../features/auth/authSlice';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
    const { totalQuantity } = useAppSelector((state) => state.cart);
    const { user } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <Package className="h-8 w-8 text-indigo-600" />
                            <span className="ml-2 text-xl font-bold text-gray-900">ShopApp</span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        {user && (
                            <div className="hidden md:flex items-center text-sm font-medium text-gray-700">
                                <img
                                    src={user.image}
                                    alt={user.firstName}
                                    className="h-8 w-8 rounded-full mr-2 border border-gray-200"
                                />
                                <span>{user.firstName} {user.lastName}</span>
                            </div>
                        )}

                        <Link to="/cart" className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors">
                            <ShoppingCart className="h-6 w-6" />
                            {totalQuantity > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                                    {totalQuantity}
                                </span>
                            )}
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                            title="Logout"
                        >
                            <LogOut className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
