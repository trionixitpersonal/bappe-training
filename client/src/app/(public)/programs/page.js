import { HeroSection } from "./sections/HeroSection";
import { FeaturedLogos } from "@/compoents/FeaturedLogos";
import { ExploreCategorySection } from "./sections/ExploreCategorySection";
import { SuccessStories } from "@/sections/SuccessStories";
import { TrainersSection } from "./sections/TrainersSection";
import { BusinessSection } from "./sections/BusinessSection";
import { MembershipSection } from "./sections/MembershipSection";
import FAQ from "@/sections/FAQSection";

export default function Courses() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />
      {/* FeaturedLogos */}
      <FeaturedLogos />
      <ExploreCategorySection />
      <SuccessStories />
      <TrainersSection />
      <BusinessSection />
      <MembershipSection />
      <FAQ />
    </>
  );
}
