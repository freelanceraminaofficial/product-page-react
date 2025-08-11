import React from "react";

const ProductDetails = ({ product, selectedSize, handleSizeChange }) => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <p className="text-gray-600">{product.description}</p>
      <p className="text-2xl font-semibold text-green-600">${product.price}</p>
      <div>
        <label className="block mb-2 font-medium">Select Size</label>
        <select
          value={selectedSize}
          onChange={handleSizeChange}
          className="w-full border px-4 py-2 rounded focus:outline-none"
        >
          <option value="">Choose a size</option>
          {product.sizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
      <button
        className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded shadow"
        disabled={!selectedSize}
      >
        {selectedSize ? "Add to Cart" : "Select Size to Add"}
      </button>
    </div>
  );
};

export default ProductDetails;
