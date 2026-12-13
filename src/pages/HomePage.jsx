import HeroSection from "../components/home/HeroSection";
import TrustHighlights from "../components/home/TrustHighlights";
import ShopByCategory from "../components/home/ShopByCategory";
import CaregiverServices from "../components/home/CaregiverServices";
import FeaturedProducts from "../components/home/FeaturedProducts";
import HowItWorks from "../components/home/HowItWorks";
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustHighlights />
      <ShopByCategory />
      <CaregiverServices />
      <FeaturedProducts />
      <HowItWorks />
    </main>
  );
}
