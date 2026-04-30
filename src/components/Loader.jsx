import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-dark">
      <div className="flex flex-col items-center gap-6">
        {/* Animated rings */}
        <div className="relative w-16 h-16">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-neon-blue shadow-[0_0_15px_rgba(0,240,255,0.3)]"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 rounded-full border-2 border-transparent border-t-neon-purple shadow-[0_0_15px_rgba(139,92,246,0.3)]"
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 rounded-full border-2 border-transparent border-t-neon-pink shadow-[0_0_15px_rgba(255,0,255,0.3)]"
          />
        </div>
        <motion.p
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xs font-futuristic tracking-[0.3em] text-gray-500 uppercase"
        >
          Loading
        </motion.p>
      </div>
    </div>
  );
}
