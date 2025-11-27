import { VideoPlayer } from "@/compoents/VideoPlayer";

const HeroContent = () => {
  return (
    <div className="relative text-white box-border caret-transparent max-w-none min-h-fit text-center w-full mx-auto pt-20 px-4 md:max-w-[1200px] md:w-[83.3333%] md:px-0">
      <div className="text-5xl font-bold box-border caret-transparent tracking-[0.25px] leading-[56px] min-h-fit mb-3 font-grotesk_bold md:text-7xl md:leading-[80px] md:mb-5">
        <h1 className="text-5xl box-border caret-transparent leading-[56px] md:text-7xl md:leading-[80px]">
          Get 50% off Mindvalley membership
        </h1>
      </div>
      <div className="text-gray-300 text-xl box-border caret-transparent tracking-[0.25px] leading-6 min-h-fit font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
        <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
          This Black Friday get unlimited access to 110+ programs from the
          world&#39;s best teachers
        </p>
      </div>
      <div className="box-border caret-transparent gap-x-3 flex flex-col justify-center min-h-fit gap-y-3 w-auto mt-6 mb-10 mx-auto md:gap-x-5 md:flex-row md:gap-y-5 md:w-6/12 md:mb-12">
        <a
          href="https://www.mindvalley.com/membership/blackfriday?itm_source=mv.com&itm_campaign=qaap_evergreen&otag=mv.com_qaap_hp_header%2Ctop_navigation"
          className="text-purple-700 items-center bg-white shadow-[rgb(255,255,255)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full w-fit px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-white/90 hover:shadow-none"
        >
          Claim your Black Friday offer
        </a>
        <a
          href="https://www.mindvalley.com/programs?itm_source=mv.com&itm_campaign=qaap_evergreen&otag=mv.com_qaap_hp_header%2Ctop_navigation"
          className="text-white items-center shadow-[rgb(255,255,255)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full w-fit px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:text-purple-700 hover:bg-white hover:border-purple-700"
        >
          Explore programs
        </a>
      </div>
    </div>
  );
};

export const Hero = () => {
  return (
    <section className="box-border caret-transparent min-h-fit">
      <span className="box-border caret-transparent hidden"></span>
      <div className="relative box-border caret-transparent">
        {/* Desktop View */}
        <div className="box-border caret-transparent hidden md:block">
          <div className="absolute bg-[url('https://storyblok-cdn.mindvalley.com/f/60579/2880x1970/5e18a1ec75/mvcom_header-bg_d.jpg?quality=60&auto=webp&dpr=1&width=1905')] bg-no-repeat bg-cover box-border caret-transparent h-full min-h-full w-full bg-[position:50%_top] left-0 top-0">
            <picture className="box-border caret-transparent hidden">
              <img alt="" className="box-border caret-transparent max-w-full" />
            </picture>
          </div>
          <div className="bg-[linear-gradient(rgba(250,245,229,0)_55%,rgb(250,244,228))] box-border caret-transparent z-10"></div>
          <div className="box-border caret-transparent min-h-fit py-8 md:pt-10 md:pb-14">
            <HeroContent />
            <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:w-[66.6667%] md:px-0">
              <div className="box-border caret-transparent">
                <div className="box-border caret-transparent">
                  <VideoPlayer />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mobile View */}
        <div className="box-border caret-transparent block md:hidden">
          <div className="absolute bg-[url('https://storyblok-cdn.mindvalley.com/f/60579/2880x1970/5e18a1ec75/mvcom_header-bg_d.jpg?quality=60&auto=webp&dpr=1&width=1905')] bg-no-repeat bg-cover box-border caret-transparent h-full min-h-full w-full bg-[position:50%_top] left-0 top-0"></div>
          <div className="bg-[linear-gradient(rgba(250,245,229,0)_55%,rgb(250,244,228))] box-border caret-transparent z-10 relative"></div>
          <div className="box-border caret-transparent min-h-fit py-8 md:pt-10 md:pb-14 relative z-10">
            <HeroContent />
            <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:w-[66.6667%] md:px-0">
              <div className="box-border caret-transparent">
                <div className="box-border caret-transparent">
                  <VideoPlayer />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
