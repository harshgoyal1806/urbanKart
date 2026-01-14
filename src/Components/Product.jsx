import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ShoppingContext } from "./context/ShoppingContext";

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, cartItems } = useContext(ShoppingContext);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <div>No Product Found</div>;
  }

  // Check if product is already in cart
  const isInCart = cartItems.some((item) => item.id === product.id);

  return (
    <div className="min-h-screen px-6 py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 p-8 bg-white shadow-lg rounded-2xl md:grid-cols-2">
          <div className="flex items-center justify-center bg-gray-100 rounded-xl">
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="object-contain w-full max-h-105"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold text-gray-800">
              {product.title}
            </h1>

            <p className="mt-4 leading-relaxed text-gray-600">
              {product.description}
            </p>

            <div className="mt-6">
              <span className="text-3xl font-semibold text-emerald-700">
                ${product.price}
              </span>
            </div>

            <div className="flex gap-4 mt-8">
              {isInCart ? (
                <button
                  className="px-4 py-2 text-white bg-gray-400 rounded-lg cursor-not-allowed"
                  disabled
                >
                  Already in Cart
                </button>
              ) : (
                <button
                  className="px-6 py-3 text-white transition rounded-lg bg-emerald-700 hover:bg-emerald-800"
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                >
                  Add to Cart
                </button>
              )}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
