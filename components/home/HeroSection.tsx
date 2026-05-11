"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { getImage } from "./tvImages";

const CONFIGS = [
  { gradient: "from-slate-900 via-blue-950 to-slate-800", accent: "cyan", badge: "Best Seller", discount: 15 },
  { gradient: "from-gray-950 via-violet-950 to-gray-900", accent: "violet", badge: "New Arrival", discount: 10 },
  { gradient: "from-slate-900 via-emerald-950 to-slate-900", accent: "emerald", badge: "Flash Deal", discount: 20 },
];

const ACCENT_COLORS: Record<string, { text: string; ring: string; dot: string }> = {
  cyan:    { text: "text-cyan-400",    ring: "bg-cyan-400",    dot: "bg-cyan-400" },
  violet:  { text: "text-violet-400",  ring: "bg-violet-400",  dot: "bg-violet-400" },
  emerald: { text: "text-emerald-400", ring: "bg-emerald-400", dot: "bg-emerald-400" },
};

export default function HeroSection({ products }: { products: TV[] }) {
  const slides = products.slice(0, 3);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => setActive((i + slides.length) % slides.length), [slides.length]);
  const prev = () => goTo(active - 1);
  const next = () => goTo(active + 1);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const t = setInterval(() => setActive((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  if (!slides.length) return null;

  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-800/60"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[360px] sm:h-[440px]">

        {slides.map((tv, i) => {
          const cfg = CONFIGS[i % CONFIGS.length];
          const accent = ACCENT_COLORS[cfg.accent];
          const sale = +(tv.price * (1 - cfg.discount / 100)).toFixed(2);

          return (
            <div
              key={tv.id}
              aria-hidden={i !== active}
              className={`absolute inset-0 bg-gradient-to-r ${cfg.gradient} transition-opacity duration-700 ease-in-out ${
                i === active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Decorative grid lines */}
              <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:40px_40px]" />

              <div className="absolute inset-0 flex items-center">
                {/* ── Left: Content ── */}
                <div className="w-[46%] pl-7 sm:pl-12 pr-4 flex flex-col gap-2.5 sm:gap-3">
                  {/* Badges row */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest ${accent.text} bg-white/10 border border-white/15 px-2.5 py-1 rounded-full`}>
                      <Zap className="size-2.5" /> {cfg.badge}
                    </span>
                    <span className="text-[10px] font-extrabold text-white bg-red-500 px-2 py-0.5 rounded-full">
                      -{cfg.discount}%
                    </span>
                  </div>

                  {/* Brand */}
                  <p className={`text-[11px] font-semibold uppercase tracking-widest ${accent.text}`}>
                    {tv.brand}
                  </p>

                  {/* Title */}
                  <h2 className="text-lg sm:text-2xl font-bold text-white leading-tight line-clamp-2">
                    {tv.name}
                  </h2>

                  {/* Specs */}
                  <p className="text-xs text-gray-400 font-medium">
                    {tv.screen_size} &middot; {tv.resolution} &middot; {tv.refresh_rate}Hz
                  </p>

                  {/* Stars */}
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`size-3 ${s <= 4 ? "fill-amber-400 text-amber-400" : "text-gray-600"}`} />
                      ))}
                    </div>
                    <span className="text-[11px] text-gray-400">(128)</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {formatPrice(sale)}
                    </span>
                    <span className="text-sm text-gray-500 line-through">{formatPrice(tv.price)}</span>
                  </div>

                  {/* Financing */}
                  <p className="text-[11px] text-gray-400">
                    From <span className="text-white font-semibold">{formatPrice(sale / 12)}/mo</span> · 0% APR for 12 months
                  </p>

                  {/* Availability */}
                  <p className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                    <ShieldCheck className="size-3" />
                    {tv.stock > 0 ? `In Stock · Ships Free` : "Out of Stock"}
                  </p>

                  {/* CTAs */}
                  <div className="flex items-center gap-2 pt-1">
                    <Button
                      asChild
                      className="bg-white hover:bg-gray-100 text-gray-900 font-bold rounded-full px-5 h-9 text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                      <Link href="/products">Shop Now</Link>
                    </Button>
                    <Button
                      asChild
                      className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold rounded-full px-5 h-9 text-sm transition-all duration-200"
                    >
                      <Link href={`/products/${tv.id}`}>Details</Link>
                    </Button>
                  </div>
                </div>

                {/* ── Right: Image ── */}
                <div className="flex-1 relative h-full">
                  <Image
                    src={getImage(tv.id)}
                    alt={tv.name}
                    fill
                    className={`object-contain p-5 sm:p-8 drop-shadow-2xl transition-transform duration-700 ${
                      i === active ? "scale-100" : "scale-95"
                    }`}
                    sizes="(max-width: 640px) 55vw, 420px"
                    priority={i === 0}
                  />
                </div>
              </div>

              {/* Slide counter */}
              <div className="absolute top-4 right-4 z-20 font-mono text-[11px] text-gray-500">
                <span className="text-white font-bold">{String(i + 1).padStart(2, "0")}</span>
                {" / "}
                {String(slides.length).padStart(2, "0")}
              </div>
            </div>
          );
        })}

        {/* ── Prev arrow ── */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 rounded-full p-2 sm:p-2.5 transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <ChevronLeft className="size-4 text-white" />
        </button>

        {/* ── Next arrow ── */}
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 rounded-full p-2 sm:p-2.5 transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <ChevronRight className="size-4 text-white" />
        </button>

        {/* ── Dot indicators ── */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === active
                  ? `w-6 h-2 ${ACCENT_COLORS[CONFIGS[i % CONFIGS.length].accent].dot}`
                  : "w-2 h-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
