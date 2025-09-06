import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext'; // Import your AuthProvider

// --- These are the pages your team will build ---
// You can create placeholder files for them for now
// For example, create a file LoginPage.js that just returns <div>Login Page</div>
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProductFeed from './pages/ProductFeed';
import DashboardPage from './pages/DashboardPage';
// ... import other pages like ProductDetail, CartPage, etc.

function App() {
  return (
    // AuthProvider wraps your entire app, making user data available everywhere
    <AuthProvider>
      <Router>
        {/* You can add a Navbar component here that will show on every page */}
        <Routes>
          {/* Member 1 will build these pages */}
          <Route path="/" element={<ProductFeed />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          {/* You (Member 2) will connect this page's logic */}
          <Route path="/dashboard" element={<DashboardPage />} />
          
          {/* Other team members will handle these */}
          {/* <Route path="/product/:id" element={<ProductDetail />} /> */}
          {/* <Route path="/cart" element={<CartPage />} /> */}
          {/* <Route path="/add-product" element={<AddProductForm />} /> */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;