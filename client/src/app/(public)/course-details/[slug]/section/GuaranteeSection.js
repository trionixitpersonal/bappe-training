export default function GuaranteeSection() {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto pt-20 px-4 md:max-w-[1200px] md:pt-0 md:px-0">
          <div className="box-border caret-transparent min-h-fit w-full mx-auto md:w-[83.3333%]">
            <div className="bg-purple-500/10 box-border caret-transparent min-h-fit p-6 rounded-2xl md:p-16">
              <div className="box-border caret-transparent gap-x-[normal] grid grid-cols-[1fr] grid-rows-[160px_1fr] min-h-fit gap-y-4 -mt-24 md:gap-x-6 md:grid-cols-[minmax(180px,200px)_1fr] md:grid-rows-[1fr] md:mt-0">
                <div className="box-border caret-transparent">
                  <img
                    src="https://res.cloudinary.com/mindvalley/image/upload/v1646192801/badges/badge_refund_15days.svg"
                    alt="Put a good description of the photo here"
                    className="aspect-[auto_160_/_160] box-border caret-transparent max-w-full mx-auto"
                  />
                </div>
                <div className="box-border caret-transparent min-h-fit text-center md:text-left">
                  <div className="text-[22px] font-bold box-border caret-transparent tracking-[0.249999px] leading-[26px] min-h-fit text-center font-grotesk_bold md:text-2xl md:tracking-[0.250001px] md:leading-[30px] md:text-left">
                    <p className="text-[22px] box-border caret-transparent tracking-[0.249999px] leading-[26px] text-center md:text-2xl md:tracking-[0.250001px] md:leading-[30px] md:text-left">
                      Try it for 15 days risk free{" "}
                    </p>
                  </div>
                  <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit text-center mt-1 md:text-left">
                    <p className="box-border caret-transparent text-center mb-4 md:text-left">
                      Remember you don’t have to say YES right now. You only
                      have to say MAYBE. Go through the materials for{" "}
                      <strong className="font-bold box-border caret-transparent tracking-[0.25px] text-center font-grotesk_bold md:text-left">
                        15 days risk-free from the day of purchase
                      </strong>
                      .{" "}
                    </p>
                    <p className="box-border caret-transparent text-center md:text-left">
                      You can refund yourself anytime with one click. No emails,
                      no phone calls, no hassle. Just reach out through our{" "}
                      <a
                        href="https://www.mindvalley.com/refund?itm_source=storefront&itm_campaign=ub_evergreen&otag=storefront_ub%2Ctop_navigation"
                        className="text-purple-700 box-border caret-transparent text-center md:text-left hover:underline"
                      >
                        Refund Page
                      </a>
                      and get a full, friendly and fast refund. No questions
                      asked.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
