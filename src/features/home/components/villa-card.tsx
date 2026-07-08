import Link from "next/link";
import { Bath, BedDouble, Car, Ruler } from "lucide-react";

import type { Villa } from "@/lib/home-data";

type VillaCardProps = {
  villa: Villa;
  index: number;
};

export function VillaCard({ villa, index }: VillaCardProps) {
  return (
    <Link
      href={`/villas/${villa.slug}`}
      data-testid={`villa-card-${villa.slug}`}
      className="fade-up group block"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="image-surface relative aspect-[4/5] overflow-hidden rounded-3xl">
        <img
          src={villa.image}
          alt={villa.name}
          loading="lazy"
          className="img-hover absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute left-5 top-5">
          <span className="inline-flex h-7 items-center rounded-full bg-white/85 px-3 text-[11px] uppercase tracking-[0.18em] text-[#1a1a1a] backdrop-blur-md">
            {villa.type}
          </span>
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 pt-6">
        <div>
          <h3 className="font-display text-[22px] leading-snug tracking-tight text-[#1a1a1a]">{villa.name}</h3>
          <p className="mt-1 font-body text-[13px] text-[#666]">{villa.location}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="label-eyebrow">Price</div>
          <div className="mt-1 font-display text-[15px] text-[#1a1a1a]">{villa.price}</div>
        </div>
      </div>
      <p className="mt-4 line-clamp-2 font-body text-[14px] leading-relaxed text-[#666]">{villa.summary}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4 text-[13px] text-[#1a1a1a] lg:gap-6">
        <span className="inline-flex items-center gap-2">
          <BedDouble size={15} strokeWidth={1.4} aria-hidden="true" />
          {villa.beds} Beds
        </span>
        <span className="inline-flex items-center gap-2">
          <Bath size={15} strokeWidth={1.4} aria-hidden="true" />
          {villa.baths} Baths
        </span>
        <span className="inline-flex items-center gap-2">
          <Car size={15} strokeWidth={1.4} aria-hidden="true" />
          {villa.cars}
        </span>
        <span className="inline-flex items-center gap-2">
          <Ruler size={15} strokeWidth={1.4} aria-hidden="true" />
          {villa.sqft} sqft
        </span>
      </div>
    </Link>
  );
}
