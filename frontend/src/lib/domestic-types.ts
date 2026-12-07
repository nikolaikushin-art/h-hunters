export type DomesticRole = {
  slug: string;
  title: string;
  category: "Household Management" | "Childcare & Education" | "Culinary & Service" | "Estate, Security & Logistics" | "Care & Support";
  tagline: string;
  image: string;
  heroImage: string;
  overview: string[];
  responsibilities: string[];
  idealProfile: string[];
  benefits: string[];
  whyTrust: string;
  gallery: { image: string; alt: string; caption: string }[];
};
