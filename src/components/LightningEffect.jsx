import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LightningEffect({ interval = 6000, className = "" }) {
  const [flashes, setFlashes] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    const trigger = () => {
      const id = ++idRef.current;
      const flash = {
        id,
        x: Math.random() * 100,
        y: Math.random() * 40,
        width: Math.random() * 30 + 10,
        height: Math.random() * 20 + 5,
        color: ["#00f0ff", "#8b5cf6", "#ff00ff"][Math.floor(Math.random() * 3)],
      };
      setFlashes((prev) => [...prev, flash]);
      setTimeout(() => {
        setFlashes((prev) => prev.filter((f) => f.id !== id));
      }, 300);
    };

    const timer = setInterval(() => {
      trigger();
      setTimeout(trigger, 150 + Math.random() * 200);
    }, interval + Math.random() * 3000);

    return () => clearInterval(timer);
  }, [interval]);

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      <AnimatePresence>
        {flashes.map((flash) => (
          <motion.div
            key={flash.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0, 0.4, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute rounded-full"
            style={{
              left: `${flash.x}%`,
              top: `${flash.y}%`,
              width: `${flash.width}%`,
              height: `${flash.height}%`,
              background: `radial-gradient(ellipse, ${flash.color}15, transparent 70%)`,
              filter: "blur(30px)",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
