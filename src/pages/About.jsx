import { motion } from "framer-motion";
import {
  HiOutlineLightningBolt,
  HiOutlineGlobe,
  HiOutlineShieldCheck,
  HiOutlineHeart,
  HiOutlineChip,
  HiOutlineStar,
} from "react-icons/hi";
import SectionHeading from "../components/SectionHeading";
import NeonGrid from "../components/NeonGrid";
import SparkleEffect from "../components/SparkleEffect";
import { img6 } from "../assets";

const stats = [
  { value: "50K+", label: "Happy Customers" },
  { value: "200+", label: "Premium Products" },
  { value: "30+", label: "Countries Served" },
  { value: "4.9", label: "Average Rating" },
];

const values = [
  {
    icon: HiOutlineLightningBolt,
    title: "Innovation First",
    desc: "We curate only cutting-edge tech that pushes boundaries and redefines everyday experiences.",
    color: "neon-blue",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Quality Guaranteed",
    desc: "Every product undergoes 50+ point quality checks before earning the NeonGadgets seal.",
    color: "neon-green",
  },
  {
    icon: HiOutlineGlobe,
    title: "Global Reach",
    desc: "Premium tech delivered to your doorstep — fast, reliable, and planet-friendly shipping.",
    color: "neon-purple",
  },
  {
    icon: HiOutlineHeart,
    title: "Customer Obsessed",
    desc: "24/7 support, hassle-free returns, and a community that has our back — and we have yours.",
    color: "neon-pink",
  },
];

const colorMap = {
  "neon-blue": {
    bg: "bg-neon-blue/10",
    border: "border-neon-blue/20",
    text: "text-neon-blue",
    glow: "shadow-[0_0_20px_rgba(0,240,255,0.15)]",
  },
  "neon-green": {
    bg: "bg-neon-green/10",
    border: "border-neon-green/20",
    text: "text-neon-green",
    glow: "shadow-[0_0_20px_rgba(0,255,159,0.15)]",
  },
  "neon-purple": {
    bg: "bg-neon-purple/10",
    border: "border-neon-purple/20",
    text: "text-neon-purple",
    glow: "shadow-[0_0_20px_rgba(139,92,246,0.15)]",
  },
  "neon-pink": {
    bg: "bg-neon-pink/10",
    border: "border-neon-pink/20",
    text: "text-neon-pink",
    glow: "shadow-[0_0_20px_rgba(255,0,255,0.15)]",
  },
};

const team = [
  {
    name: "Alex Chen",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Maria Santos",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "David Kim",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Priya Patel",
    role: "Head of Product",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
  },
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <NeonGrid />
        <SparkleEffect count={25} />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-neon-purple/8 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 -left-40 w-80 h-80 bg-neon-blue/8 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-xs font-semibold tracking-wider uppercase mb-6">
              <HiOutlineStar className="w-3.5 h-3.5" />
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-5">
              Redefining{" "}
              <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                Tech Culture
              </span>
            </h1>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              NeonGadgets was born from a simple belief: everyone deserves access to
              premium, beautifully designed technology. We bridge the gap between
              cutting-edge innovation and everyday life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative border-y border-white/5 bg-dark-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold font-futuristic bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 tracking-wide uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-futuristic font-semibold tracking-[0.3em] uppercase text-neon-blue text-glow-blue mb-3 block">
                Our Mission
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-5">
                Technology That Inspires
              </h2>
              <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <p>
                  We started in a small garage in 2020 with one question: why is great
                  tech so hard to find? Big-box stores bury the gems, and online shopping
                  feels overwhelming.
                </p>
                <p>
                  So we built NeonGadgets — a curated destination where every product is
                  handpicked, rigorously tested, and backed by real people who use the
                  tech daily. No filler, no compromise.
                </p>
                <p>
                  Today, we serve customers in 30+ countries and partner with the world's
                  most innovative brands to deliver tech that doesn't just work — it
                  inspires.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-neon-purple/5 to-transparent rounded-2xl blur-xl" />
              <img
                src={img6}
                alt="Tech workspace"
                loading="lazy"
                className="relative rounded-2xl border border-white/10 shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="What Drives Us"
            title="Our Core Values"
            description="The principles that guide every decision we make"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const c = colorMap[v.color];
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`rounded-2xl border border-white/5 bg-dark-card/60 backdrop-blur-sm p-6 hover:${c.border} transition-all duration-300 group`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mb-4 group-hover:${c.glow} transition-shadow duration-300`}
                  >
                    <v.icon className={`w-6 h-6 ${c.text}`} />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{v.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="The Team"
            title="Meet the Crew"
            description="The people behind the pixels and products"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative mb-4 overflow-hidden rounded-2xl border border-white/5 group-hover:border-neon-purple/20 transition-all duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />
                </div>
                <h4 className="text-sm font-semibold text-white">{member.name}</h4>
                <p className="text-xs text-gray-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 via-neon-purple/5 to-neon-pink/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <HiOutlineChip className="w-10 h-10 text-neon-purple mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
              Ready to Explore?
            </h2>
            <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
              Discover our full range of premium gadgets and find the tech that fits your world.
            </p>
            <a
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold text-sm shadow-[0_0_25px_rgba(0,240,255,0.25)] hover:shadow-[0_0_40px_rgba(0,240,255,0.4)] transition-all duration-300"
            >
              Browse Products
            </a>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
