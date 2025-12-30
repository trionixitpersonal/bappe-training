import CountUp from "@/components/ui/CountUp";
import { Button } from "@/components/ui/button";
export const SuccessStories = () => {
  return (
    <section className="box-border caret-transparent gap-x-6 grid min-h-fit gap-y-6 overflow-hidden mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-0 md:max-w-[1200px] md:px-9">
        <div className="box-border caret-transparent block md:hidden">
          <img
            src="https://storyblok-cdn.mindvalley.com/f/60579/1125x694/c1804e2775/mvcom_hp_stories_mobile.jpg?quality=60&auto=webp&dpr=1&width=auto"
            alt="Avatars of Bappe Training students"
            className="aspect-[auto_375_/_231] box-border caret-transparent max-w-full w-full rounded-lg"
          />
        </div>
      </div>
      <div className="items-center box-border caret-transparent gap-x-6 grid grid-cols-[repeat(12,minmax(0px,1fr))] max-w-none min-h-fit gap-y-6 w-full mx-auto px-4 md:gap-x-14 md:max-w-[1200px] md:gap-y-14 md:px-0">
        <div className="box-border caret-transparent hidden col-end-[span_12] col-start-[span_12] min-h-0 min-w-0 order-1 -ml-40 md:block md:col-end-[span_4] md:col-start-[span_4] md:min-h-[auto] md:min-w-[auto]">
          <img
            src="https://storyblok-cdn.mindvalley.com/f/60579/1010x1604/3ada6c5e24/mvcom_hp_stories_left.jpg?quality=60&auto=webp&dpr=1&width=523"
            alt="Avatars of Bappe Training students"
            className="aspect-[auto_544_/_864] box-border caret-transparent max-w-full w-full rounded-lg"
          />
        </div>
        <div className="flex flex-col col-end-[span_12] col-start-[span_12] order-2 gap-4 md:col-end-[span_4] md:col-start-[span_4] md:gap-6">
          <div className="flex flex-col items-center">
            <div className="text-5xl font-bold tracking-[0.25px] leading-[56px] text-center font-grotesk_bold md:text-7xl md:leading-[80px]">
              <span className="text-5xl leading-[56px] md:text-7xl md:leading-[80px]">
                <CountUp
                  from={8000}
                  to={15000}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />
              </span>
            </div>
            <div className="text-gray-800 text-xl tracking-[0.25px] leading-6 text-center mt-2 font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px] md:mt-3">
              <p className="text-xl tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
                Case studies of success
              </p>
            </div>
          </div>
          <div className="text-gray-800 hidden tracking-[0.35px] text-center md:block">
            <p className="text-sm md:text-base">
              Bappe Training has some of the highest success rates in the world
              at transforming our learners.
            </p>
          </div>
          <div className="flex justify-center w-full mt-2 md:mt-0">
            <Button variant="default" size="lg" className="w-full md:w-auto">
              Enroll Now
            </Button>
          </div>
        </div>
        <div className="box-border caret-transparent hidden col-end-[span_12] col-start-[span_12] min-h-0 min-w-0 order-3 -mr-40 md:block md:col-end-[span_4] md:col-start-[span_4] md:min-h-[auto] md:min-w-[auto]">
          <img
            src="https://storyblok-cdn.mindvalley.com/f/60579/1192x1712/1c753e40c5/mvcom_hp_stories_right.jpg?quality=60&auto=webp&dpr=1&width=523"
            alt="Avatars of Bappe Training students"
            className="aspect-[auto_544_/_781] box-border caret-transparent max-w-full w-full rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};
