import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineHeart, HiHeart, HiOutlineShoppingBag, HiStar } from "react-icons/hi";
import toast from "react-hot-toast";
import useStore from "../store/useStore";

export default function ProductCard({ product, index = 0 }) {
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isInWishlist = useStore((s) => s.isInWishlist(product.id));
  const [sparkles, setSparkles] = useState([]);
  const cardRef = useRef(null);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      style: { background: "#0c0c0c", color: "#fff", border: "1px solid rgba(0,240,255,0.2)" },
      iconTheme: { primary: "#00f0ff", secondary: "#000" },
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(isInWishlist ? "Removed from wishlist" : "Added to wishlist!", {
      style: { background: "#0c0c0c", color: "#fff", border: "1px solid rgba(255,0,255,0.2)" },
      iconTheme: { primary: "#ff00ff", secondary: "#000" },
    });
  };

  const handleMouseMove = (e) => {
    if (Math.random() > 0.7) {
      const rect = cardRef.current.getBoundingClientRect();
      const newSparkle = {
        id: Date.now() + Math.random(),
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      setSparkles((prev) => [...prev.slice(-4), newSparkle]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
      }, 600);
    }
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      className="relative group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative rounded-2xl bg-dark-card border border-white/[0.04] overflow-hidden transition-all duration-500 group-hover:border-neon-blue/20 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.08)] group-hover:-translate-y-1">
          {/* Sparkles */}
          {sparkles.map((s) => (
            <span
              key={s.id}
              className="absolute w-1 h-1 rounded-full bg-neon-blue pointer-events-none z-20"
              style={{
                left: s.x,
                top: s.y,
                boxShadow: "0 0 6px rgba(0,240,255,0.8)",
                animation: "sparkle 0.6s ease-out forwards",
              }}
            />
          ))}

          {/* Image */}
          <div className="relative aspect-square bg-dark-lighter overflow-hidden">
            <img
              src={product.images?.[0] || product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent opacity-60" />

            {/* Badge */}
            {product.badge && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-[0_0_12px_rgba(0,240,255,0.3)]">
                {product.badge}
              </span>
            )}

            {/* Wishlist button */}
            <button
              onClick={handleWishlist}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-black/60 z-10"
            >
              {isInWishlist ? (
                <HiHeart className="w-4 h-4 text-neon-pink" />
              ) : (
                <HiOutlineHeart className="w-4 h-4 text-gray-300" />
              )}
            </button>

            {/* Quick Add */}
            <motion.button
              onClick={handleAddToCart}
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ scale: 1.05 }}
              className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-neon-blue/90 to-neon-purple/90 backdrop-blur-sm text-sm font-semibold text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] z-10"
            >
              <HiOutlineShoppingBag className="w-4 h-4" />
              Add to Cart
            </motion.button>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">{product.brand}</p>
            <h3 className="text-sm font-semibold text-white mb-2 line-clamp-1 group-hover:text-neon-blue transition-colors duration-300">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <HiStar
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(product.rating) ? "text-neon-blue" : "text-gray-700"}`}
                />
              ))}
              <span className="text-[10px] text-gray-500 ml-1">({product.reviews})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xs text-gray-600 line-through">${product.originalPrice}</span>
                  <span className="text-[10px] font-semibold text-neon-green bg-neon-green/10 px-1.5 py-0.5 rounded-md">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
