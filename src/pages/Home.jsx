import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  HiOutlineArrowRight,
  HiOutlineShieldCheck,
  HiOutlineTruck,
  HiOutlineRefresh,
  HiStar,
  HiOutlineLightningBolt,
} from "react-icons/hi";
import { products, categories, testimonials } from "../data/products";
import { heroImage, img7 } from "../assets";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import SparkleEffect from "../components/SparkleEffect";
import LightningEffect from "../components/LightningEffect";
import NeonGrid from "../components/NeonGrid";

const featured = products.slice(0, 8);

const features = [
  { icon: HiOutlineTruck, label: "Free Shipping", desc: "Orders over $99" },
  { icon: HiOutlineShieldCheck, label: "2-Year Warranty", desc: "Full coverage" },
  { icon: HiOutlineRefresh, label: "Easy Returns", desc: "30-day policy" },
  { icon: HiOutlineLightningBolt, label: "Fast Delivery", desc: "Same-day dispatch" },
];

const hoverBorderMap = {
  "neon-blue": "hover:border-neon-blue/25 hover:shadow-[0_0_25px_rgba(0,240,255,0.08)]",
  "neon-purple": "hover:border-neon-purple/25 hover:shadow-[0_0_25px_rgba(139,92,246,0.08)]",
  "neon-green": "hover:border-neon-green/25 hover:shadow-[0_0_25px_rgba(0,255,159,0.08)]",
  "neon-pink": "hover:border-neon-pink/25 hover:shadow-[0_0_25px_rgba(255,0,255,0.08)]",
};

const textColorMap = {
  "neon-blue": "group-hover:text-neon-blue",
  "neon-purple": "group-hover:text-neon-purple",
  "neon-green": "group-hover:text-neon-green",
  "neon-pink": "group-hover:text-neon-pink",
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background layers */}
        <NeonGrid />
        <SparkleEffect count={50} />
        <LightningEffect interval={5000} />

        {/* Gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-neon-blue/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-neon-purple/8 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-pink/5 rounded-full blur-[150px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-xs font-futuristic tracking-wider mb-6"
              >
                <HiOutlineLightningBolt className="w-3 h-3" />
                NEXT-GEN TECH — 2026
              </motion.span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-display leading-[1.1] mb-6">
                <span className="text-white">The Future </span>
                <br />
                <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                  Is Now.
                </span>
              </h1>

              <p className="text-gray-400 text-base lg:text-lg max-w-md leading-relaxed mb-8">
                Discover premium electronics crafted for the next generation. Where innovation meets elegance.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link to="/shop">
                  <Button variant="primary" size="lg" pulse>
                    Explore Collection <HiOutlineArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/shop?category=Gaming">
                  <Button variant="secondary" size="lg">
                    Gaming Gear
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8">
                {[
                  { value: "50K+", label: "Happy Customers" },
                  { value: "4.9", label: "Average Rating" },
                  { value: "200+", label: "Products" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl font-bold text-white font-futuristic">{stat.value}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Hero Product */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* Glow ring */}
                <div className="absolute inset-0 -m-8 rounded-full bg-gradient-to-br from-neon-blue/20 via-neon-purple/10 to-neon-pink/20 blur-[60px]" />
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                  <img
                    src={heroImage}
                    alt="Premium Gadget"
                    loading="eager"
                    className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(0,240,255,0.25)]"
                  />
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-2xl glass-strong shadow-[0_0_20px_rgba(0,240,255,0.15)]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                    <HiStar className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Top Rated</p>
                    <p className="text-[10px] text-gray-400">4.9 / 5 Stars</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES BAR ========== */}
      <section className="relative border-y border-white/5 bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 px-4 py-3"
              >
                <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-neon-blue" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{f.label}</p>
                  <p className="text-[11px] text-gray-500">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CATEGORIES ========== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Browse"
            title="Shop by Category"
            description="Find exactly what you need from our curated collections"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/shop?category=${cat.name}`}
                  className={`group block p-6 rounded-2xl bg-dark-card border border-white/[0.04] ${hoverBorderMap[cat.color] || ""} transition-all duration-500 text-center`}
                >
                  <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
                  <h3 className={`font-semibold text-white text-sm mb-1 transition-colors duration-300 ${textColorMap[cat.color] || ""}`}>
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-600">{cat.count} products</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-card/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <SectionHeading
              subtitle="Featured"
              title="Trending Gadgets"
              description="Our most popular products loved by tech enthusiasts"
              align="left"
            />
            <Link to="/shop" className="hidden md:block">
              <Button variant="secondary" size="sm">
                View All <HiOutlineArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center md:hidden">
            <Link to="/shop">
              <Button variant="secondary">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== PROMO BANNER ========== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl"
          >
            {/* BG */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/15 via-neon-purple/10 to-neon-pink/15 gradient-animate" />
            <NeonGrid className="opacity-50" />

            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center p-8 md:p-14">
              <div>
                <span className="inline-block px-3 py-1 rounded-lg bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-[10px] font-futuristic tracking-wider mb-4">
                  LIMITED DROP
                </span>
                <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
                  Orion VR Nexus
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                  Enter hyperreality. 4K per-eye, 120Hz, full 6DOF tracking. The most immersive VR headset ever created.
                </p>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl font-bold text-white">$599</span>
                  <span className="text-lg text-gray-500 line-through">$799</span>
                  <span className="px-2 py-1 rounded-lg bg-neon-green/10 text-neon-green text-xs font-bold">
                    25% OFF
                  </span>
                </div>
                <Link to="/product/10">
                  <Button variant="pink" size="lg">
                    Shop Now <HiOutlineArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
              <div className="flex justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="absolute inset-0 -m-6 bg-neon-purple/15 rounded-full blur-[60px]" />
                  <img
                    src={img7}
                    alt="Featured Gadget"
                    loading="lazy"
                    className="relative w-64 h-64 md:w-72 md:h-72 object-cover rounded-3xl border border-white/10 shadow-[0_0_40px_rgba(139,92,246,0.15)]"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-card/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Reviews"
            title="What Our Customers Say"
            description="Trusted by thousands of tech enthusiasts worldwide"
          />
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="p-6 rounded-2xl bg-dark-card border border-white/[0.04] h-full hover:border-white/10 transition-all duration-500">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <HiStar
                        key={i}
                        className={`w-3.5 h-3.5 ${i < t.rating ? "text-neon-blue" : "text-gray-700"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-white/10"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-[11px] text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ========== NEWSLETTER ========== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl p-8 md:p-14 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/8 via-neon-purple/5 to-neon-pink/8" />
            <div className="absolute inset-0 border border-white/[0.04] rounded-3xl pointer-events-none" />
            <SparkleEffect count={20} className="opacity-50" />

            <div className="relative z-10">
              <span className="inline-block text-[10px] font-futuristic tracking-[0.3em] text-neon-blue mb-4">NEWSLETTER</span>
              <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-3">
                Stay Ahead of the Curve
              </h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto mb-8">
                Get exclusive drops, early access, and insider tech news delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 rounded-2xl bg-white/5 border border-white/[0.06] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300"
                />
                <Button variant="primary" size="md">
                  Subscribe
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
