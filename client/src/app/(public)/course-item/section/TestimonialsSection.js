import TestimonialCards from "../components/TestimonialCards";

export default function TestimonialsSection() {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit mt-16 md:mt-20">
        <div className="box-border caret-transparent min-h-fit">
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <div className="text-2xl font-bold box-border caret-transparent tracking-[0.250001px] leading-[30px] min-h-fit text-center w-full mx-auto font-grotesk_bold md:text-[28px] md:tracking-[0.25px] md:leading-[34px] md:w-[66.6667%]">
              <h3 className="text-2xl box-border caret-transparent tracking-[0.250001px] leading-[30px] md:text-[28px] md:tracking-[0.25px] md:leading-[34px]">
                What students say about the program
              </h3>
            </div>
          </div>
          <div className="box-border caret-transparent max-w-none w-full mt-8 mx-auto md:max-w-[1200px] md:mt-10">
            <TestimonialCards />
          </div>
        </div>
      </div>
    </section>
  );
}
