import { Link } from "react-router-dom";
import { FaTwitter, FaInstagram, FaYoutube, FaDiscord } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const footerLinks = {
  Shop: [
    { label: "All Products", to: "/shop" },
    { label: "Audio", to: "/shop?category=Audio" },
    { label: "Gaming", to: "/shop?category=Gaming" },
    { label: "Wearables", to: "/shop?category=Wearables" },
    { label: "Drones", to: "/shop?category=Drones" },
  ],
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Deals", to: "/deals" },
    { label: "Wishlist", to: "/wishlist" },
    { label: "Account", to: "/login" },
  ],
  Support: [
    { label: "Contact Us", to: "/contact" },
    { label: "Help Center", to: "/contact" },
    { label: "Returns", to: "/contact" },
    { label: "Warranty", to: "/contact" },
  ],
};

const socials = [
  { icon: FaTwitter, href: "#", label: "Twitter", color: "hover:text-neon-blue" },
  { icon: FaInstagram, href: "#", label: "Instagram", color: "hover:text-neon-pink" },
  { icon: FaYoutube, href: "#", label: "YouTube", color: "hover:text-neon-purple" },
  { icon: FaDiscord, href: "#", label: "Discord", color: "hover:text-neon-green" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-neon-blue/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.25)]">
                <span className="text-white font-black text-sm font-futuristic">NG</span>
              </div>
              <span className="text-xl font-bold font-futuristic bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                NeonGadgets
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">
              Premium electronics and futuristic gadgets. Elevate your tech experience with cutting-edge innovation.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className={`w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 ${s.color} transition-all duration-300 hover:border-white/10 hover:bg-white/10`}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4 font-display">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/5 pt-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-semibold text-white mb-1">Stay in the loop</h4>
              <p className="text-xs text-gray-500">Get notified about new products and exclusive drops.</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/30 focus:shadow-[0_0_15px_rgba(0,240,255,0.06)] transition-all duration-300"
                />
              </div>
              <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-sm font-semibold text-white shadow-[0_0_15px_rgba(0,240,255,0.2)] hover:shadow-[0_0_25px_rgba(0,240,255,0.35)] transition-all duration-300 shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} NeonGadgets. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
