import MembershipIntro from "../components/MembershipIntro";
import MembershipBenefits from "../components/MembershipBenefits";

export default function MembershipSection() {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <MembershipIntro />
        </div>
      </div>
      <div className="box-border caret-transparent min-h-fit mt-8 md:mt-16">
        <div className="box-border caret-transparent grid max-w-none min-h-fit gap-y-6 w-full mx-auto px-4 md:max-w-[1200px] md:gap-y-8 md:px-0">
          <div className="text-[28px] font-bold box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit text-center w-full mx-auto font-grotesk_bold md:text-4xl md:leading-[44px] md:w-[66.6667%]">
            <h2 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
              Your life-changing transformation begins with Mindvalley
              Membership
            </h2>
          </div>
          <div className="box-border caret-transparent w-full mx-auto md:w-[83.3333%]">
            <img
              src="https://storyblok-cdn.mindvalley.com/f/60579/1594x883/c981ac783d/mvcom_hp_aa_devices.png?quality=60&auto=webp&dpr=1&width=1000"
              alt="Mindvalley Membership on various devices"
              className="aspect-[auto_1000_/_563] box-border caret-transparent max-w-full w-full"
            />
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent min-h-fit">
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-4 mx-auto px-4 md:max-w-[1200px] md:mt-6 md:px-0">
          <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit w-full mx-auto md:w-[66.6667%]">
            <p className="box-border caret-transparent mb-4">
              As a Mindvalley Member, you get access to Building an Unstoppable
              Brand - plus extraordinary transformation for every dimension of
              your life.
            </p>
            <p className="box-border caret-transparent mb-4">
              In addition to building your game-changing brand, level up your
              career, wealth, health, relationships, and more with Mindvalley’s
              full curriculum of best-in-class programs:
            </p>
            <p className="box-border caret-transparent mb-4">
              Each one powered by the world’s best teachers.
            </p>
            <p className="box-border caret-transparent mb-4">
              Leading-edge learning tools and technology.
            </p>
            <p className="box-border caret-transparent mb-4">
              And the most passionate personal growth community on the planet.
            </p>
            <p className="box-border caret-transparent">
              Mindvalley Membership gives you everything you need to awaken your
              greatness. And become a better you every day.
            </p>
          </div>
        </div>
      </div>
      <MembershipBenefits />
    </section>
  );
}
