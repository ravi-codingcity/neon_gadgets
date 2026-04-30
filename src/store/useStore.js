import { create } from "zustand";

const useStore = create((set, get) => ({
  // Cart
  cart: [],
  addToCart: (product, qty = 1) => {
    const cart = get().cart;
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      set({
        cart: cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        ),
      });
    } else {
      set({ cart: [...cart, { ...product, quantity: qty }] });
    }
  },
  removeFromCart: (id) => {
    set({ cart: get().cart.filter((item) => item.id !== id) });
  },
  updateQuantity: (id, quantity) => {
    if (quantity < 1) return;
    set({
      cart: get().cart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    });
  },
  clearCart: () => set({ cart: [] }),
  getCartTotal: () =>
    get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  getCartCount: () =>
    get().cart.reduce((sum, item) => sum + item.quantity, 0),

  // Wishlist
  wishlist: [],
  toggleWishlist: (productId) => {
    const wishlist = get().wishlist;
    if (wishlist.includes(productId)) {
      set({ wishlist: wishlist.filter((id) => id !== productId) });
    } else {
      set({ wishlist: [...wishlist, productId] });
    }
  },
  isInWishlist: (productId) => get().wishlist.includes(productId),

  // Search
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),

  // Theme
  isDark: true,
  toggleTheme: () => set({ isDark: !get().isDark }),
}));

export default useStore;
