import React from 'react';
import type { Product } from '../../features/products/productSlice';
import { useAppDispatch } from '../../hooks/redux';
import { addToCart } from '../../features/cart/cartSlice';
import { Star } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const dispatch = useAppDispatch();

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
            <div className="relative h-48 overflow-hidden bg-gray-200">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="mb-2">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">{product.category}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-1" title={product.title}>
                    {product.title}
                </h3>
                <div className="flex items-center mt-1 mb-2">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm text-gray-600">{product.rating.toFixed(1)}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 flex-grow mb-4">
                    {product.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-gray-900">${product.price}</span>
                    <button
                        onClick={() => dispatch(addToCart(product))}
                        className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
