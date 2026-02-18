import HeroSection from "@/components/home/HeroSection";
import MealTimeSection from "@/components/home/MealTimeSection";
import TopItemsGallery from "@/components/home/TopItemsGallery";
import FarmToTable from "@/components/home/FarmToTable";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <div className="bg-transparent space-y-20">
      <HeroSection />
      <MealTimeSection />
      <TopItemsGallery />
      <WhyChooseUs />
      <FarmToTable />
      <Testimonials />
      <CTABanner />
    </div>
  );
}
