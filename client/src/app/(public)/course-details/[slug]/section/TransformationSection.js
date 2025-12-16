import AcademicFocusCards from "../components/ImpactCards";

export default function TransformationSection() {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div className="box-border caret-transparent grid min-h-fit gap-y-4 text-center w-full mx-auto md:gap-y-6 md:w-[66.6667%]">
            <div className="text-[28px] font-bold box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit font-grotesk_bold md:text-4xl md:leading-[44px]">
              <h3 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                The impact of your all-around transformation
              </h3>
            </div>
            <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_medium md:text-xl md:leading-6">
              <p className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                Extraordinary things happen when you start leveling up every
                area of your life with Mindvalley Membership:
              </p>
            </div>
          </div>
        </div>
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-8 mx-auto px-4 md:max-w-[1200px] md:mt-16 md:px-0">
          <AcademicFocusCards />
        </div>
      </div>
    </section>
  );
}
