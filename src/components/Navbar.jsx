import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineShoppingBag, HiOutlineHeart, HiOutlineUser, HiOutlineSearch, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import useStore from "../store/useStore";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const cartCount = useStore((s) => s.getCartCount());
  const wishlist = useStore((s) => s.wishlist);
  const searchQuery = useStore((s) => s.searchQuery);
  const setSearchQuery = useStore((s) => s.setSearchQuery);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location]);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/deals", label: "Deals" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-strong shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-shadow duration-300">
              <span className="text-white font-black text-sm font-futuristic">NG</span>
            </div>
            <span className="text-xl font-bold font-futuristic bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
              NeonGadgets
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-300 group"
                >
                  <span className={isActive ? "text-neon-blue text-glow-blue" : "text-gray-400 group-hover:text-white"}>
                    {link.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-gradient-to-r from-neon-blue to-neon-purple rounded-full transition-all duration-300 ${
                      isActive ? "w-3/4 shadow-[0_0_8px_rgba(0,240,255,0.6)]" : "w-0 group-hover:w-1/2"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-gray-400 hover:text-neon-blue transition-colors duration-300">
              <HiOutlineSearch className="w-5 h-5" />
            </button>

            <Link to="/wishlist" className="relative p-2 text-gray-400 hover:text-neon-pink transition-colors duration-300 hidden sm:block">
              <HiOutlineHeart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-neon-pink rounded-full text-[10px] font-bold flex items-center justify-center text-white shadow-[0_0_8px_rgba(255,0,255,0.5)]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-neon-green transition-colors duration-300">
              <HiOutlineShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-neon-green rounded-full text-[10px] font-bold flex items-center justify-center text-black shadow-[0_0_8px_rgba(0,255,159,0.5)]">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link to="/login" className="p-2 text-gray-400 hover:text-neon-purple transition-colors duration-300 hidden sm:block">
              <HiOutlineUser className="w-5 h-5" />
            </Link>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-gray-400 hover:text-white lg:hidden">
              {mobileOpen ? <HiOutlineX className="w-5 h-5" /> : <HiOutlineMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-dark-card/95 backdrop-blur-2xl border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className="block text-gray-300 hover:text-neon-blue transition-colors py-2.5 px-3 rounded-xl hover:bg-white/5">
                  {link.label}
                </Link>
              ))}
              <Link to="/wishlist" className="block text-gray-300 hover:text-neon-pink transition-colors py-2.5 px-3 rounded-xl hover:bg-white/5 sm:hidden">
                Wishlist
              </Link>
              <Link to="/login" className="block text-gray-300 hover:text-neon-purple transition-colors py-2.5 px-3 rounded-xl hover:bg-white/5">
                Account
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
