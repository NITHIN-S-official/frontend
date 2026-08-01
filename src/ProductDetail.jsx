import React from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetail({ cart, setCart }) {
  // 1. Grab the dynamic :id parameter from the URL
  const { id } = useParams();

  // 2. Full product array (matches the items in App.jsx)
  const products = [
    { id: 1, name: "iPhone 15 Pro", price: "1,34,900", rating: "4.8", processor: "Apple A17 Pro", description: "Features a strong and light titanium design with an Action button and powerful A17 Pro chip.", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&q=80" },
    { id: 2, name: "Samsung Galaxy S24", price: "79,999", rating: "4.6", processor: "Snapdragon 8 Gen 3", description: "Includes Galaxy AI features, an enhanced display, and improved battery life.", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&q=80" },
    { id: 3, name: "Vivo X100 Pro", price: "63,999", rating: "4.4", processor: "MediaTek Dimensity 9300", description: "Co-engineered with ZEISS optics for professional mobile photography.", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&q=80" },
    { id: 4, name: "OnePlus 12", price: "64,999", rating: "4.5", processor: "Snapdragon 8 Gen 3", description: "Smooth performance with 100W SUPERVOOC charging and 4th Gen Hasselblad Camera.", img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=300&q=80" },
    { id: 5, name: "MacBook Air M3", price: "1,14,900", rating: "4.9", processor: "Apple M3 Chip", description: "Incredibly thin and fast laptop with up to 18 hours of battery life.", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80" },
    { id: 6, name: "Dell XPS 13", price: "95,000", rating: "4.3", processor: "Intel Core Ultra 7", description: "Iconic craftmanship and high performance in an ultra-portable design.", img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&q=80" },
    { id: 7, name: "ASUS ROG Gaming Laptop", price: "1,25,000", rating: "4.7", processor: "AMD Ryzen 9", description: "High-refresh-rate display and RTX graphics built for competitive gaming.", img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&q=80" },
    { id: 8, name: "Sony WH-1000XM5 Headphones", price: "29,990", rating: "4.8", processor: "V1 Integrated Processor", description: "Industry-leading noise-canceling wireless headphones with crystal-clear hands-free calling.", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
    { id: 9, name: "Apple AirPods Pro", price: "24,900", rating: "4.7", processor: "Apple H2 Chip", description: "Active Noise Cancellation, Adaptive Audio, and Personalized Spatial Audio.", img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&q=80" },
    { id: 10, name: "JBL Bluetooth Speaker", price: "9,999", rating: "4.4", processor: "JBL Original Pro Sound", description: "Waterproof portable speaker with deep bass and long battery playback.", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80" },
    { id: 11, name: "Apple Watch Series 9", price: "41,900", rating: "4.6", processor: "Apple S9 SiP", description: "Advanced health sensors, Double Tap gesture control, and bright Always-On display.", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&q=80" },
    { id: 12, name: "Samsung Galaxy Watch 6", price: "28,999", rating: "4.3", processor: "Exynos W930", description: "Personalized heart rate zones, sleep tracking, and custom watch faces.", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" },
    { id: 13, name: "iPad Air 5th Gen", price: "59,900", rating: "4.8", processor: "Apple M1 Chip", description: "10.9-inch Liquid Retina display with Touch ID and Apple Pencil support.", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&q=80" },
    { id: 14, name: "Samsung Galaxy Tab S9", price: "72,999", rating: "4.5", processor: "Snapdragon 8 Gen 2", description: "Dynamic AMOLED 2X screen with included S Pen for sketching and note-taking.", img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=300&q=80" },
    { id: 15, name: "Xiaomi Pad 6", price: "26,999", rating: "4.2", processor: "Snapdragon 870", description: "144Hz WQHD+ display paired with quad speakers for immersive entertainment.", img: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=300&q=80" }
  ];

  // 3. Find the item where item.id matches the URL id (converted to number)
  const product = products.find((item) => item.id === Number(id));

  // 4. Fallback if product is not found
  if (!product) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Product Not Found!</h2>
        <Link to="/products" className="btn">Back to Products</Link>
      </div>
    );
  }

  // 5. Function to update cart state
  function handleAddToCart() {
    if (typeof setCart === "function") {
      setCart(cart + 1);
    }
  }

  return (
    <div className="detail-container">
      <Link to="/products" className="back-link">⬅️ Back to Store</Link>
      
      <div className="detail-card">
        <div className="detail-img-box">
          <img src={product.img} alt={product.name} />
        </div>
        
        <div className="detail-info">
          <h2>{product.name}</h2>
          <p className="price">₹{product.price}</p>
          <p className="rating">⭐ {product.rating} / 5</p>
          <p className="processor">⚙️ <strong>Processor/Chip:</strong> {product.processor}</p>
          <p className="description"><strong>Overview:</strong> {product.description}</p>
          
          <button className="add-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;