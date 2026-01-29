import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchProducts, fetchCategories, setPage, setSelectedCategory } from '../features/products/productSlice';
import ProductCard from '../components/ui/ProductCard';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { cn } from '../lib/utils';

const ITEMS_PER_PAGE = 12;

const Home: React.FC = () => {
    const dispatch = useAppDispatch();
    const { items, total, skip, loading, error, categories, selectedCategory } = useAppSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    useEffect(() => {
        dispatch(fetchProducts({ skip, limit: ITEMS_PER_PAGE, category: selectedCategory }));
    }, [dispatch, skip, selectedCategory]);

    const handlePageChange = (newSkip: number) => {
        if (newSkip >= 0 && newSkip < total) {
            dispatch(setPage(newSkip));
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleCategoryClick = (slug: string | null) => {
        dispatch(setSelectedCategory(slug));
    };

    const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
    const currentPage = Math.floor(skip / ITEMS_PER_PAGE) + 1;

    return (
        <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar / Filters */}
            <aside className="w-full md:w-64 flex-shrink-0">
                <div className="bg-white p-4 rounded-lg shadow-sm sticky top-20">
                    <div className="flex items-center mb-4">
                        <Filter className="h-5 w-5 mr-2 text-indigo-600" />
                        <h2 className="font-bold text-gray-800 text-lg">Categories</h2>
                    </div>

                    <div className="space-y-1 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                        <button
                            onClick={() => handleCategoryClick(null)}
                            className={cn(
                                "w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                                selectedCategory === null
                                    ? "bg-indigo-100 text-indigo-800 font-medium"
                                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                            )}
                        >
                            All Products
                        </button>
                        {categories.map((cat) => {
                            const slug = typeof cat === 'string' ? cat : cat.slug;
                            const name = typeof cat === 'string' ? cat : cat.name;
                            return (
                                <button
                                    key={slug}
                                    onClick={() => handleCategoryClick(slug)}
                                    className={cn(
                                        "w-full text-left px-3 py-2 rounded-md text-sm transition-colors capitalize",
                                        (selectedCategory === slug)
                                            ? "bg-indigo-100 text-indigo-800 font-medium"
                                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                    )}
                                >
                                    {name}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
                {/* Header */}
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900 capitalize">
                        {(() => {
                            if (!selectedCategory) return 'All Products';
                            const found = categories.find(c => (typeof c === 'string' ? c : c.slug) === selectedCategory);
                            return found ? (typeof found === 'string' ? found : found.name) : selectedCategory;
                        })()}
                    </h1>
                    <span className="text-gray-500 text-sm">{total} products found</span>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="bg-white rounded-lg shadow-md h-96 animate-pulse">
                                <div className="h-48 bg-gray-200" />
                                <div className="p-4 space-y-3">
                                    <div className="h-4 bg-gray-200 rounded w-1/4" />
                                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                                    <div className="h-4 bg-gray-200 rounded w-full" />
                                    <div className="h-10 bg-gray-200 rounded w-full mt-4" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-md">
                        Error loading products: {error}
                    </div>
                )}

                {/* Product Grid */}
                {!loading && !error && (
                    <>
                        {items.length === 0 ? (
                            <div className="text-center py-12 text-gray-500">
                                No products found in this category.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {items.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {items.length > 0 && (
                            <div className="mt-8 flex justify-center items-center space-x-4">
                                <button
                                    onClick={() => handlePageChange(skip - ITEMS_PER_PAGE)}
                                    disabled={skip === 0}
                                    className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>
                                <span className="text-gray-700">
                                    Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages}</span>
                                </span>
                                <button
                                    onClick={() => handlePageChange(skip + ITEMS_PER_PAGE)}
                                    disabled={skip + ITEMS_PER_PAGE >= total}
                                    className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
