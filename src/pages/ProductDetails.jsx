import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiStar,
  HiOutlineHeart,
  HiHeart,
  HiOutlineShoppingBag,
  HiMinus,
  HiPlus,
  HiChevronRight,
} from "react-icons/hi";
import toast from "react-hot-toast";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Button from "../components/Button";
import useStore from "../store/useStore";
import SparkleEffect from "../components/SparkleEffect";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [imageHover, setImageHover] = useState(false);

  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isInWishlist = useStore((s) => s.isInWishlist(product?.id));

  if (!product) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-2xl font-bold text-white mb-2">Product Not Found</h2>
        <Link to="/shop" className="text-neon-blue hover:underline text-sm">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`, {
      style: { background: "#0c0c0c", color: "#fff", border: "1px solid rgba(0,240,255,0.2)" },
      iconTheme: { primary: "#00f0ff", secondary: "#000" },
    });
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);
    toast.success(isInWishlist ? "Removed from wishlist" : "Added to wishlist!", {
      style: { background: "#0c0c0c", color: "#fff", border: "1px solid rgba(255,0,255,0.2)" },
      iconTheme: { primary: "#ff00ff", secondary: "#000" },
    });
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-300 transition-colors">Home</Link>
          <HiChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-gray-300 transition-colors">Shop</Link>
          <HiChevronRight className="w-3 h-3" />
          <Link to={`/shop?category=${product.category}`} className="hover:text-gray-300 transition-colors">{product.category}</Link>
          <HiChevronRight className="w-3 h-3" />
          <span className="text-gray-400">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div
              className="relative aspect-square rounded-3xl overflow-hidden bg-dark-card border border-white/[0.04] mb-4"
              onMouseEnter={() => setImageHover(true)}
              onMouseLeave={() => setImageHover(false)}
            >
              <SparkleEffect count={12} className="opacity-30" />
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                loading="lazy"
                className={`w-full h-full object-cover transition-transform duration-700 ${imageHover ? "scale-110" : "scale-100"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent opacity-30" />
              {/* Glow frame */}
              <div className="absolute inset-0 rounded-3xl border border-neon-blue/10 pointer-events-none" />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    selectedImage === i
                      ? "border-neon-blue/50 shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                      : "border-white/[0.04] hover:border-white/10"
                  }`}
                >
                  <img src={img} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-[10px] font-futuristic tracking-[0.3em] uppercase text-neon-blue mb-2">{product.brand}</p>
            <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <HiStar
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-neon-blue" : "text-gray-700"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-400">{product.rating}</span>
              <span className="text-xs text-gray-600">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-white">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                  <span className="px-2.5 py-1 rounded-lg bg-neon-green/10 text-neon-green text-xs font-bold">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-8">{product.description}</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm text-gray-400">Quantity</span>
              <div className="flex items-center border border-white/[0.06] rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <HiMinus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-white font-semibold text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2.5 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <HiPlus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <Button variant="primary" size="lg" onClick={handleAddToCart} className="flex-1">
                <HiOutlineShoppingBag className="w-5 h-5" />
                Add to Cart — ${(product.price * quantity).toFixed(2)}
              </Button>
              <button
                onClick={handleWishlist}
                className={`px-4 py-3 rounded-2xl border transition-all duration-300 ${
                  isInWishlist
                    ? "bg-neon-pink/10 border-neon-pink/30 text-neon-pink"
                    : "border-white/[0.06] text-gray-400 hover:text-neon-pink hover:border-neon-pink/20"
                }`}
              >
                {isInWishlist ? <HiHeart className="w-5 h-5" /> : <HiOutlineHeart className="w-5 h-5" />}
              </button>
            </div>

            {/* Specs */}
            {product.specs && (
              <div className="rounded-2xl bg-dark-card border border-white/[0.04] overflow-hidden">
                <h4 className="px-5 py-3 text-xs font-futuristic tracking-wider text-gray-500 uppercase border-b border-white/[0.04]">
                  Specifications
                </h4>
                <div className="divide-y divide-white/[0.03]">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between px-5 py-3">
                      <span className="text-sm text-gray-500">{key}</span>
                      <span className="text-sm text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h3 className="text-xl font-bold font-display text-white mb-8">Related Products</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
