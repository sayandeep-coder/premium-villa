export type Villa = {
  name: string;
  slug: string;
  type: string;
  location: string;
  price: string;
  summary: string;
  beds: number;
  baths: number;
  cars: number;
  sqft: string;
  image: string;
};

export const VILLAS: Villa[] = [
  {
    name: "Marlow House",
    slug: "marlow-house",
    type: "Luxury Villa",
    location: "Marbella, Spain",
    price: "On Request",
    summary: "A sunlit sanctuary above the coast",
    beds: 5,
    baths: 6,
    cars: 3,
    sqft: "8,200",
    image: "/images/hero-villa.jpg",
  },
  {
    name: "Ridley Duplex",
    slug: "ridley-duplex",
    type: "Premium Duplex",
    location: "Lisbon, Portugal",
    price: "€3,450,000",
    summary: "Two floors of quiet, structured luxury",
    beds: 4,
    baths: 4,
    cars: 2,
    sqft: "4,800",
    image: "/images/ridley-duplex.jpg",
  },
  {
    name: "Isola Modern",
    slug: "isola-modern",
    type: "Modern Villa",
    location: "Ibiza, Spain",
    price: "€5,900,000",
    summary: "Architecture that disappears into the light",
    beds: 6,
    baths: 7,
    cars: 4,
    sqft: "9,600",
    image: "/images/isola-modern.jpg",
  },
  {
    name: "Cove Residence",
    slug: "cove-residence",
    type: "Luxury Villa",
    location: "Amalfi, Italy",
    price: "€6,200,000",
    summary: "A seaside residence for endless summers",
    beds: 5,
    baths: 6,
    cars: 3,
    sqft: "7,400",
    image: "/images/cove-residence.jpg",
  },
];

export const PRINCIPLES = [
  {
    number: "01",
    title: "A curated portfolio",
    description: "Every villa is personally inspected. We list only what we would live in ourselves.",
  },
  {
    number: "02",
    title: "Discreet advisory",
    description: "You work with one senior advisor, from first message to keys in hand.",
  },
  {
    number: "03",
    title: "Legal & lifestyle care",
    description: "Contracts, staffing, and residency support - quietly organised for you.",
  },
] as const;

export const CATEGORIES = [
  {
    label: "Luxury",
    href: "/villas?type=Luxury%20Villa",
    image: "/images/category-luxury.jpg",
  },
  {
    label: "Modern",
    href: "/villas?type=Modern%20Villa",
    image: "/images/isola-modern.jpg",
  },
  {
    label: "Family",
    href: "/villas?type=Family%20Villa",
    image: "/images/cove-residence.jpg",
  },
  {
    label: "Duplex",
    href: "/villas?type=Premium%20Duplex",
    image: "/images/ridley-duplex.jpg",
  },
  {
    label: "Micro",
    href: "/villas?type=Micro%20Villa",
    image: "/images/category-micro.jpg",
  },
] as const;

export const GALLERY_IMAGES = [
  "/images/gallery-pool.jpg",
  "/images/gallery-living.jpg",
  "/images/gallery-bedroom.jpg",
  "/images/gallery-exterior.jpg",
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "The process felt like being shown a home by a trusted friend. Considered, unhurried, and completely without pressure.",
    author: "Claire M.",
    role: "Marlow House · Marbella",
  },
  {
    quote: "Every detail was anticipated. The villa we found is exactly what we could not describe in words.",
    author: "Adrien P.",
    role: "Isola Modern · Ibiza",
  },
] as const;
