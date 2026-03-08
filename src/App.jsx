import { useEffect, useState } from "react";

import ProductCard from "./components/ProductCard";
import Checkout from "./components/Checkout";
import Success from "./components/Success";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("shop");
  const [paymentDone, setPaymentDone] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);


  return (
    <div className="app">
      <h1 className="title">Smart Store App</h1>

      {page === "shop" && (
        <>
          <div className="cart-Header">
            🛒 {cart.length} Items
            {cart.length > 0 && (
              <button className="checkout-button" onClick={() => setPage("checkout")}>
                Checkout
              </button>
            )}
          </div>

          <div className="products-Details">
            {products.map(product => (
              <ProductCard
                key={product.id}
                data={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        </>
      )}


      {page === "checkout" && (
        <Checkout
          cart={cart}
          total={total}
          setPage={setPage}
          setPaymentDone={setPaymentDone}
        />
      )}

     {page === "success" && (
  <Success setPage={setPage} setCart={setCart} />
)}
    </div>
  );
}

export default App;