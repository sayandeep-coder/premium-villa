import Link from "next/link";

import { SITE } from "@/lib/site";

type BrandProps = {
  size?: "sm" | "lg";
};

export function Brand({ size = "sm" }: BrandProps) {
  return (
    <Link
      href="/"
      className={
        size === "lg"
          ? "flex items-baseline gap-2 font-display text-2xl tracking-tight"
          : "flex items-baseline gap-1.5 font-display text-[19px] tracking-tight text-[#1a1a1a]"
      }
      data-testid={size === "sm" ? "nav-brand" : undefined}
    >
      <span className="font-medium">{SITE.brandMark}</span>
      <span className="font-light text-[#666]">{SITE.brandTail}</span>
    </Link>
  );
}
