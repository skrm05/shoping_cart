# React E-Commerce Store

A responsive, feature-rich e-commerce front-end application built with React. This project simulates a real-world shopping experience, complete with product fetching, category filtering, and a fully functional shopping cart that persists data using a mock backend.

## 🚀 Features

- **Dynamic Product Listing:** Fetches and displays products from a backend API.
- **Category Filtering:** Automatically extracts categories from the product list and allows users to filter items dynamically without refreshing the page.
- **Advanced Cart Management:**
  - Add items to the cart directly from the product list.
  - Adjust quantities (with a maximum limit of 5 per item to prevent bulk abuse).
  - Remove items from the cart.
  - Dynamic cart counter badge in the navigation bar.
- **Checkout Process:** Features a checkout modal calculating the subtotal, tax (10%), and grand total, followed by a simulated payment processing and success confirmation.
- **Global State Management:** Utilizes React's Context API to manage Product and Cart states seamlessly across the application.
- **Responsive UI:** Built with Bootstrap 5, ensuring a clean, modern, and mobile-friendly design.

## 🛠️ Technologies Used

- **Frontend Framework:** React (with functional components and Hooks)
- **Routing:** React Router v6
- **State Management:** React Context API
- **Styling & UI:** Bootstrap 5, regular CSS, FontAwesome Icons
- **Mock Backend:** JSON Server (REST API mocking)
- **HTTP Client:** Axios / Fetch API

## 📂 Project Structure

\`\`\`text
src/
├── components/ # Reusable UI components (Navbar, CategoryFilter, ProductCard)
├── context_api/ # Global state (ProductContext, CartContext, Providers)
├── pages/ # Route components (Home, Cart, Loading)
├── product_api_service/ # API service files (Axios/Fetch instances for API and CART_API)
├── main_layout/ # Layout wrappers containing Outlet and Navbar
├── App.jsx # Application root and routing setup
└── main.jsx # React DOM rendering and Context Provider wrapping
\`\`\`

## ⚙️ Installation and Setup

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine. You will also need `json-server` installed globally or locally to run the mock database.

### 2. Clone the Repository

\`\`\`bash
git clone <your-repository-url>
cd <your-project-folder>
\`\`\`

### 3. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 4. Setup the Mock Database

Create a `db.json` file in the root of your project (or your designated database folder) with two empty arrays if you don't already have your product data populated:

\`\`\`json
{
"products": [
// ... your product objects here
],
"cart": []
}
\`\`\`

### 5. Start the Development Servers

You will need two terminal windows running simultaneously—one for the React app and one for the backend.

**Terminal 1: Start JSON Server**
_(Make sure the port matches the base URL in your `api.js` and `cartApi.js` files)_
\`\`\`bash
npx json-server --watch db.json --port 5000
\`\`\`

**Terminal 2: Start the React App**
\`\`\`bash
npm run dev # If using Vite

# OR

npm start # If using Create React App
\`\`\`

## 🛒 How the Cart Works

The cart relies on a **"Check then Post/Patch"** logic:

1. When "Add to Cart" is clicked, the app queries the backend to see if the product already exists in the cart.
2. **If it exists:** A `PATCH` request updates the quantity and total price.
3. **If it's new:** A `POST` request adds the entire item object to the database.
4. State is immediately updated locally via Context to prevent unnecessary loading times and excessive API calls.
