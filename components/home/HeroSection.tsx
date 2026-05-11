import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { getImage } from "./tvImages";

export default function HeroSection({ products }: { products: TV[] }) {
  const hero = products[2] ?? products[0];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex h-[320px] sm:h-[380px]">
        {/* Hero — full width */}
        <div className="flex-1 relative bg-gradient-to-br from-cyan-200 via-cyan-100 to-blue-200 overflow-hidden">
          <div className="absolute inset-0 flex">
            {/* Text side */}
            <div className="flex flex-col justify-center p-6 sm:p-8 w-[48%] z-10">
              <p className="text-[10px] font-bold text-cyan-700 uppercase tracking-[0.2em] mb-2">
                Featured Pick
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight mb-1">
                {hero ? hero.name : "Samsung Neo QLED 8K"}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mb-3">
                {hero
                  ? `${hero.screen_size} · ${hero.resolution}`
                  : '85" Mini LED · Neural Quantum 8K'}
              </p>
              <p className="text-base sm:text-lg font-bold text-gray-900 mb-5">
                Starting at{" "}
                <span className="text-blue-700">
                  {hero ? formatPrice(hero.price) : "$2,499"}
                </span>
              </p>
              <Button asChild className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-6 h-9 text-sm w-fit">
                <Link href="/products">SHOP NOW</Link>
              </Button>
            </div>

            {/* Image side */}
            <div className="flex-1 relative">
              {hero && (
                <Image
                  src={getImage(hero.id)}
                  alt={hero.name}
                  fill
                  className="object-contain p-6 drop-shadow-2xl"
                  sizes="(max-width: 768px) 60vw, 400px"
                  priority
                />
              )}
            </div>
          </div>

          {/* Carousel chevron */}
          <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md z-10 transition-colors">
            <ChevronRight className="size-4 text-gray-700" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`rounded-full transition-all ${
                  i === 0 ? "w-5 h-1.5 bg-gray-700" : "w-1.5 h-1.5 bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
