import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import WomenList from './components/WomenList';
import Cart from './components/Cart';
import Login from './components/Login';



function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <Link className="navbar-brand" to="/">Shop</Link>
        <Link className="nav-link" to="/cart">Cart</Link>
        <Link className="nav-women" to="/women">Women</Link>
         <Link className="nav-Login" to="/Login">Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/women" element={<WomenList />} />
         <Route path="/Login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;