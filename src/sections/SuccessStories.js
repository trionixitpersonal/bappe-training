export const SuccessStories = () => {
  return (
    <section className="box-border caret-transparent gap-x-6 grid min-h-fit gap-y-6 overflow-hidden mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-0 md:max-w-[1200px] md:px-9">
        <div className="box-border caret-transparent block md:hidden">
          <img
            src="https://storyblok-cdn.mindvalley.com/f/60579/1125x694/c1804e2775/mvcom_hp_stories_mobile.jpg?quality=60&auto=webp&dpr=1&width=auto"
            alt="Avatars of Mindvalley students"
            className="aspect-[auto_375_/_231] box-border caret-transparent max-w-full w-full rounded-lg"
          />
        </div>
      </div>
      <div className="items-center box-border caret-transparent gap-x-6 grid grid-cols-[repeat(12,minmax(0px,1fr))] max-w-none min-h-fit gap-y-6 w-full mx-auto px-4 md:gap-x-14 md:max-w-[1200px] md:gap-y-14 md:px-0">
        <div className="box-border caret-transparent hidden col-end-[span_12] col-start-[span_12] min-h-0 min-w-0 order-1 -ml-40 md:block md:col-end-[span_4] md:col-start-[span_4] md:min-h-[auto] md:min-w-[auto]">
          <img
            src="https://storyblok-cdn.mindvalley.com/f/60579/1010x1604/3ada6c5e24/mvcom_hp_stories_left.jpg?quality=60&auto=webp&dpr=1&width=523"
            alt="Avatars of Mindvalley students"
            className="aspect-[auto_544_/_864] box-border caret-transparent max-w-full w-full rounded-lg"
          />
        </div>
        <div className="box-border caret-transparent gap-x-5 grid col-end-[span_12] col-start-[span_12] min-h-fit order-2 gap-y-5 md:gap-x-6 md:col-end-[span_4] md:col-start-[span_4] md:gap-y-6">
          <div className="box-border caret-transparent min-h-fit">
            <div className="text-5xl font-bold box-border caret-transparent tracking-[0.25px] leading-[56px] text-center font-grotesk_bold md:text-7xl md:leading-[80px]">
              <span className="text-5xl box-border caret-transparent leading-[56px] md:text-7xl md:leading-[80px]">
                25,081{" "}
              </span>
            </div>
            <div className="text-gray-800 text-xl box-border caret-transparent tracking-[0.25px] leading-6 min-h-fit text-center mt-1 font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px] md:mt-1.5">
              <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
                Case studies of success
              </p>
            </div>
          </div>
          <div className="text-gray-800 box-border caret-transparent hidden tracking-[0.35px] min-h-fit min-w-0 text-start md:block md:min-w-[auto] md:text-center">
            <p className="box-border caret-transparent text-start md:text-center">
              Mindvalley has some of the highest success rates in the world at
              transforming our learners. Browse case studies and stories of
              success on{" "}
              <a
                href="https://stories.mindvalley.com/?otag=top_navigation"
                className="text-purple-700 font-bold box-border caret-transparent text-start md:text-center hover:underline"
              >
                stories.mindvalley.com
              </a>
              .
            </p>
          </div>
          <div className="box-border caret-transparent min-h-fit w-6/12 mx-auto md:w-full">
            <a
              href="https://stories.mindvalley.com/?itm_source=mv.com&itm_campaign=evergreen&otag=mv.com_hp%2Ctop_navigation"
              className="text-purple-700 items-center shadow-[rgb(122,18,212)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-700/10"
            >
              Read stories
            </a>
          </div>
        </div>
        <div className="box-border caret-transparent hidden col-end-[span_12] col-start-[span_12] min-h-0 min-w-0 order-3 -mr-40 md:block md:col-end-[span_4] md:col-start-[span_4] md:min-h-[auto] md:min-w-[auto]">
          <img
            src="https://storyblok-cdn.mindvalley.com/f/60579/1192x1712/1c753e40c5/mvcom_hp_stories_right.jpg?quality=60&auto=webp&dpr=1&width=523"
            alt="Avatars of Mindvalley students"
            className="aspect-[auto_544_/_781] box-border caret-transparent max-w-full w-full rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};