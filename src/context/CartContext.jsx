import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem('kkart_cart');
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem('kkart_cart', JSON.stringify(cart));
  }, [cart]);

  // Calculate discounted price for a product
  const getDiscountedPrice = (product) => {
    if (product.discount > 0) {
      return parseFloat((product.price * (1 - product.discount / 100)).toFixed(2));
    }
    return parseFloat(product.price.toFixed(2));
  };

  // Add product to cart
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Update product quantity in cart
  const updateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculations
  const getSubtotal = () => {
    return parseFloat(
      cart.reduce((total, item) => total + getDiscountedPrice(item) * item.quantity, 0).toFixed(2)
    );
  };

  const getGST = () => {
    return parseFloat((getSubtotal() * 0.18).toFixed(2));
  };

  const getDeliveryCharge = () => {
    const subtotal = getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal > 500 ? 0 : 40;
  };

  const getGrandTotal = () => {
    return parseFloat((getSubtotal() + getGST() + getDeliveryCharge()).toFixed(2));
  };

  // Get total number of items in the cart
  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getDiscountedPrice,
        getSubtotal,
        getGST,
        getDeliveryCharge,
        getGrandTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
