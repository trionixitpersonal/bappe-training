import Link from "next/link";
import FeatureCard from "../components/WobbleCard";
export const BusinessSection = () => {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-20 mx-auto px-4 md:max-w-[1200px] md:mt-32 md:px-0">
          <article className="box-border caret-transparent min-h-fit">
            <div className="box-border caret-transparent min-h-fit w-full">
              <div className="box-border caret-transparent min-h-fit text-center w-auto mx-auto md:w-9/12">
                <div className="text-[28px] font-bold box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit font-grotesk_bold md:text-4xl md:leading-[44px]">
                  <h2 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                    Bring Bappe Training to your workplace
                  </h2>
                </div>
                <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit mt-2 mb-8 md:mt-4">
                  <p className="box-border caret-transparent">
                    With over 12 million learners in 100+ different countries,
                    we&#39;ve learned what it takes to help business leaders
                    retain, empower, and engage their best people — to help your
                    people become the best possible versions of themselves so
                    they can give their best at work. Bring the transformational
                    content of Mindvalley to your team to boost performance,
                    increase happiness and improve engagement.
                  </p>
                </div>
              </div>
              <FeatureCard />
              <Link
                href=""
                className="text-white items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mt-8 mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-700"
              >
                Get Mindvalley for business
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
