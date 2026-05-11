import Link from "next/link";

const TYPE_TAGS = ["Smart TV", "OLED", "QLED", "Mini LED"];

const BRANDS = [
  { name: "Samsung", bg: "bg-blue-50 hover:bg-blue-100" },
  { name: "LG", bg: "bg-red-50 hover:bg-red-100" },
  { name: "Sony", bg: "bg-gray-100 hover:bg-gray-200" },
  { name: "TCL", bg: "bg-sky-50 hover:bg-sky-100" },
  { name: "Hisense", bg: "bg-orange-50 hover:bg-orange-100" },
  { name: "Vizio", bg: "bg-purple-50 hover:bg-purple-100" },
  { name: "Panasonic", bg: "bg-indigo-50 hover:bg-indigo-100" },
  { name: "Philips", bg: "bg-cyan-50 hover:bg-cyan-100" },
];

export default function BrandsGrid() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <h3 className="font-bold text-gray-900 mb-4">Shop by Brands</h3>
      <div className="grid grid-cols-4 gap-2 mb-3">
        {TYPE_TAGS.map((tag) => (
          <Link
            key={tag}
            href="/products"
            className="text-center text-[10px] font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors py-1.5 rounded-lg"
          >
            {tag}
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {BRANDS.map((brand) => (
          <Link
            key={brand.name}
            href="/products"
            className={`${brand.bg} rounded-lg py-3 flex items-center justify-center transition-all hover:shadow-sm hover:-translate-y-0.5`}
          >
            <span className="text-[11px] font-semibold text-gray-700 text-center">
              {brand.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
