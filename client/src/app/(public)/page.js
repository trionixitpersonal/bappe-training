import { Hero } from "@/sections/Herosection";
import { FeaturedLogos } from "@/components/ui/FeaturedLogos";
import { CTASection } from "@/sections/OfferSection";
import { PathSelector } from "@/sections/PathSelector";
import { PressSection } from "@/sections/PressSection";
import { SuccessStories } from "@/sections/SuccessStories";
import MembershipCTA from "@/components/ui/MembershipCTA";
import AdvancedPrograms from "@/sections/AdvancedPrograms";
import StoriesCarousel from "@/sections/StoriesCarousel";
import FAQ from "@/sections/FAQSection";
import NewsletterSignup from "@/sections/NewsletterSignup";
import { CardsCarousel } from "@/sections/CardsCarousel";

export default function Home() {
  return (
    <div className="text-neutral-900 text-base not-italic normal-nums font-normal accent-auto box-border caret-transparent block tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-grotesk_regular">
      <div className="box-border caret-transparent">
        <div className="box-border caret-transparent">
          <section className="box-border caret-transparent">
            <div className="box-border caret-transparent">
              <Hero />
              {/* <FeaturedLogos /> */}
              <CTASection />
              {/* <PathSelector /> */}
              <div className="flex flex-col max-w-7xl pl-4 pt-4 mx-auto mb-4 md:mb-6">
                <p className="text-muted-foreground text-md mb-2">
                  Begin your journey
                </p>
                <h2 className="text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans mb-3 md:mb-4">
                  A Better You
                </h2>
                <p className="text-muted-foreground text-sm">
                  Grow your business, elevate your career, establish deep
                  connections, uplift your health and more. Tell us your goals,
                  and become a better you like never before.
                </p>
              </div>
              <CardsCarousel />
              {/* <PressSection /> */}
              <SuccessStories />
              <MembershipCTA />

              <AdvancedPrograms />
              {/* <StoriesCarousel /> */}
              {/* <FAQ /> */}
              <NewsletterSignup />
              {/* <section className="box-border caret-transparent hidden max-w-none min-h-fit w-full mt-20 mx-auto px-4 md:max-w-[1200px] md:mt-32 md:px-0">
                <span className="box-border caret-transparent hidden"></span>
                <div className="items-center box-border caret-transparent gap-x-6 grid grid-cols-[repeat(12,minmax(0px,1fr))] min-h-fit gap-y-6">
                  <div className="box-border caret-transparent col-end-[span_12] col-start-[span_12] min-h-fit order-last md:col-end-[span_5] md:col-start-[span_5] md:-order-last">
                    <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit text-center font-grotesk_medium md:text-6xl md:leading-[68px] md:text-left">
                      <p className="text-4xl box-border caret-transparent leading-[44px] text-center md:text-6xl md:leading-[68px] md:text-left">
                        Get started on your journey
                      </p>
                    </div>
                    <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit text-center mt-1 mb-6 md:text-left md:mt-6 md:mb-8">
                      <p className="box-border caret-transparent text-center md:text-left">
                        Your next big breakthrough is just 20 minutes a day
                        away. Experience Bappe Training's micro-learning methodology
                        with our annual or monthly plan.{" "}
                      </p>
                    </div>
                    <a
                      href="https://www.mindvalley.com/membership?itm_source=mv.com&itm_campaign=qaap_evergreen&otag=mv.com_qaap_hp%2Ctop_navigation"
                      className="text-white items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] md:ml-0 hover:bg-purple-700"
                    >
                      Become a member
                    </a>
                  </div>
                  <div className="box-border caret-transparent col-end-[span_12] col-start-[span_12] min-h-fit md:col-end-[span_7] md:col-start-[span_7]">
                    <div className="box-border caret-transparent h-full">
                      <img
                        src="https://storyblok-cdn.mindvalley.com/f/60579/1387x1040/d114f87135/mvcom_bottom-cta.jpg?quality=60&auto=webp&dpr=1&width=auto"
                        alt="Put a good description of the photo here"
                        className="box-border caret-transparent max-w-full w-full rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </section> */}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
