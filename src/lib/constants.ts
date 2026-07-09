export const SITE = {
  name: "TALVI",
  legalName: "Talvi Realty, Inc.",
  tagline: "The Right Representation Changes Everything.",
  description:
    "Talvi Realty was founded on a simple belief: every client deserves a trusted advisor, and every professional deserves a brokerage worthy of their ambition.",
  url: "https://talvirealty.com",
  phone: "(925) 465-7845",
  phoneTel: "+19254657845",
  email: "hello@talvi.com",
  address: "4 Orinda Way, Suite 110-D",
  city: "Orinda",
  state: "CA",
  zip: "94563",
  dre: "02441845",
} as const;

export const IDX = {
  baseUrl: "https://talvirealty.idxbroker.com",
  basicSearch: "https://talvirealty.idxbroker.com/idx/search/basic",
  advancedSearch: "https://talvirealty.idxbroker.com/idx/search/advanced",
  mapSearch: "https://talvirealty.idxbroker.com/idx/map",
  widgetTrackerId: "WT-RVRKZOSM",
} as const;

export const IMAGES = {
  hero: {
    main: "/images/hero/luxury-home.jpg",
    property2: "/images/hero/property-2.jpg",
    property3: "/images/hero/property-3.jpg",
  },
  services: {
    residential: "/images/services/residential.jpg",
    commercial: "/images/services/commercial.jpg",
  },
} as const;

export const NAV_LINKS = [
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/search-homes", label: "Search Homes" },
  { href: "/communities", label: "Communities" },
  { href: "/agents", label: "Agents" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const AGENTS = [
  {
    name: "Leighton A. Burrey",
    role: "Founder & Broker of Record",
    bio: "Talvi is led by a founder committed to building a brokerage worthy of its clients and its professionals.",
    image: "/images/agents/leighton.jpg",
  },
  {
    name: "Sarah Mitchell",
    role: "Senior Residential Advisor",
    bio: "Specializing in East Bay luxury homes and first-time buyer guidance.",
    image: "/images/agents/sarah.jpg",
  },
  {
    name: "David Chen",
    role: "Commercial Specialist",
    bio: "Expert in office, retail, and mixed-use transactions across the Bay Area.",
    image: "/images/agents/david.jpg",
  },
] as const;

export const COMMUNITIES = [
  {
    name: "Orinda",
    slug: "orinda",
    description: "Tree-lined streets, top schools, and a refined suburban lifestyle.",
    image: "/images/communities/orinda.jpg",
    avgPrice: "$2.1M",
  },
  {
    name: "Lafayette",
    slug: "lafayette",
    description: "Vibrant downtown, excellent schools, and family-friendly neighborhoods.",
    image: "/images/communities/lafayette.jpg",
    avgPrice: "$1.8M",
  },
  {
    name: "Walnut Creek",
    slug: "walnut-creek",
    description: "Urban amenities with access to BART and Mount Diablo trails.",
    image: "/images/communities/walnut-creek.jpg",
    avgPrice: "$1.4M",
  },
  {
    name: "Berkeley",
    slug: "berkeley",
    description: "Academic excellence, cultural richness, and diverse architecture.",
    image: "/images/communities/berkeley.jpg",
    avgPrice: "$1.6M",
  },
] as const;

export const FEATURED_LISTINGS = [
  {
    id: 1,
    address: "1245 Wilder Rd, Orinda",
    price: "$2,450,000",
    beds: 4,
    baths: 3,
    sqft: "3,200",
    image: "/images/hero/luxury-home.jpg",
  },
  {
    id: 2,
    address: "892 Moraga Way, Lafayette",
    price: "$1,875,000",
    beds: 3,
    baths: 2,
    sqft: "2,400",
    image: "/images/hero/property-2.jpg",
  },
  {
    id: 3,
    address: "456 N Main St, Walnut Creek",
    price: "$1,295,000",
    beds: 3,
    baths: 2,
    sqft: "1,850",
    image: "/images/hero/property-3.jpg",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Talvi provided thoughtful guidance through every step of our purchase. Their representation made all the difference.",
    author: "Michael & Jennifer R.",
    role: "Home Buyers, Orinda",
  },
  {
    quote:
      "Professional, responsive, and strategic. Our home sold above asking in under two weeks.",
    author: "Patricia L.",
    role: "Home Seller, Lafayette",
  },
  {
    quote:
      "The commercial team navigated a complex lease negotiation with precision. Highly recommend.",
    author: "James T.",
    role: "Business Owner, Walnut Creek",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "What areas does Talvi Realty serve?",
    a: "Talvi Realty serves residential and commercial clients throughout California, with a primary focus on the San Francisco Bay Area and East Bay communities.",
  },
  {
    q: "How do I schedule a property showing?",
    a: "Browse listings on our Search Homes page, then contact us or your assigned agent to schedule a private showing at your convenience.",
  },
  {
    q: "Do you offer home valuation services?",
    a: "Yes. Request a confidential opinion of value prepared by a Talvi advisor, grounded in current market activity and comparable sales.",
  },
  {
    q: "What is your commission structure?",
    a: "Commission terms vary by transaction type and scope. Contact us for a confidential consultation tailored to your situation.",
  },
] as const;

export const BLOG_POSTS = [
  {
    title: "East Bay Market Update: Spring 2026",
    excerpt: "Inventory trends, pricing dynamics, and what buyers and sellers should know.",
    slug: "east-bay-market-update-spring-2026",
    date: "Mar 15, 2026",
    category: "Market Trends",
    image: "/images/blog/market.jpg",
  },
  {
    title: "First-Time Buyer's Guide to the Bay Area",
    excerpt: "Navigate financing, neighborhoods, and the offer process with confidence.",
    slug: "first-time-buyer-guide",
    date: "Feb 28, 2026",
    category: "Buyers",
    image: "/images/blog/buyer.jpg",
  },
  {
    title: "Maximizing Your Home's Value Before Listing",
    excerpt: "Strategic improvements and staging tips from Talvi listing specialists.",
    slug: "maximizing-home-value",
    date: "Feb 10, 2026",
    category: "Sellers",
    image: "/images/blog/seller.jpg",
  },
] as const;
