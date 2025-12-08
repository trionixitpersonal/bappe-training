import PathCards from "../components/PathCards";

export default function LearningPathSection() {
  return (
    <section className="box-border caret-transparent min-h-fit mt-16 md:mt-20">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <div className="bg-[linear-gradient(rgb(249,250,251),rgba(255,255,255,0))] box-border caret-transparent min-h-fit pt-12 md:pt-16">
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <div className="box-border caret-transparent grid min-h-fit gap-y-4 text-center w-full mx-auto md:w-[66.6667%]">
              <div className="text-[28px] font-bold box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit font-grotesk_bold md:text-4xl md:leading-[44px]">
                <h3 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                  Here’s what your personal growth path could look like...
                </h3>
              </div>
              <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_medium md:text-xl md:leading-6">
                <p className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                  After Building an Unstoppable Brand, continue your journey
                  with Mindvalley programs for other dimensions of your life:
                </p>
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-8 mx-auto px-4 md:max-w-[1200px] md:mt-16 md:px-0">
            <PathCards />
          </div>
        </div>
      </div>
    </section>
  );
}
