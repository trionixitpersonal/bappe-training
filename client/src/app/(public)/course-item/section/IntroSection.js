import IntroContent from "../components/IntroContent";

export default function IntroSection() {
  return (
    <section className="box-border caret-transparent min-h-fit my-12">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit mt-8 md:mt-16">
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <IntroContent />
        </section>
      </div>
      <div className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <div className="items-start box-border caret-transparent flex flex-wrap max-w-none min-h-fit w-full mx-auto px-4 md:items-center md:max-w-[1200px] md:px-0">
            <div className="box-border caret-transparent min-h-fit w-full mb-7 mx-auto md:w-[66.6667%] md:mb-9">
              <div className="text-2xl font-bold box-border caret-transparent tracking-[0.250001px] leading-[30px] min-h-fit text-center font-grotesk_bold md:text-[28px] md:tracking-[0.25px] md:leading-[34px]">
                <h3 className="text-2xl box-border caret-transparent tracking-[0.250001px] leading-[30px] md:text-[28px] md:tracking-[0.25px] md:leading-[34px]">
                  A step-by-step system for building a brand so powerful, its
                  impact becomes{" "}
                  <em className="text-2xl italic box-border caret-transparent tracking-[0.250001px] leading-[30px] md:text-[28px] md:tracking-[0.25px] md:leading-[34px]">
                    inevitable
                  </em>
                </h3>
              </div>
            </div>
            <div className="box-border caret-transparent min-h-fit w-full mx-auto md:w-[66.6667%]">
              <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit">
                <p className="box-border caret-transparent mb-4">
                  Every brand big and small has a soul.
                </p>
                <p className="box-border caret-transparent mb-4">
                  And its turning point happens when you, the brand’s custodian,
                  uncover that soul: and channel it into what Jeffrey calls{" "}
                  <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
                    market resonance
                  </strong>
                  .
                </p>
                <p className="box-border caret-transparent mb-4">
                  When your brand has market resonance, it doesn’t just have
                  customers: it has devotees.
                </p>
                <p className="box-border caret-transparent mb-4">
                  When your brand has market resonance, it doesn’t just offer
                  products or services: it offers an identity that people rally
                  to.
                </p>
                <p className="box-border caret-transparent mb-4">
                  When your brand has market resonance, it doesn’t just have
                  goals and objectives: its very existence inspires new ways of
                  thinking, of living, and even a new world.
                </p>
                <p className="box-border caret-transparent mb-4">
                  In Building an Unstoppable Brand program, you master every
                  step of creating market resonance for your brand through
                  practical tools you can apply for instant company-wide
                  breakthroughs. Including:
                </p>
                <ul className="relative box-border caret-transparent list-none pl-4">
                  <li className="relative box-border caret-transparent list-disc mb-4 pl-2">
                    <p className="box-border caret-transparent mt-1">
                      Your brand’s most authentic{" "}
                      <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
                        identity
                      </strong>
                      , so you know deeply and intuitively what your brand
                      should look and feel like, beyond just the superficial
                      aspects like logo, colors, and fonts.
                    </p>
                  </li>
                  <li className="relative box-border caret-transparent list-disc mb-4 pl-2">
                    <p className="box-border caret-transparent mt-1">
                      Your brand’s{" "}
                      <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
                        architecture
                      </strong>
                      , so you can start cutting out all the unnecessary
                      projects and distractions that dilute your brand - and
                      instead create a rock-solid brand experience.
                    </p>
                  </li>
                  <li className="relative box-border caret-transparent list-disc mb-4 pl-2">
                    <p className="box-border caret-transparent mt-1">
                      Your brand’s{" "}
                      <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
                        essence
                      </strong>
                      , which clarifies the deepest emotions and frequencies
                      your brand creates in people, and that keeps them
                      instinctively coming back to it.
                    </p>
                  </li>
                  <li className="relative box-border caret-transparent list-disc mb-4 pl-2">
                    <p className="box-border caret-transparent mt-1">
                      Your brand’s{" "}
                      <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
                        universe
                      </strong>
                      : the new world and model of reality shaped by your brand,
                      and that your brand devotees choose to live in every day.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
