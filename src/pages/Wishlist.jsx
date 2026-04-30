import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineHeart, HiOutlineArrowRight } from "react-icons/hi";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import Button from "../components/Button";
import useStore from "../store/useStore";

export default function Wishlist() {
  const wishlist = useStore((s) => s.wishlist);
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/[0.04] flex items-center justify-center mx-auto mb-6">
            <HiOutlineHeart className="w-10 h-10 text-gray-600" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white mb-2">Your wishlist is empty</h2>
          <p className="text-sm text-gray-500 mb-8">Save your favorite products here for later.</p>
          <Link to="/shop">
            <Button variant="pink" size="lg">
              Browse Products <HiOutlineArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-[10px] font-futuristic tracking-[0.3em] text-neon-pink uppercase">Saved</span>
          <h1 className="text-3xl font-bold font-display text-white">Your Wishlist</h1>
          <p className="text-sm text-gray-500 mt-1">{wishlistProducts.length} item{wishlistProducts.length !== 1 ? "s" : ""} saved</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
