import StatsCards from "./StatsCards";

export default function IntroContent() {
  return (
    <article className="box-border caret-transparent flex flex-wrap-reverse justify-normal max-w-none min-h-fit w-full mx-auto px-4 md:flex-wrap md:justify-between md:max-w-[1200px] md:px-0">
      <div className="box-border caret-transparent min-h-fit w-full md:w-[66.6667%]">
        <div className="text-lg font-bold box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_bold md:text-xl md:leading-6">
          <p className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
            A program for entrepreneurs and marketers looking to build a brand
            that commands next-level growth, loyalty, and impact
          </p>
        </div>
        <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit mt-4">
          <p className="box-border caret-transparent mb-4">
            When a brand is operating at its peak, it doesn’t just reap
            extraordinary profits and market share: but also becomes a catalyst
            for something far greater.
          </p>
          <p className="box-border caret-transparent mb-4">
            Great brands wield great influence. Brands like Apple, Disney, and
            Harley Davidson transform people’s thoughts and identities. They
            spark global movements. They create inspiring role models. And they
            reward their custodians with limitless opportunities to grow, give
            back, and make an impact.{" "}
          </p>
          <p className="box-border caret-transparent mb-4">
            <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
              But if you’re in charge of a brand or business, you’ll know how
              challenging it can be to unlock its full potential.
            </strong>
          </p>
          <p className="box-border caret-transparent mb-4">
            Maybe you’ve studied{" "}
            <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
              branding experts
            </strong>
            and tried to apply their knowledge.
          </p>
          <p className="box-border caret-transparent mb-4">
            You might have engaged costly{" "}
            <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
              branding agencies
            </strong>
            to help you uncover your brand’s identity and competitive advantage.
          </p>
          <p className="box-border caret-transparent mb-4">
            And you may have even asked your{" "}
            <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
              customers and leads
            </strong>
            to help you refine your offer and messaging.
          </p>
          <p className="box-border caret-transparent mb-4">
            But according to visionary brand architect Jeffrey Perlman, the key
            to unleashing an Unstoppable Brand lies nowhere else but with the
            person closest to it:
          </p>
          <p className="box-border caret-transparent mb-4">
            <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
              You.
            </strong>
          </p>
          <p className="box-border caret-transparent mb-4">
            Jeffrey is widely regarded as one of today’s most gifted brand
            builders, having transformed Zumba from a tiny startup into a global
            fitness phenomenon worth $550 million.
          </p>
          <p className="box-border caret-transparent mb-4">
            Even Mindvalley’s growth into the world’s leading personal
            transformation company is the result of Jeffrey’s branding work:
            from our messaging, to our mission, to how you feel when you study a
            Mindvalley program or attend a Mindvalley event.{" "}
          </p>
          <p className="box-border caret-transparent mb-4">
            Jeffrey’s signature approach to branding has given rise to legendary
            brands that become household names. Yet it’s also unlike anything
            you’ll find from any other branding agency or expert.
          </p>
          <p className="box-border caret-transparent">
            And through this program, he guides you through every step of his
            system: so you too - no matter where you’re at today - can build
            your own Unstoppable Brand.
          </p>
        </div>
      </div>
      <div className="box-border caret-transparent min-h-fit w-full md:w-3/12">
        <StatsCards />
      </div>
    </article>
  );
}
