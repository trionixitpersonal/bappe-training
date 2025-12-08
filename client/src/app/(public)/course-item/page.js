import HeroSection from "./section/HeroSection";
import StatsBar from "./section/StatsBar";
import IntroSection from "./section/IntroSection";
import { CurriculumSection } from "./section/CurriculumSection";
import CurriculumDetails from "./section/CurriculumDetails";
import InstructorSection from "./section/InstructorSection";
import TestimonialsSection from "./section/TestimonialsSection";
import ImageGallery from "./components/ImageGallery";
import MembershipSection from "./section/MembershipSection";
import LearningPathSection from "./section/LearningPathSection";
import TransformationSection from "./section/TransformationSection";
import TestimonialsSection2 from "./section/TestimonialsSection2";
import GuaranteeSection from "./section/GuaranteeSection";
import PricingSection from "./section/PricingSection";
import OrderStepsSection from "./section/OrderStepsSection";
import FAQSection from "./section/FAQSection";

export default function CourseItem() {
  return (
    <>
      <main className="box-border caret-transparent">
        <HeroSection />
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent min-h-fit">
            <section className="bg-gray-100 box-border caret-transparent min-h-fit">
              <span className="box-border caret-transparent hidden"></span>
              <StatsBar />
            </section>
          </div>
        </section>
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <div className="absolute box-border caret-transparent h-[19406px] w-px left-0"></div>
        </section>
        <IntroSection />
        <CurriculumSection />
        <CurriculumDetails />
        <InstructorSection />
        <TestimonialsSection />
        <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
          <span className="box-border caret-transparent hidden"></span>
          <ImageGallery />
        </section>
        <MembershipSection />
        <LearningPathSection />
        <TransformationSection />
        <TestimonialsSection2 />
        <GuaranteeSection />
        <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent min-h-fit">
            <PricingSection />
          </div>
        </section>
        <OrderStepsSection />
        <FAQSection />
      </main>
    </>
  );
}
