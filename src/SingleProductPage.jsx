import React, { useState } from "react";
import ProductDetails from "./ProductDetails";

const product = {
  title: "Stylish Snackers",
  description:
    "High-quality stylish sneakers perfect for everyday war. Breathable, durable, and fashionable.",
  price: 79.99,
  sizes: ["S", "M", "L", "XL"],
  images: [
    "src/assets/Love.png",
    "src/assets/Love (6).png",
    "src/assets/Love (8).png",
  ],
};

const SingleProductPage = () => {
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState("");

  const handleSizeChange = (e) => {
    setSelectedSize(e.target.value);
  };
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
      <div>
        <figure className="overflow-hidden rounded-lg">
          <img
            src={activeImage}
            alt="Product Preview"
            className="w-full h-[400px] object-cover border hover:scale-110 transition-transform duration-500 ease-in-out"
          />
        </figure>
        <div className="flex mt-4 gap-3">
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              className={`w-20 h-20 object-cover border rounded cursor-pointer ${
                activeImage === img ? "ring-2 ring-green-500" : ""
              }`}
              onClick={() => setActiveImage(img)}
            />
          ))}
        </div>
      </div>
      <ProductDetails
        product={product}
        handleSizeChange={handleSizeChange}
        selectedSize={selectedSize}
      />
    </div>
  );
};

export default SingleProductPage;
