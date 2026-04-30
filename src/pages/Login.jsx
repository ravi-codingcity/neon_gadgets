import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";
import { FaGoogle, FaApple, FaGithub } from "react-icons/fa";
import Button from "../components/Button";
import SparkleEffect from "../components/SparkleEffect";
import NeonGrid from "../components/NeonGrid";

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-32">
      {/* Background */}
      <NeonGrid />
      <SparkleEffect count={25} className="opacity-40" />
      <div className="absolute top-1/3 -left-40 w-80 h-80 bg-neon-blue/6 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 -right-40 w-80 h-80 bg-neon-purple/6 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="rounded-3xl bg-dark-card/80 backdrop-blur-2xl border border-white/[0.04] p-8 relative overflow-hidden">
          {/* Top glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-neon-blue/40 to-transparent" />

          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.25)]">
                <span className="text-white font-black text-sm font-futuristic">NG</span>
              </div>
            </Link>
            <h1 className="text-2xl font-bold font-display text-white mb-1">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h1>
            <p className="text-sm text-gray-500">
              {isSignUp ? "Join the next-gen tech experience" : "Sign in to your account"}
            </p>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: FaGoogle, label: "Google" },
              { icon: FaApple, label: "Apple" },
              { icon: FaGithub, label: "GitHub" },
            ].map((provider) => (
              <button
                key={provider.label}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/[0.06] text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all duration-300 text-sm"
              >
                <provider.icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/[0.04]" />
            <span className="text-[10px] text-gray-600 uppercase tracking-wider">or continue with email</span>
            <div className="flex-1 h-px bg-white/[0.04]" />
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {isSignUp && (
              <div className="relative">
                <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Full name"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300"
                />
              </div>
            )}

            <div className="relative">
              <HiOutlineMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                placeholder="Email address"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300"
              />
            </div>

            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full pl-10 pr-12 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <HiOutlineEyeOff className="w-4 h-4" /> : <HiOutlineEye className="w-4 h-4" />}
              </button>
            </div>

            {!isSignUp && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5 rounded border-white/10 bg-white/5 accent-neon-blue" />
                  <span className="text-xs text-gray-500">Remember me</span>
                </label>
                <a href="#" className="text-xs text-neon-blue hover:underline">Forgot password?</a>
              </div>
            )}

            <Button variant="primary" size="lg" className="w-full" pulse>
              {isSignUp ? "Create Account" : "Sign In"}
            </Button>
          </form>

          {/* Toggle */}
          <p className="text-center text-xs text-gray-500 mt-6">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-neon-blue hover:underline font-medium"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
