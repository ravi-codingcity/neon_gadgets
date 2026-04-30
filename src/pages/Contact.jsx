import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiOutlineChat,
} from "react-icons/hi";
import toast from "react-hot-toast";
import SectionHeading from "../components/SectionHeading";
import NeonGrid from "../components/NeonGrid";
import SparkleEffect from "../components/SparkleEffect";
import Button from "../components/Button";

const contactInfo = [
  {
    icon: HiOutlineMail,
    label: "Email Us",
    value: "hello@neongadgets.com",
    color: "neon-blue",
  },
  {
    icon: HiOutlinePhone,
    label: "Call Us",
    value: "+1 (555) 234-5678",
    color: "neon-green",
  },
  {
    icon: HiOutlineLocationMarker,
    label: "Visit Us",
    value: "123 Innovation Drive, San Francisco, CA 94107",
    color: "neon-purple",
  },
  {
    icon: HiOutlineClock,
    label: "Working Hours",
    value: "Mon – Fri: 9 AM – 6 PM PST",
    color: "neon-pink",
  },
];

const infoColorMap = {
  "neon-blue": {
    bg: "bg-neon-blue/10",
    border: "border-neon-blue/20",
    text: "text-neon-blue",
  },
  "neon-green": {
    bg: "bg-neon-green/10",
    border: "border-neon-green/20",
    text: "text-neon-green",
  },
  "neon-purple": {
    bg: "bg-neon-purple/10",
    border: "border-neon-purple/20",
    text: "text-neon-purple",
  },
  "neon-pink": {
    bg: "bg-neon-pink/10",
    border: "border-neon-pink/20",
    text: "text-neon-pink",
  },
};

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Standard shipping takes 3-5 business days. Express delivery is available for 1-2 day shipping.",
  },
  {
    q: "What is your return policy?",
    a: "We offer hassle-free returns within 30 days of purchase. Items must be in original condition.",
  },
  {
    q: "Do you offer international shipping?",
    a: "Yes! We deliver to 30+ countries worldwide. International orders typically arrive within 7-14 days.",
  },
  {
    q: "How can I track my order?",
    a: "Once your order ships, you'll receive an email with a tracking number and a link to track your package in real time.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <NeonGrid />
        <SparkleEffect count={20} />
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-neon-green/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 -right-40 w-96 h-96 bg-neon-blue/8 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-green/10 border border-neon-green/20 text-neon-green text-xs font-semibold tracking-wider uppercase mb-6">
              <HiOutlineChat className="w-3.5 h-3.5" />
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-4">
              Let's{" "}
              <span className="bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple bg-clip-text text-transparent">
                Talk Tech
              </span>
            </h1>
            <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto">
              Have a question, feedback, or just want to say hi? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-4 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, i) => {
              const c = infoColorMap[info.color];
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-white/5 bg-dark-card/80 backdrop-blur-sm p-5 hover:border-white/10 transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mb-3`}>
                    <info.icon className={`w-5 h-5 ${c.text}`} />
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-1">{info.label}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{info.value}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + FAQ */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                subtitle="Send a Message"
                title="Contact Form"
                align="left"
              />
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 font-medium">
                      Name <span className="text-neon-pink">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-dark-card border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 font-medium">
                      Email <span className="text-neon-pink">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-dark-card border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="w-full bg-dark-card border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">
                    Message <span className="text-neon-pink">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us what's on your mind..."
                    className="w-full bg-dark-card border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] transition-all duration-300 resize-none"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                subtitle="Common Questions"
                title="FAQ"
                align="left"
              />
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/5 bg-dark-card/60 overflow-hidden transition-all duration-300 hover:border-white/10"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left"
                    >
                      <span className="text-sm font-medium text-white pr-4">{faq.q}</span>
                      <motion.span
                        animate={{ rotate: openFaq === i ? 45 : 0 }}
                        className="text-gray-500 text-lg shrink-0"
                      >
                        +
                      </motion.span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{
                        height: openFaq === i ? "auto" : 0,
                        opacity: openFaq === i ? 1 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-xs text-gray-500 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-2xl border border-white/5 bg-dark-card/60 overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-dark-card to-dark-lighter flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(0,240,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "30px 30px",
                      }}
                    />
                  </div>
                  <div className="relative text-center">
                    <HiOutlineLocationMarker className="w-8 h-8 text-neon-blue mx-auto mb-2" />
                    <p className="text-xs text-gray-500">San Francisco, CA</p>
                    <p className="text-[10px] text-gray-600">123 Innovation Drive</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
