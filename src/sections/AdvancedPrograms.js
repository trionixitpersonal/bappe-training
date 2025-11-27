import { ProgramCard } from "@/compoents/ProgramCard";

export default function AdvancedPrograms() {
  return (
    <section className="box-border caret-transparent max-w-none min-h-fit w-full mt-20 mx-auto px-4 md:max-w-[1200px] md:mt-32 md:px-0">
      <div className="box-border caret-transparent min-h-fit w-full mx-auto md:w-[83.3333%]">
        <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit text-center font-grotesk_medium md:text-6xl md:leading-[68px]">
          <h2 className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
            Advanced programs
          </h2>
          <p className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
            by Mindvalley
          </p>
        </div>
        <div className="text-gray-600 text-xl box-border caret-transparent tracking-[0.25px] leading-6 min-h-fit text-center mt-4 mb-6 font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px] md:mt-6 md:mb-10">
          <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
            Embark on a profound exploration of self with our advanced programs
            and empowering experiences
          </p>
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-8 flex flex-col min-h-fit gap-y-8 md:gap-x-14 md:gap-y-14">
        <ProgramCard
          topTitle="Mindvalley Mastery Degrees"
          mainTitle="Mindvalley Mastery"
          description="When regular education can't cope with hot, fast growing skills — Mindvalley is here to put you in the top 0.1% within 4 to 6 months."
          buttonText="Learn more"
          buttonHref="https://www.mindvalley.com/mastery?itm_source=mv.com&itm_campaign=evergreen&otag=mv.com_hp%2Ctop_navigation"
          imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/2400x1080/0c8603616c/mvcom_advanced-programs_mastery.jpg?quality=60&auto=webp&dpr=1&width=1200"
          imageAlt="Put a good description of the photo here"
        />
        <ProgramCard
          topTitle="Become a Mindvalley Certified Coach"
          mainTitle="Mindvalley Coach"
          description="Elevate your career with Mindvalley Certified Coach: meaningful work, lucrative opportunities, and flexible freedom. 6,000 new coaches trained annually. "
          buttonText="Become a coach"
          buttonHref="https://www.mindvalley.com/certs?itm_source=mv.com&itm_campaign=evergreen&otag=mv.com_hp%2Ctop_navigation"
          imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/2400x1080/de0fce8749/mvcom_advanced-programs_certs.jpg?quality=60&auto=webp&dpr=1&width=1200"
          imageAlt="Put a good description of the photo here"
          imageContainerClassName="overflow-hidden rounded-b-2xl"
        />
        <ProgramCard
          topTitle="Explore Mindvalley events"
          mainTitle="Mindvalley events"
          description="Embark on enchantment at Mindvalley's award-winning events, where connections, transformations, and wonders converge."
          buttonText="Learn more"
          buttonHref="https://www.mindvalley.com/events?itm_source=mv.com&itm_campaign=evergreen&otag=mv.com_hp%2Ctop_navigation"
          imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/2400x1080/62927d47bc/mvcom_advanced-programs_events.jpg?quality=60&auto=webp&dpr=1&width=1200"
          imageAlt="Put a good description of the photo here"
          imageContainerClassName="overflow-hidden rounded-b-2xl"
        />
      </div>
    </section>
  );
}
