import Link from "next/link";

const TYPES = [
  { label: "Smart TV",  color: "text-blue-600   bg-blue-50   hover:bg-blue-100   border-blue-100"   },
  { label: "OLED",      color: "text-purple-600 bg-purple-50 hover:bg-purple-100 border-purple-100" },
  { label: "QLED",      color: "text-amber-600  bg-amber-50  hover:bg-amber-100  border-amber-100"  },
  { label: "Mini LED",  color: "text-cyan-600   bg-cyan-50   hover:bg-cyan-100   border-cyan-100"   },
];

const BRANDS = [
  { name: "Samsung",   bg: "hover:bg-blue-50   hover:border-blue-200"   },
  { name: "LG",        bg: "hover:bg-red-50    hover:border-red-200"    },
  { name: "Sony",      bg: "hover:bg-gray-100  hover:border-gray-300"   },
  { name: "TCL",       bg: "hover:bg-sky-50    hover:border-sky-200"    },
  { name: "Hisense",   bg: "hover:bg-orange-50 hover:border-orange-200" },
  { name: "Vizio",     bg: "hover:bg-purple-50 hover:border-purple-200" },
  { name: "Panasonic", bg: "hover:bg-indigo-50 hover:border-indigo-200" },
  { name: "Philips",   bg: "hover:bg-cyan-50   hover:border-cyan-200"   },
];

export default function BrandsGrid() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
      <h3 className="text-sm font-bold text-gray-900 mb-4">Shop by Brand</h3>

      {/* Type tags */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3">
        {TYPES.map((t) => (
          <Link
            key={t.label}
            href="/products"
            className={`text-center text-[10px] font-bold py-1.5 rounded-lg border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${t.color}`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {/* Brand pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {BRANDS.map((b) => (
          <Link
            key={b.name}
            href="/products"
            className={`bg-gray-50 border border-gray-100 rounded-xl py-3 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${b.bg}`}
          >
            <span className="text-[11px] font-bold text-gray-700">{b.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
