import HeroSection from "../../components/home/HeroSection";
import PopularCategories from "../../components/home/PopularCategories";
import FeaturedProviders from "../../components/home/FeaturedProviders";
import LatestJobs from "../../components/home/LatestJobs";
import HowItWorks from "../../components/home/HowItWorks";
import EmergencyServices from "../../components/home/EmergencyServices";
import BusinessHiring from "../../components/home/BusinessHiring";
import TrustSection from "../../components/home/TrustSection";
import Testimonials from "../../components/home/Testimonials";
import BlogPreview from "../../components/home/BlogPreview";
import FinalCTA from "../../components/home/FinalCTA";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <PopularCategories />
      <FeaturedProviders />
      <LatestJobs />
      <HowItWorks />
      <EmergencyServices />
      <BusinessHiring />
      <TrustSection />
      <Testimonials />
      <BlogPreview />
      <FinalCTA />
    </div>
  );
}
