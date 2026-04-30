import { motion } from "framer-motion";

export default function SectionHeading({ subtitle, title, description, align = "center" }) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`mb-12 ${alignClass}`}
    >
      {subtitle && (
        <span className="inline-block text-[10px] font-futuristic font-semibold tracking-[0.3em] uppercase text-neon-blue text-glow-blue mb-3">
          {subtitle}
        </span>
      )}
      {title && (
        <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-3">
          {title}
        </h2>
      )}
      {description && (
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
