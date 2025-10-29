import React, { useContext } from 'react';
import womenProducts from '../data/womenProducts';
import { CartContext } from '../context/CartContext';

function WomenList() {
  const { addToCart } = useContext(CartContext);

  // Defensive check for context
  if (typeof addToCart !== 'function') {
    console.error('addToCart is not available from CartContext');
    return <p>Cart functionality is unavailable.</p>;
  }

  // Defensive check for products array
  const validWomenProducts = Array.isArray(womenProducts) ? womenProducts : [];

  return (
    <div className="container mt-4">
      <h2>Women's Products</h2>
      <div className="row">
        {validWomenProducts.length > 0 ? (
          validWomenProducts.map(product => (
            <div className="col-md-4" key={product.id || product.name}>
              <div className="card mb-4">
                <img
                  src={product.image || '/default.jpg'}
                  className="card-img-top"
                  alt={product.name || 'Product'}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.name || 'Unnamed Product'}</h5>
                  <p className="card-text">₹{product.price ?? 'N/A'}</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                     console.log("Adding to cart:", product);
                        addToCart(product);
}}
                  >
                    Add to Cart
                  </button>
                 
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No products available.</p>
        )}
      </div>
    </div>
  );
}

export default WomenList;