import Link from "next/link";
import {
  Tv,
  Monitor,
  Sparkles,
  Zap,
  Gamepad2,
  DollarSign,
  Crown,
  Sun,
} from "lucide-react";

const CATEGORIES = [
  { name: "4K Smart TVs", icon: Tv, fg: "text-blue-600" },
  { name: "OLED TVs", icon: Monitor, fg: "text-purple-600" },
  { name: "QLED TVs", icon: Sparkles, fg: "text-amber-600" },
  { name: "Mini LED TVs", icon: Zap, fg: "text-orange-600" },
  { name: "Gaming TVs", icon: Gamepad2, fg: "text-red-600" },
  { name: "Budget TVs", icon: DollarSign, fg: "text-emerald-600" },
  { name: "Premium TVs", icon: Crown, fg: "text-indigo-600" },
  { name: "Outdoor TVs", icon: Sun, fg: "text-cyan-600" },
];

export default function CategoryStrip() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-5 py-3">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            href="/products"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-blue-50 hover:text-blue-600 transition-colors flex-shrink-0 group"
          >
            <cat.icon className={`size-4 ${cat.fg} group-hover:text-blue-600 transition-colors`} />
            <span className="text-xs font-medium text-gray-700 group-hover:text-blue-600 transition-colors whitespace-nowrap">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
