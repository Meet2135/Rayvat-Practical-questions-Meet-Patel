import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    category: string;
    thumbnail: string;
    images: string[];
}

export interface Category {
    slug: string;
    name: string;
    url: string;
}

interface ProductsState {
    items: Product[];
    total: number;
    skip: number;
    limit: number;
    categories: (Category | string)[];
    loading: boolean;
    error: string | null;
    selectedCategory: string | null; // slug
}

const initialState: ProductsState = {
    items: [],
    total: 0,
    skip: 0,
    limit: 10,
    categories: [],
    loading: false,
    error: null,
    selectedCategory: null,
};

// Fetch products (supports pagination and category)
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async ({ skip, limit, category }: { skip: number; limit: number; category?: string | null }, { rejectWithValue }) => {
        try {
            let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
            if (category) {
                url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
            }
            const response = await axios.get(url);
            return response.data;
        } catch (err) {
            if (axios.isAxiosError(err) && err.response) {
                return rejectWithValue(err.response.data.message || 'Failed to fetch products');
            }
            return rejectWithValue((err as Error).message || 'Failed to fetch products');
        }
    }
);

export const fetchCategories = createAsyncThunk(
    'products/fetchCategories',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('https://dummyjson.com/products/categories');
            return response.data;
        } catch (err) {
            return rejectWithValue((err as Error).message || 'Failed to fetch categories');
        }
    }
);

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setPage: (state, action: PayloadAction<number>) => {
            state.skip = action.payload;
        },
        setSelectedCategory: (state, action: PayloadAction<string | null>) => {
            state.selectedCategory = action.payload;
            state.skip = 0; // Reset to first page on category change
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload.products;
                state.total = action.payload.total;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            });
    },
});

export const { setPage, setSelectedCategory } = productSlice.actions;
export default productSlice.reducer;
