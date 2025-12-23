import { CategoryFilter } from "../../../../components/ui/CategoryFilter";

export const ExploreCategorySection = () => {
  return (
    <section className="box-border caret-transparent min-h-fit mt-8 md:mt-16">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
        <div className="box-border caret-transparent grid min-h-fit gap-y-6 text-center w-full mx-auto md:w-[66.6667%]">
          <div className="text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit font-grotesk_bold md:text-5xl md:leading-[56px]">
            <h2 className="text-3xl box-border caret-transparent leading-9 md:text-5xl md:leading-[56px]">
              Explore by category
            </h2>
          </div>
          <div className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 min-h-fit mb-4 font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
            <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
              Select up to 3 areas of growth to see your personalised program
              recommendations
            </p>
          </div>
        </div>
      </div>
      <CategoryFilter />
    </section>
  );
};
