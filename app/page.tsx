import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import CategoriesSection from "@/components/CategoriesSection";
import StoreHighlights from "@/components/StoreHighlights";
import PromoBanner from "@/components/PromoBanner";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PromoBanner />
      <FeaturedProducts />
      <CategoriesSection />
      <StoreHighlights />
    </div>
  );
}
