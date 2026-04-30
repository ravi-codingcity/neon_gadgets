import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineAdjustments, HiOutlineX, HiStar } from "react-icons/hi";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import useStore from "../store/useStore";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setSelectedCategory(categoryParam || "All");
  }, [categoryParam]);
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchQuery = useStore((s) => s.searchQuery);

  const filtered = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }
    return result;
  }, [selectedCategory, sortBy, priceRange, searchQuery]);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Collection"
          title="All Products"
          description="Browse our complete range of premium tech gadgets"
        />

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/[0.06] text-sm text-gray-300 hover:border-neon-blue/30 transition-all duration-300"
            >
              <HiOutlineAdjustments className="w-4 h-4" />
              Filters
            </button>
            <span className="text-sm text-gray-500">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/5 border border-white/[0.06] rounded-xl px-4 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-neon-blue/30 cursor-pointer transition-all duration-300"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`${
              filtersOpen ? "fixed inset-0 z-50 bg-dark p-6 overflow-y-auto" : "hidden"
            } lg:block lg:relative lg:w-64 lg:shrink-0`}
          >
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <h3 className="text-lg font-bold text-white">Filters</h3>
                <button onClick={() => setFiltersOpen(false)} className="p-2 text-gray-300 hover:text-white">
                  <HiOutlineX className="w-5 h-5" />
                </button>
              </div>

              {/* Category filter */}
              <div className="mb-8">
                <h4 className="text-xs font-futuristic tracking-wider text-gray-500 uppercase mb-4">Category</h4>
                <div className="space-y-1.5">
                  {["All", ...categories.map((c) => c.name)].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setFiltersOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-300 ${
                        selectedCategory === cat
                          ? "bg-neon-blue/10 text-neon-blue border border-neon-blue/20"
                          : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div className="mb-8">
                <h4 className="text-xs font-futuristic tracking-wider text-gray-500 uppercase mb-4">Price Range</h4>
                <input
                  type="range"
                  min="0"
                  max="3000"
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full accent-neon-blue"
                />
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              {/* Quick filters */}
              <div>
                <h4 className="text-xs font-futuristic tracking-wider text-gray-500 uppercase mb-4">Quick Filters</h4>
                <div className="space-y-2">
                  {[
                    { label: "On Sale", icon: "🏷️" },
                    { label: "Best Sellers", icon: "🔥" },
                    { label: "New Arrivals", icon: "✨" },
                  ].map((f) => (
                    <button
                      key={f.label}
                      className="w-full text-left flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 border border-transparent"
                    >
                      <span>{f.icon}</span> {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {filtered.length > 0 ? (
                <motion.div
                  key={selectedCategory + sortBy}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {filtered.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <p className="text-5xl mb-4">🔍</p>
                  <h3 className="text-xl font-bold text-white mb-2">No products found</h3>
                  <p className="text-sm text-gray-500">Try adjusting your filters or search terms.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
