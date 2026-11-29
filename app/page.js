import Hero from "@/components/home/Hero";
import Heritage from "@/components/home/Heritage";
import HandloomExcellence from "@/components/home/HandloomExcellence";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BehindTheLoom from "@/components/home/BehindTheLoom";
import QuoteCTA from "@/components/home/QuoteCTA";
import PageHydrated from "@/components/layout/PageHydrated";
import { getCategories, getProducts } from "@/lib/queries";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB97MPZoOEyV-OnYZ3AXio9ffpvuc8WAm4KNX4lMJ5zMaX__fZ8ccNNMT-gbR2tCYDkaUOmSDolnUcN1NFLwndj6Op8ef4FjVLTPrm13RQ1Vg8C8T-b-7naZguAoa4FtdqmVl3urUzFZL04c0dEnNtAoIgjgEXEwYziQv9E_PKYQweFMszV2cqF2Rr22xR-by5IFmzhe-QHCuUCv6_jn6mi_4wKcYjpgB4Ea7chBpsVp3jpE2H4mMkBzPC-vrUt0mXK1hOHYCUaC3Ep";

export const metadata = {
  title: "Artisanal Heritage — Hand-Knotted Excellence",
  description:
    "Loom Rugs — artisanal heritage, hand-knotted excellence for the modern connoisseur. Bespoke handloom, silk and wool masterpieces since 1984.",
  openGraph: {
    title: `${SITE_NAME} | Artisanal Heritage — Hand-Knotted Excellence`,
    description:
      "Loom Rugs — artisanal heritage, hand-knotted excellence for the modern connoisseur. Bespoke handloom, silk and wool masterpieces since 1984.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: HERO_IMG,
        width: 512,
        height: 512,
        alt: "Macro detail of a hand-knotted rug in deep navy and cream silk",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <div className="grainy-overlay selection:bg-secondary-container selection:text-on-secondary-container">
      <PageHydrated />
      <main id="main" className="pt-0">
        <Hero />
        <Heritage />
        <HandloomExcellence />
        <CategoryGrid categories={categories} />
        <FeaturedProducts products={products} categories={categories} />
        <BehindTheLoom />
        <QuoteCTA />
      </main>
    </div>
  );
}
