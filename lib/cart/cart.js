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
};

// Add product
export const addToCart = (product, quantity = 1) => {
  if (!product) {
    console.log("Not product get at cart");
    return;
  }
  const cart = getCart();
  const existingProduct = cart.find((item) => item.id === product.id);
  let updatedCart;
  if (existingProduct) {
    updatedCart = cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item,
    );
  } else {
    updatedCart = [
      ...cart,
      {
        ...product,
        quantity: quantity,
      },
    ];
  }
  saveCart(updatedCart);
  return updatedCart;
};

// Remove product
export const removeFromCart = (productId) => {
  if (!productId) {
    console.log("Not productId get at cart");
    return;
  }
  const cart = getCart();
  const updatedCart = cart.filter((item) => item.id !== productId);
  saveCart(updatedCart);
  return updatedCart;
};

// Update quantity
export const updateCartQuantity = (productId, quantity) => {
  if (!productId) {
    console.log("Not productId get at cart");
    return;
  }
  const cart = getCart();
  const updatedCart = cart.map((item) =>
    item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
  );
  saveCart(updatedCart);
  return updatedCart;
};

// Clear cart
export const clearCart = () => {
  saveCart([]);
};
