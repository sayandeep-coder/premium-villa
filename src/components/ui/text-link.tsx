import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  testId?: string;
};

export function TextLink({ href, children, testId }: TextLinkProps) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className="link-underline inline-flex items-center gap-2 font-body text-[13px] uppercase tracking-[0.18em] text-[#1a1a1a]"
    >
      {children}
      <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
    </Link>
  );
}
