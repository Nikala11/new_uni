import React from "react"

const products = [
  { id: 1, name: "ტელეფონი", price: 1000, img: "https://via.placeholder.com/100" },
  { id: 2, name: "ლეპტოპი", price: 2000, img: "https://via.placeholder.com/100" },
  { id: 3, name: "ყურსასმენი", price: 200, img: "https://via.placeholder.com/100" },
  { id: 4, name: "ტაბლეტი", price: 800, img: "https://via.placeholder.com/100" }
]

function ProductCard({ product, onAdd }) {
  return (
    <div className="product">
      <img src={product.img} alt={product.name} />
      <p>{product.name} - {product.price}₾</p>
      <button onClick={() => onAdd(product)}>Add to Cart</button>
    </div>
  )
}

export default function App() {

  const handleAddToCart = (product) => {
    console.log("დამატებულია:", product)
  }

  return (
    <div className="products">
      {products.map(item => (
        <ProductCard 
          key={item.id} 
          product={item} 
          onAdd={handleAddToCart}
        />
      ))}
    </div>
  )
}