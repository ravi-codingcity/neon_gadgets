export default function Input({ label, icon: Icon, className = "", ...props }) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        )}
        <input
          className={`w-full bg-white/[0.03] border border-white/[0.06] rounded-2xl ${
            Icon ? "pl-10" : "pl-4"
          } pr-4 py-3 text-white placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-neon-blue/40 focus:shadow-[0_0_20px_rgba(0,240,255,0.08)] focus:bg-white/[0.05] ${className}`}
          {...props}
        />
      </div>
    </div>
  );
}
