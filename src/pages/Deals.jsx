import { useMemo } from "react";
import { motion } from "framer-motion";
import { HiOutlineLightningBolt, HiOutlineClock, HiOutlineTag } from "react-icons/hi";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import NeonGrid from "../components/NeonGrid";
import SparkleEffect from "../components/SparkleEffect";

export default function Deals() {
  const deals = useMemo(
    () =>
      products
        .filter((p) => p.originalPrice && p.originalPrice > p.price)
        .map((p) => ({
          ...p,
          discount: Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100),
        }))
        .sort((a, b) => b.discount - a.discount),
    []
  );

  const topDeal = deals[0];
  const otherDeals = deals.slice(1);

  const perks = [
    { icon: HiOutlineLightningBolt, title: "Flash Sales", desc: "Limited-time drops every week" },
    { icon: HiOutlineClock, title: "Early Access", desc: "Members see deals 24h early" },
    { icon: HiOutlineTag, title: "Price Match", desc: "We match any competitor price" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero Banner */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <NeonGrid />
        <SparkleEffect count={30} />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-neon-pink/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-neon-blue/8 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-xs font-semibold tracking-wider uppercase mb-6">
              <HiOutlineLightningBolt className="w-3.5 h-3.5" />
              Hot Deals
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-4">
              Unmissable{" "}
              <span className="bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue bg-clip-text text-transparent">
                Savings
              </span>
            </h1>
            <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto">
              Score massive discounts on premium tech. These deals won't last forever.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks Bar */}
      <section className="relative border-y border-white/5 bg-dark-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {perks.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-neon-pink/10 border border-neon-pink/20 flex items-center justify-center shrink-0">
                  <p.icon className="w-5 h-5 text-neon-pink" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{p.title}</h4>
                  <p className="text-xs text-gray-500">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Deal */}
      {topDeal && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading subtitle="Deal of the Week" title="Biggest Discount" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-neon-pink/20 bg-dark-card/80 backdrop-blur-sm overflow-hidden p-6 md:p-10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 via-transparent to-neon-purple/5" />
              <div className="relative grid md:grid-cols-2 gap-8 items-center">
                <div className="flex justify-center">
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-pink/10 to-neon-purple/10 blur-2xl" />
                    <img
                      src={topDeal.images[0]}
                      alt={topDeal.name}
                      loading="lazy"
                      className="relative w-full h-full object-cover rounded-2xl"
                    />
                    <div className="absolute -top-2 -right-2 w-16 h-16 rounded-full bg-neon-pink flex items-center justify-center shadow-[0_0_25px_rgba(255,0,255,0.4)]">
                      <span className="text-white font-bold text-sm">-{topDeal.discount}%</span>
                    </div>
                  </div>
                </div>
                <div>
                  <span className="text-xs font-futuristic text-neon-pink tracking-widest uppercase">
                    {topDeal.brand}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold font-display text-white mt-2 mb-3">
                    {topDeal.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {topDeal.description}
                  </p>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-3xl font-bold text-neon-green">${topDeal.price}</span>
                    <span className="text-lg text-gray-600 line-through">${topDeal.originalPrice}</span>
                    <span className="text-sm font-semibold text-neon-pink">
                      Save ${topDeal.originalPrice - topDeal.price}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* All Deals Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="All Deals"
            title="More Great Offers"
            description="Every product below is on sale — grab them before they're gone"
          />
          {otherDeals.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {otherDeals.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-sm py-12">
              No other deals available right now. Check back soon!
            </p>
          )}
        </div>
      </section>
    </motion.div>
  );
}
