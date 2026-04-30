import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_35px_rgba(0,240,255,0.4)]",
  secondary:
    "bg-white/5 border border-white/10 text-gray-200 hover:border-neon-blue/30 hover:text-white hover:bg-white/10",
  green:
    "bg-gradient-to-r from-neon-green to-emerald-500 text-black shadow-[0_0_20px_rgba(0,255,159,0.2)] hover:shadow-[0_0_35px_rgba(0,255,159,0.4)]",
  pink:
    "bg-gradient-to-r from-neon-pink to-neon-purple text-white shadow-[0_0_20px_rgba(255,0,255,0.2)] hover:shadow-[0_0_35px_rgba(255,0,255,0.4)]",
  ghost:
    "bg-transparent text-gray-400 hover:text-white hover:bg-white/5",
};

const sizes = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-6 py-2.5 text-sm gap-2",
  lg: "px-8 py-3.5 text-base gap-2.5",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  pulse = false,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 cursor-pointer ${variants[variant]} ${sizes[size]} ${pulse ? "neon-pulse" : ""} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
