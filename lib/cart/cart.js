// Get cart
export const getCart = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("shopping_cart")) || [];
  } catch {
    return [];
  }
};

// Save cart
export const saveCart = (cart) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("shopping_cart", JSON.stringify(cart));
  // Notify other components
  //   window.dispatchEvent(new Event("cartUpdated"));
};

// Add product
export const addToCart = (product, quantity = 1) => {
  const cart = getCart();
  const existingProduct = cart.find((item) => item._id === product._id);
  let updatedCart;
  if (existingProduct) {
    updatedCart = cart.map((item) =>
      item._id === product._id
        ? { ...item, quantity: item.quantity + quantity }
        : item,
    );
  } else {
    updatedCart = [
      ...cart,
      {
        ...product,
        quantity: 1,
      },
    ];
  }
  saveCart(updatedCart);
  return updatedCart;
};

// Remove product
export const removeFromCart = (productId) => {
  const cart = getCart();
  const updatedCart = cart.filter((item) => item._id !== productId);
  saveCart(updatedCart);
  return updatedCart;
};

// Update quantity
export const updateCartQuantity = (productId, quantity) => {
  const cart = getCart();
  const updatedCart = cart.map((item) =>
    item._id === productId
      ? { ...item, quantity: Math.max(1, quantity) }
      : item,
  );
  saveCart(updatedCart);
  return updatedCart;
};

// Clear cart
export const clearCart = () => {
  saveCart([]);
};
