import Link from "next/link";
import { Tv, Monitor, Sparkles, Zap, Gamepad2, DollarSign, Crown, Sun } from "lucide-react";

const CATEGORIES = [
  { name: "4K Smart TVs", icon: Tv },
  { name: "OLED TVs", icon: Monitor },
  { name: "QLED TVs", icon: Sparkles },
  { name: "Mini LED", icon: Zap },
  { name: "Gaming TVs", icon: Gamepad2 },
  { name: "Budget TVs", icon: DollarSign },
  { name: "Premium TVs", icon: Crown },
  { name: "Outdoor TVs", icon: Sun },
];

export default function CategoryStrip() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 px-5 py-4">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            href="/products"
            className="flex items-center gap-2 px-4 py-2 rounded-full border bg-blue-50 hover:bg-blue-100 border-blue-100 flex-shrink-0 group transition-all duration-200 hover:shadow-sm hover:-translate-y-0.5"
          >
            <cat.icon className="size-3.5 text-blue-600 transition-transform duration-200 group-hover:scale-110" />
            <span className="text-xs font-semibold text-blue-600 whitespace-nowrap">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
