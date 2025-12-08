import { TrainerGrid } from "../components/TrainerGrid";

export const TrainersSection = () => {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
        <span className="box-border caret-transparent hidden"></span>
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div className="box-border caret-transparent min-h-fit text-center w-full mx-auto">
            <div className="text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit font-grotesk_bold md:text-5xl md:leading-[56px]">
              <h2 className="text-3xl box-border caret-transparent leading-9 md:text-5xl md:leading-[56px]">
                Meet your trainers
              </h2>
            </div>
            <div className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 min-h-fit w-auto mt-4 mx-auto font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px] md:w-9/12 md:mt-6">
              <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
                Learn from the world’s best teachers, authors, and visionaries
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="box-border caret-transparent min-h-fit mt-6 md:mt-8">
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div className="box-border caret-transparent flex flex-wrap w-full">
            <TrainerGrid />
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-8 mx-auto px-4 md:max-w-[1200px] md:px-0">
        <a
          href="https://www.mindvalley.com/trainers?otag=top_navigation"
          className="text-purple-700 items-center shadow-[rgb(122,18,212)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mx-0 px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] md:mx-auto hover:bg-purple-700/10"
        >
          See all authors
        </a>
      </div>
    </section>
  );
};
