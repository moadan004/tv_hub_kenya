import Link from "next/link";
import { Tv, Monitor, Sparkles, Zap, Gamepad2, DollarSign, Crown, Sun } from "lucide-react";

const CATEGORIES = [
  { name: "4K Smart TVs",  icon: Tv,          bg: "bg-blue-50   hover:bg-blue-100",   text: "text-blue-600",   border: "border-blue-100"   },
  { name: "OLED TVs",      icon: Monitor,     bg: "bg-purple-50 hover:bg-purple-100", text: "text-purple-600", border: "border-purple-100" },
  { name: "QLED TVs",      icon: Sparkles,    bg: "bg-amber-50  hover:bg-amber-100",  text: "text-amber-600",  border: "border-amber-100"  },
  { name: "Mini LED",       icon: Zap,         bg: "bg-orange-50 hover:bg-orange-100", text: "text-orange-600", border: "border-orange-100" },
  { name: "Gaming TVs",    icon: Gamepad2,    bg: "bg-red-50    hover:bg-red-100",    text: "text-red-600",    border: "border-red-100"    },
  { name: "Budget TVs",    icon: DollarSign,  bg: "bg-emerald-50 hover:bg-emerald-100", text: "text-emerald-600", border: "border-emerald-100" },
  { name: "Premium TVs",   icon: Crown,       bg: "bg-indigo-50 hover:bg-indigo-100", text: "text-indigo-600", border: "border-indigo-100" },
  { name: "Outdoor TVs",   icon: Sun,         bg: "bg-cyan-50   hover:bg-cyan-100",   text: "text-cyan-600",   border: "border-cyan-100"   },
];

export default function CategoryStrip() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 px-5 py-4">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            href="/products"
            className={`flex items-center gap-2 px-4 py-2 rounded-full border ${cat.bg} ${cat.border} flex-shrink-0 group transition-all duration-200 hover:shadow-sm hover:-translate-y-0.5`}
          >
            <cat.icon className={`size-3.5 ${cat.text} transition-transform duration-200 group-hover:scale-110`} />
            <span className={`text-xs font-semibold ${cat.text} whitespace-nowrap`}>
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
