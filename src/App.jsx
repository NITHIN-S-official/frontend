import { useState , useEffect } from "react";
import "./App.css";
import { Link } from "react-router-dom";

function App({ cart, setCart }) {
  // Function to increase cart count
  function addToCart() {
    setCart(cart + 1);
  }
  const [products,setProducts] = useState([]);

  async function fetchProducts() {

    const data = await fetch("https://backend-j17n.onrender.com/getproduct");
    const response = await data.json();
    setProducts(response);
  }
  useEffect(() => {
    fetchProducts();
  },[]);
  // List of 15 Products
  // const products = [
  //     { id: 1, name: "iPhone 15 Pro", price: "1,34,900", rating: "4.8", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&q=80" },
  //     { id: 2, name: "Samsung Galaxy S24", price: "79,999", rating: "4.6", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&q=80" },
  //     { id: 3, name: "Vivo X100 Pro", price: "63,999", rating: "4.4", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&q=80" },
  //     { id: 4, name: "OnePlus 12", price: "64,999", rating: "4.5", img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=300&q=80" },
  //     { id: 5, name: "MacBook Air M3", price: "1,14,900", rating: "4.9", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80" },
  //     { id: 6, name: "Dell XPS 13", price: "95,000", rating: "4.3", img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&q=80" },
  //     { id: 7, name: "ASUS ROG Gaming Laptop", price: "1,25,000", rating: "4.7", img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&q=80" },
  //     { id: 8, name: "Sony WH-1000XM5 Headphones", price: "29,990", rating: "4.8", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
  //     { id: 9, name: "Apple AirPods Pro", price: "24,900", rating: "4.7", img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&q=80" },
  //     { id: 10, name: "JBL Bluetooth Speaker", price: "9,999", rating: "4.4", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80" },
  //     { id: 11, name: "Apple Watch Series 9", price: "41,900", rating: "4.6", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&q=80" },
  //     { id: 12, name: "Samsung Galaxy Watch 6", price: "28,999", rating: "4.3", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" },
  //     { id: 13, name: "iPad Air 5th Gen", price: "59,900", rating: "4.8", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&q=80" },
  //     { id: 14, name: "Samsung Galaxy Tab S9", price: "72,999", rating: "4.5", img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=300&q=80" },
  //     { id: 15, name: "Xiaomi Pad 6", price: "26,999", rating: "4.2", img: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=300&q=80" }
  //   ];

 return (
    <div className="store-container">
      <h2>Recommended Products</h2>
      <div className="product-list">
        {products.map((item) => (
          /* Dynamic Route Link */
          <Link 
            to={`/products/${item.id}`} 
            key={item.id} 
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="card">
              <div className="img-box">
                <img src={item.img} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <p className="rating">⭐ {item.rating} / 5</p>
              <button className="add-btn" onClick={addToCart}>
                Add to Cart
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default App;