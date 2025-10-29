import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Cart() {
  const { cartItems } = useContext(CartContext);

  return (
    <div className="row">
      <h2>Your Cart</h2>
      {cartItems.length > 0 ? (
        cartItems.map((item, index) => (
          <div key={index} className="card mb-3" style={{ maxWidth: '540px' }}>
            <div className="row g-0">
              <div className="col-md-4">
                <img
                  src={item.image || '/default.jpg'}
                  className="img-fluid rounded-start"
                  alt={item.name || 'Product'}
                />
                
                 <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">₹{item.price}</p>
              </div>
              {/* <div className="col-md-8">
                <div className="card-body">
                   <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">₹{item.price}</p>
                 
                </div>
              </div> */}
            </div>
          </div>
        ))
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
}

export default Cart;