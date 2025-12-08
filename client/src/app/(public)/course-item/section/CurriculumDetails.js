import CurriculumOverview from "../components/CurriculumOverview";
import CurriculumAccordion from "../components/CurriculumAccordion";
import DayByDaySchedule from "../components/DayByDaySchedule";
import BonusSection from "../components/BonusSection";

export default function CurriculumDetails() {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <section className="box-border caret-transparent min-h-fit overflow-hidden">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <div className="box-border caret-transparent min-h-fit text-center w-full mx-auto md:w-[66.6667%]">
              <div className="text-[28px] font-bold box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit mb-8 font-grotesk_bold md:text-4xl md:leading-[44px] md:mb-12">
                <h2 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                  The Curriculum
                </h2>
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <CurriculumOverview />
            <div className="[align-items:normal] box-border caret-transparent flex flex-wrap-reverse min-h-fit md:items-center md:flex-wrap">
              <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit w-auto md:w-[33.3333%]">
                <p className="box-border caret-transparent mb-4">
                  Building an Unstoppable Brand is a 15-day online program for
                  business owners, marketing professionals, and brand custodians
                  of all levels who want to build a brand that delivers
                  extraordinary growth, impact, and influence.
                </p>
                <p className="box-border caret-transparent mb-4">
                  Your guide on this journey is leading Brand Architect Jeffrey
                  Perlman. And on each day you’ll join him for a bite-sized
                  video lesson that delivers big breakthroughs in every aspect
                  of his signature approach to branding mastery.
                </p>
                <p className="box-border caret-transparent mb-4">
                  As you move through the program, you’ll gain eye-opening
                  clarity on what your brand really stands for.{" "}
                </p>
                <p className="box-border caret-transparent mb-4">
                  You’ll get actionable tools you can use right away to
                  revolutionize customer engagement and loyalty.{" "}
                </p>
                <p className="box-border caret-transparent">
                  And you’ll even master the art of building a brand that
                  transcends the limits of business, as it becomes an integral
                  part of people’s lives and even the culturescape.
                </p>
              </div>
              <div className="box-border caret-transparent w-full mb-8 pl-0 md:w-[66.6667%] md:mb-0 md:pl-8">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/2068x1110/2db000bf2a/ub_sp_devices_curriculum_en.png?quality=60&auto=webp&dpr=1&width=800"
                  alt="Building an Unstoppable Brand on multiple devices"
                  className="box-border caret-transparent w-[448px] -ml-5 md:w-[1000px] md:ml-0"
                />
                <p className="text-gray-800 text-xs box-border caret-transparent tracking-[0.5px] leading-4 text-center mt-3 md:mt-5">
                  Available on your Personal Computer, Tablet, Smartphone &amp;
                  Apple TV
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="box-border caret-transparent min-h-fit mt-8 md:mt-16">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <div className="box-border caret-transparent min-h-fit w-full mx-auto md:w-[66.6667%]">
              <div className="text-purple-700 text-sm font-bold box-border caret-transparent block tracking-[0.249999px] leading-[18px] min-h-fit text-center font-grotesk_bold md:text-base md:hidden md:tracking-[0.25px] md:leading-5">
                <p className="text-sm box-border caret-transparent tracking-[0.249999px] leading-[18px] md:text-base md:tracking-[0.25px] md:leading-5">
                  Click below to read more
                </p>
              </div>
              <section className="box-border caret-transparent mt-10">
                <CurriculumAccordion />
              </section>
            </div>
          </div>
        </section>
      </div>
      <DayByDaySchedule />
      <BonusSection />
    </section>
  );
}
