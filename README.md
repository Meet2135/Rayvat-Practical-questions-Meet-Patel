# Rayvat Practical E-commerce Application

This is a professional e-commerce application built with React, Redux Toolkit, TypeScript, and Tailwind CSS.
It uses the [DummyJSON API](https://dummyjson.com/) for authentication and product data.

## Features

-   **User Authentication**: JWT-based login (persisted in LocalStorage).
-   **Product Catalog**: View products with category filtering and pagination.
-   **Shopping Cart**: Add items, adjust quantities, view total price.
-   **Checkout**: Simulated checkout process with Cart summary.
-   **Responsive Design**: Built with Tailwind CSS for all screen sizes.

## Tech Stack

-   **Frontend**: React (Vite), TypeScript
-   **State Management**: Redux Toolkit (RTK) with AsyncThunks
-   **Styling**: Tailwind CSS
-   **Routing**: React Router DOM v6
-   **Icons**: Lucide React
-   **HTTP Client**: Axios

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open in browser**:
    Navigate to `http://localhost:5173`

## Login Credentials (Demo)

-   **Username**: `emilys`
-   **Password**: `emilyspass`
    *(Provided by dummyjson.com)*

## Project Structure

-   `/src/features`: Redux slices (Auth, Cart, Products).
-   `/src/components`: UI components (Navbar, ProductCard, etc.).
-   `/src/pages`: Page components (Login, Home, Cart).
-   `/src/store`: Redux store configuration.
-   `/src/hooks`: Custom typed Redux hooks.

## Screenshots

### Sign In
![Sign In](public/readme-images/sign%20in.png)

### Home Page
![Home Page](public/readme-images/home%20page.png)

### Cart
![Shopping Cart](public/readme-images/cart.png)

### Checkout
![Checkout](public/readme-images/check%20out.png)

