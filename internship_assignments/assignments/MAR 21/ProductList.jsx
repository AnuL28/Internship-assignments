import React from "react";

function ProductList() {
  const products = [
    { name: "Laptop", price: 50000 },
    { name: "Phone", price: 20000 }
  ];

  return (
    <div>
      <h1>Products</h1>

      {products.map((product, index) => (
        <div key={index}>
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;