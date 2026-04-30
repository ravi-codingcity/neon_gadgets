import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineTrash, HiMinus, HiPlus, HiOutlineShoppingBag, HiOutlineArrowRight } from "react-icons/hi";
import useStore from "../store/useStore";
import Button from "../components/Button";

export default function Cart() {
  const cart = useStore((s) => s.cart);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const clearCart = useStore((s) => s.clearCart);
  const total = useStore((s) => s.getCartTotal());

  const shipping = total >= 99 ? 0 : 9.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/[0.04] flex items-center justify-center mx-auto mb-6">
            <HiOutlineShoppingBag className="w-10 h-10 text-gray-600" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white mb-2">Your cart is empty</h2>
          <p className="text-sm text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/shop">
            <Button variant="primary" size="lg">
              Start Shopping <HiOutlineArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-[10px] font-futuristic tracking-[0.3em] text-neon-blue uppercase">Shopping</span>
            <h1 className="text-3xl font-bold font-display text-white">Your Cart</h1>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-gray-500 hover:text-red-400 transition-colors"
          >
            Clear All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-4 p-4 rounded-2xl bg-dark-card border border-white/[0.04] hover:border-white/[0.08] transition-all duration-300"
              >
                {/* Image */}
                <Link to={`/product/${item.id}`} className="shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-dark-lighter border border-white/[0.04]">
                    <img
                      src={item.images?.[0] || item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] text-gray-600 uppercase tracking-wider">{item.brand}</p>
                      <Link to={`/product/${item.id}`}>
                        <h3 className="text-sm font-semibold text-white hover:text-neon-blue transition-colors truncate">
                          {item.name}
                        </h3>
                      </Link>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-gray-600 hover:text-red-400 transition-colors shrink-0"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div className="flex items-center border border-white/[0.06] rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <HiMinus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-white text-xs font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <HiPlus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-[10px] text-gray-600">${item.price} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-28 h-fit">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-dark-card border border-white/[0.04] p-6 relative overflow-hidden"
            >
              {/* Subtle glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />

              <h3 className="text-sm font-futuristic tracking-wider text-gray-400 uppercase mb-6">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-white font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className={shipping === 0 ? "text-neon-green font-medium" : "text-white font-medium"}>
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax (8%)</span>
                  <span className="text-white font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-white/[0.04] my-3" />
                <div className="flex justify-between">
                  <span className="text-sm font-semibold text-white">Total</span>
                  <span className="text-xl font-bold text-white">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <Button variant="primary" size="lg" className="w-full" pulse>
                Checkout
              </Button>

              {total < 99 && (
                <p className="text-[10px] text-gray-600 text-center mt-4">
                  Add ${(99 - total).toFixed(2)} more for free shipping
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
