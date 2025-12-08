export default function StatsBar() {
  return (
    <section className="bg-gray-100 box-border caret-transparent">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 py-6 md:max-w-[1200px] md:px-0 md:py-10">
        <div className="box-border caret-transparent gap-x-0 grid grid-cols-[1fr] justify-center gap-y-3 w-full mx-auto md:gap-x-3 md:grid-cols-[repeat(2,minmax(max-content,1fr)_1px)_minmax(max-content,1fr)] md:gap-y-0 md:w-[66.6667%]">
          <div className="box-border caret-transparent flex w-full md:block">
            <div className="items-center box-border caret-transparent flex flex-wrap justify-normal min-h-[auto] min-w-[auto] md:justify-center md:min-h-0 md:min-w-0">
              <div className="box-border caret-transparent mr-2 md:mr-3">
                <img
                  src="https://res.cloudinary.com/mindvalley/image/upload/v1586763030/MV-Launches/template/ico-solid-timer.svg"
                  alt="Clock Icon"
                  className="aspect-[auto_22_/_22] box-border caret-transparent h-auto max-w-full w-[22px] md:h-8 md:w-auto"
                />
              </div>
              <div className="text-base font-bold box-border caret-transparent tracking-[0.25px] leading-[21px] font-grotesk_bold md:text-[28px] md:leading-8">
                <p className="text-base box-border caret-transparent leading-[21px] mb-4 md:text-[28px] md:leading-8"></p>
                <p className="text-base box-border caret-transparent leading-[21px] mb-4 md:text-[28px] md:leading-8">
                  <span className="text-base box-border caret-transparent leading-[21px] md:text-[28px] md:leading-8">
                    4.6 hours
                  </span>
                </p>
                <p className="text-base box-border caret-transparent leading-[21px] md:text-[28px] md:leading-8"></p>
              </div>
            </div>
            <div className="text-neutral-900 text-sm items-center box-border caret-transparent flex tracking-[0.249999px] leading-[19px] min-h-[auto] min-w-[auto] normal-case mt-0 pl-[4.4px] font-grotesk_medium md:text-gray-600 md:text-xs md:justify-center md:tracking-[0.95px] md:leading-5 md:min-h-0 md:min-w-0 md:uppercase md:mt-1 md:pl-0">
              <p className="text-neutral-900 text-sm box-border caret-transparent tracking-[0.249999px] leading-[19px] normal-case md:text-gray-600 md:text-xs md:tracking-[0.95px] md:leading-5 md:uppercase">
                of Training
              </p>
            </div>
          </div>
          <div className="box-border caret-transparent hidden min-h-0 min-w-0 md:block md:min-h-[auto] md:min-w-[auto]">
            <hr className="text-zinc-500 bg-gray-400 caret-transparent h-full w-px" />
          </div>
          <div className="box-border caret-transparent flex w-full md:block">
            <div className="items-center box-border caret-transparent flex flex-wrap justify-normal min-h-[auto] min-w-[auto] md:justify-center md:min-h-0 md:min-w-0">
              <div className="box-border caret-transparent mr-2 md:mr-3">
                <img
                  src="https://res.cloudinary.com/mindvalley/image/upload/v1586763030/MV-Launches/template/ico-solid-calendar.svg"
                  alt="Calendar Icon"
                  className="aspect-[auto_22_/_22] box-border caret-transparent h-auto max-w-full w-[22px] md:h-8 md:w-auto"
                />
              </div>
              <div className="text-base font-bold box-border caret-transparent tracking-[0.25px] leading-[21px] font-grotesk_bold md:text-[28px] md:leading-8">
                <p className="text-base box-border caret-transparent leading-[21px] mb-4 md:text-[28px] md:leading-8"></p>
                <p className="text-base box-border caret-transparent leading-[21px] mb-4 md:text-[28px] md:leading-8">
                  <span className="text-base box-border caret-transparent leading-[21px] md:text-[28px] md:leading-8">
                    Start Today
                  </span>
                </p>
                <p className="text-base box-border caret-transparent leading-[21px] md:text-[28px] md:leading-8"></p>
              </div>
            </div>
            <div className="text-neutral-900 text-sm items-center box-border caret-transparent flex tracking-[0.249999px] leading-[19px] min-h-[auto] min-w-[auto] normal-case mt-0 pl-[4.4px] font-grotesk_medium md:text-gray-600 md:text-xs md:justify-center md:tracking-[0.95px] md:leading-5 md:min-h-0 md:min-w-0 md:uppercase md:mt-1 md:pl-0">
              <p className="text-neutral-900 text-sm box-border caret-transparent tracking-[0.249999px] leading-[19px] normal-case md:text-gray-600 md:text-xs md:tracking-[0.95px] md:leading-5 md:uppercase">
                Instant Access
              </p>
            </div>
          </div>
          <div className="box-border caret-transparent hidden min-h-0 min-w-0 md:block md:min-h-[auto] md:min-w-[auto]">
            <hr className="text-zinc-500 bg-gray-400 caret-transparent h-full w-px" />
          </div>
          <div className="box-border caret-transparent w-full mt-2 md:mt-0">
            <a
              href="https://www.mindvalley.com/branding?itm_source=storefront&itm_campaign=ub_evergreen&otag=storefront_ub,top_navigation#join-the-program"
              className="text-white items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-700"
            >
              Join the program
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
