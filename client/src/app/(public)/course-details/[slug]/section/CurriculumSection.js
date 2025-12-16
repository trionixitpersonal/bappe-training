import CurriculumBenefits from "../components/CurriculumBenefits";

export const CurriculumSection = () => {
  return (
    <section className="box-border caret-transparent min-h-fit my-12">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <div className="box-border caret-transparent min-h-fit text-center w-full mx-auto md:w-[66.6667%]">
              <div className="text-[28px] font-bold box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit mb-8 font-grotesk_bold md:text-4xl md:leading-[44px] md:mb-12">
                <h2 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                  What you’ll gain from Building an Unstoppable Brand
                </h2>
              </div>
            </div>
          </div>
          <CurriculumBenefits />
        </section>
      </div>
    </section>
  );
};
