import React, { useContext } from "react";
import { ShoppingContext } from "./context/ShoppingContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, setCartItems, removeFromCart } = useContext(ShoppingContext);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const increaseCount = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseCount = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h1 className="text-2xl font-semibold text-gray-700">
          Your cart is empty 🛒
        </h1>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 mt-6 text-white transition rounded-lg bg-emerald-700 hover:bg-emerald-800"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h1 className="mb-8 text-3xl font-bold text-gray-800">Shopping Cart</h1>

        <div className="space-y-6">
          {cartItems.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-6 p-4 bg-white shadow-sm rounded-xl"
            >
              <div className="flex items-center justify-center w-24 h-24 bg-gray-100 rounded-lg">
                <img
                  src={product.images?.[0]}
                  alt={product.title}
                  className="object-contain h-full"
                />
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {product.title}
                </h3>
                <p className="mt-1 text-gray-500">${product?.price}</p>
                <p className="mt-1 text-gray-500">
                  quantity : {product.quantity}
                </p>
              </div>
              <div className="flex-1">
                <button
                  className="block w-8 h-8 text-sm font-semibold text-white transition-colors rounded-full bg-emerald-400 hover:bg-emerald-500"
                  onClick={() => increaseCount(product.id)}
                >
                  +
                </button>
                <button
                  className="w-8 h-8 mt-1 text-sm font-semibold text-gray-500 transition-colors bg-gray-200 rounded-full hover:bg-gray-300"
                  onClick={() => decreaseCount(product.id)}
                >
                  -
                </button>
              </div>

              <button
                onClick={() => removeFromCart(product.id)}
                className="px-4 py-2 text-sm text-white transition bg-red-500 rounded-lg hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-end gap-4 pt-8 mt-10 border-t">
          <p className="text-xl font-semibold text-gray-800">
            Total:{" "}
            <span className="text-emerald-700">${totalPrice.toFixed(3)}</span>
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 border rounded-lg border-emerald-700 text-emerald-700 hover:bg-emerald-50"
            >
              Continue Shopping
            </button>

            <button className="px-6 py-3 text-white transition rounded-lg bg-emerald-700 hover:bg-emerald-800">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
