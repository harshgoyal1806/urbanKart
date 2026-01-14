import { useContext } from "react";
import { ShoppingContext } from "./context/ShoppingContext";
import Loading from "./Loading";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { loading, products, addToCart, cartItems } =
    useContext(ShoppingContext);
  const navigate = useNavigate();

  if (loading) {
    return <Loading />;
  }
  if (products.length === 0) {
    return <div>No product Available</div>;
  }

  return (
    <div className="px-6 py-10 bg-gray-50">
      <h1 className="m-8 text-3xl text-center text-emerald-700">
        Our Products
      </h1>
      <div className="grid grid-cols-1 gap-6 mx-auto max-w-7xl sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => {
          const isInCart = cartItems.some((item) => item.id === product.id);
          return (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden transition bg-white shadow-sm rounded-xl hover:shadow-lg"
            >
              <div
                className="flex items-center justify-center h-48 bg-gray-100 cursor-pointer"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <img
                  src={product.images?.[0]}
                  alt={product.title}
                  className="object-contain h-full transition-transform hover:scale-105"
                />
              </div>

              <div className="flex flex-col flex-1 p-4 text-center">
                <h3 className="text-lg font-semibold line-clamp-2">
                  {product.title}
                </h3>

                <p className="mt-2 text-gray-600">${product.price}</p>

                <div className="flex justify-center gap-2 mt-2">
                  <button
                    disabled={isInCart}
                    onClick={() => {
                      addToCart(product.id);
                      navigate("/cart");
                    }}
                    className={`px-3 py-1 text-sm font-semibold text-white rounded-lg transition-colors ${
                      isInCart
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-emerald-700 hover:bg-emerald-800"
                    }`}
                  >
                    {isInCart ? "Added" : "Add to Cart"}
                  </button>

                  <button
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="px-3 py-1 text-sm font-semibold text-white transition-colors rounded-lg bg-emerald-500 hover:bg-emerald-600"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
