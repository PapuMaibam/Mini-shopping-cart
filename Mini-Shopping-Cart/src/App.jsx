import { useState } from "react";
import "./App.css";

export default function ShoppingCart() {
  const [products, setProducts] = useState([
    { name: "Apple", price: 10, qty: 0 },
    { name: "Banana", price: 5, qty: 0 },
    { name: "Mango", price: 20, qty: 0 }
  ]);

  const add = (index) => {
    const updated = [...products];
    updated[index].qty++;
    setProducts(updated);
  };

  const removeItem = (index) => {
    const updated = [...products];
    if (updated[index].qty > 0) updated[index].qty--;
    setProducts(updated);
  };

  const totalItems = products.reduce((sum, p) => sum + p.qty, 0);
  const totalPrice = products.reduce((sum, p) => sum + p.qty * p.price, 0);

  return (
    <div className="app">
      <h2>Mini Shopping Cart</h2>

      <div>
        {products.map((p, index) => (
          <div key={index} className="row">
            <span>
              {p.name} (₹{p.price})
            </span>

            <span>
              Qty: {p.qty}
              <button onClick={() => add(index)}>+</button>
              <button onClick={() => removeItem(index)}>-</button>
            </span>
          </div>
        ))}
      </div>

      <div className="total">
        <p>
          Total Items: <b>{totalItems}</b>
        </p>
        <p>
          Total Price: ₹<b>{totalPrice}</b>
        </p>
      </div>
    </div>
  );
}
