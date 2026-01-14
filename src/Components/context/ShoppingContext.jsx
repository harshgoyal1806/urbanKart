import { Children, createContext, useState } from "react";

export const ShoppingContext = createContext(null);

export const ShoppingContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [originalProducts, setOriginalProducts] = useState([]); //for search functionality
  const [cartItems, setCartItems] = useState([]);
  const designData = [
    {
      id: 1,
      heading: "FREE",
      details: "SHOPPING",
      icon: "shopping",
    },
    {
      id: 2,
      heading: "NO COST",
      details: "EMI",
      icon: "emi",
    },
    {
      id: 3,
      heading: "50,000",
      details: "SATISFIED CUSTOMER",
      icon: "customers",
    },
    {
      id: 4,
      heading: "SECURE",
      details: "PAYMENTS",
      icon: "payment",
    },
    {
      id: 5,
      heading: "EASY",
      details: "RETURNS",
      icon: "returns",
    },
  ];
  const addToCart = (id) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === id);

      if (existingItem) {
        // increase quantity
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      const product = products.find((p) => p.id === id);

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    const newItems = cartItems.filter((product) => product.id !== id);
    setCartItems(newItems);
  };
  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await fetch("https://dummyjson.com/products?limit=100");
      const data = await result.json();
      console.log(data.products);
      setProducts(data.products);
      setOriginalProducts(data.products);
    } catch (error) {
      console.log("Error in fetching data");
      setProducts([]);
      setOriginalProducts([]);
    }
    setLoading(false);
  };
  const searchItem = (text) => {
    if (!text.trim()) {
      setProducts(originalProducts);
      return;
    }

    const filteredProducts = originalProducts.filter(
      (product) =>
        product.title?.toLowerCase().includes(text.toLowerCase()) ||
        product.description?.toLowerCase().includes(text.toLowerCase()) ||
        product.category?.toLowerCase().includes(text.toLowerCase()) ||
        product.brand?.toLowerCase().includes(text.toLowerCase())
    );

    setProducts(filteredProducts);
  };

  const value = {
    loading,
    setLoading,
    products,
    setProducts,
    fetchData,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    designData,
    searchItem,
  };
  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  );
};
