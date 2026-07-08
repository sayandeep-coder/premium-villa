import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";

import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { CATEGORIES, GALLERY_IMAGES, PRINCIPLES, TESTIMONIALS, VILLAS } from "@/lib/home-data";
import { SITE } from "@/lib/site";
import { VillaCard } from "./villa-card";

const HERO_IMAGE =
  "/images/hero-villa.jpg";

export function HomePage() {
  return (
    <main>
      <div data-testid="home-page">
        <HeroSection />
        <FeaturedResidences />
        <PrinciplesSection />
        <CategoriesSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactBand />
      </div>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative h-[100vh] min-h-[640px] w-full overflow-hidden bg-[#111]">
      <img
        src={HERO_IMAGE}
        alt="Luxury villa at dusk"
        className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_72%,rgba(0,0,0,0.72),transparent_48%)]" />
      <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-black/70 via-black/28 to-transparent md:w-4/5" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="hero-copy-shadow max-w-3xl">
          <div className="label-eyebrow fade-up text-white/85">Villas of quiet distinction</div>
          <h1
            data-testid="home-hero-title"
            className="fade-up fade-up-delay-1 mt-6 font-display text-[42px] font-light leading-[1.02] tracking-tight text-white sm:text-[56px] lg:text-[76px]"
          >
            Homes to disappear into,
            <br />
            quietly.
          </h1>
          <p className="fade-up fade-up-delay-2 mt-6 max-w-xl font-body text-[15px] leading-relaxed text-white/90 md:text-[17px]">
            A private practice curating a small, considered portfolio of villas in the places you would most want to be.
          </p>
          <div className="fade-up fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/villas"
              data-testid="hero-explore-cta"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[13px] uppercase tracking-[0.18em] text-[#1a1a1a] transition-colors hover:bg-white/90"
            >
              Explore villas
              <ArrowUpRight size={16} strokeWidth={1.4} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              data-testid="hero-contact-cta"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/60 px-7 text-[13px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedResidences() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <SectionHeader
        eyebrow="Featured"
        title="Residences currently in our care"
        description="A quiet selection from our portfolio. Each is available for private viewing on request."
        action={<TextLink href="/villas" testId="home-view-all">View all</TextLink>}
      />
      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
        {VILLAS.map((villa, index) => (
          <VillaCard key={villa.slug} villa={villa} index={index} />
        ))}
      </div>
    </section>
  );
}

function PrinciplesSection() {
  return (
    <section className="bg-[#f5f5f0]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader eyebrow="Why Aureate" title="A slower way to find a remarkable home." />
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-16">
          {PRINCIPLES.map((principle) => (
            <div key={principle.number} className="border-t border-black/10 pt-8">
              <div className="font-display text-[13px] tracking-[0.2em] text-[#888]">{principle.number}</div>
              <h3 className="mt-5 font-display text-[22px] tracking-tight text-[#1a1a1a]">{principle.title}</h3>
              <p className="mt-4 font-body text-[14px] leading-relaxed text-[#666]">{principle.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <SectionHeader eyebrow="Villa categories" title="Curated by form and feeling." />
      <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map((category, index) => (
          <Link
            key={category.label}
            href={category.href}
            data-testid={`category-${category.label.toLowerCase()}`}
            className="fade-up group block"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="image-surface relative aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src={category.image}
                alt={category.label}
                loading="lazy"
                className="img-hover absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display text-[15px] text-[#1a1a1a]">{category.label}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.4}
                className="text-[#666] transition-colors group-hover:text-[#1a1a1a]"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="bg-[#f9f9f9]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeader
          eyebrow="Gallery"
          title="Light, room, and horizon."
          action={<TextLink href="/gallery" testId="home-gallery-cta">Open gallery</TextLink>}
        />
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {GALLERY_IMAGES.map((image, index) => (
            <div
              key={image}
              className={`image-surface fade-up relative overflow-hidden rounded-2xl ${
                index === 0 || index === 3 ? "aspect-[3/4]" : "aspect-square"
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <img
                src={image}
                alt="Gallery preview"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <SectionHeader eyebrow="In their words" title="From clients who found their quiet." />
      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
        {TESTIMONIALS.map((testimonial) => (
          <figure key={testimonial.author} className="rounded-3xl border border-black/5 bg-white p-10 md:p-12">
            <blockquote className="font-display text-[22px] font-light leading-snug tracking-tight text-[#1a1a1a] md:text-[26px]">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="mt-8 font-body text-[13px] text-[#666]">
              <span className="text-[#1a1a1a]">{testimonial.author}</span> · {testimonial.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function ContactBand() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
      <div className="flex flex-col items-start justify-between gap-10 rounded-3xl bg-[#1a1a1a] p-10 text-white md:flex-row md:items-end md:p-16 lg:p-20">
        <div className="max-w-xl">
          <div className="label-eyebrow text-white/60">Speak with us</div>
          <h3 className="mt-4 font-display text-3xl font-light leading-[1.1] tracking-tight md:text-4xl lg:text-5xl">
            Considering a move, or simply curious.
          </h3>
          <p className="mt-5 font-body text-[15px] leading-relaxed text-white/70">
            A short conversation is enough to know if we can help. No forms, no pressure.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={SITE.phoneHref}
            data-testid="home-cta-call"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[13px] uppercase tracking-[0.16em] text-[#1a1a1a] transition-colors hover:bg-white/90"
          >
            <Phone size={15} strokeWidth={1.4} aria-hidden="true" />
            Call us
          </a>
          <Link
            href="/contact"
            data-testid="home-cta-contact"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[13px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10"
          >
            Write to us
            <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
