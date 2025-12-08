import { CategoryGrid } from "../components/CategoryGrid";

export const CategoryContent = () => {
  return (
    <div className="box-border caret-transparent mt-8 md:mt-16">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
        <h3 className="text-[22px] font-bold box-border caret-transparent tracking-[0.25px] leading-[26px] font-grotesk_bold md:text-2xl md:leading-[30px]">
          Mind
        </h3>
        <p className="text-gray-800 box-border caret-transparent tracking-[0.35px] mt-2">
          Upgrade your belief systems and inner programming. Retune your
          mindset. Harness your mind to transform your reality.
        </p>
      </div>
      <section className="box-border caret-transparent max-w-none w-full mx-auto px-0 md:max-w-[1200px] md:px-9">
        <CategoryGrid />
        <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <a
            href="https://www.mindvalley.com/programs/mind?otag=top_navigation"
            className="text-purple-700 text-xs items-center shadow-[rgb(122,18,212)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-9 justify-center tracking-[0.35px] leading-4 min-h-fit min-w-full text-center w-fit mt-4 mx-auto px-[18px] py-[9px] rounded-[999px] font-grotesk_medium md:min-w-40 md:mt-6 hover:bg-purple-700/10"
          >
            See more details
          </a>
        </div>
      </section>
    </div>
  );
};
