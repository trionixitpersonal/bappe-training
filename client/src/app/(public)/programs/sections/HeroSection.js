import { ViewIcon } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="box-border caret-transparent min-h-fit pt-[50px] md:pt-[104px]">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent">
        <HeroContent />
      </div>
    </section>
  );
};

const HeroContent = () => {
  return (
    <div className="[align-items:normal] box-border caret-transparent flex flex-wrap justify-end min-h-fit pb-12 md:items-center">
      <HeroText />
      <HeroVideo />
    </div>
  );
};

const HeroText = () => {
  return (
    <div className="relative box-border caret-transparent min-h-fit order-2 text-center w-full pt-8 px-4 md:order-1 md:text-left md:w-[33.3333%] md:pt-0 md:px-0">
      <div className="text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit text-center font-grotesk_bold md:text-5xl md:leading-[56px] md:text-left">
        <p className="text-3xl box-border caret-transparent leading-9 text-center md:text-5xl md:leading-[56px] md:text-left">
          Get 50% off Mindvalley membership
        </p>
      </div>
      <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] text-center mt-2 font-grotesk_medium md:text-xl md:leading-6 md:text-left md:mt-4">
        <p className="text-lg box-border caret-transparent leading-[22px] text-center md:text-xl md:leading-6 md:text-left">
          This Black Friday get 50% off Mindvalley Membership and get unlimited
          access to all quests, meditations, trainings, private social network,
          and a lot more
        </p>
      </div>
      <a
        href="https://www.mindvalley.com/membership/blackfriday?itm_source=storefront&itm_campaign=qaap_evergreen&otag=mv.com_qaap_topbanner_programpage%2Ctop_navigation"
        className="text-white items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mt-4 mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] md:mt-6 md:mx-0 hover:bg-purple-700"
      >
        Claim This Offer
      </a>
    </div>
  );
};
const HeroVideo = () => {
  return (
    <div className="box-border caret-transparent min-h-fit order-1 w-full pl-0 md:order-2 md:w-3/5 md:pl-10">
      <div className="box-border caret-transparent">
        <div className="box-border caret-transparent">
          <div className="caret-transparent">
            <div className="relative box-border caret-transparent">
              <div className="box-border caret-transparent">
                <div
                  preload="auto"
                  playsinline="true"
                  autoplay="true"
                  role="region"
                  aria-label="Video Player"
                  className="relative text-white text-[10px] bg-black box-border caret-transparent h-0 leading-[10px] max-w-full align-top w-full overflow-hidden mx-auto pt-[56.25%] rounded-2xl font-arial"
                >
                  <video
                    autoplay=""
                    playsinline="playsinline"
                    preload="auto"
                    src="https://assets.mindvalley.com/api/v1/assets/419adf75-1cab-400c-88b0-0236c32bce03.mp4"
                    muted="muted"
                    className="absolute box-border caret-transparent h-full max-w-full w-full left-0 top-0"
                  >
                    <p className="text-lg bg-black box-border caret-transparent h-[150px] leading-[normal] text-center w-[300px] mx-auto p-5">
                      To view this video please enable JavaScript, and consider
                      upgrading to a web browser that
                      <a
                        href="https://videojs.com/html5-video-support/?otag=top_navigation"
                        className="text-blue-400 box-border caret-transparent hidden hover:decoration-purple-700 hover:underline"
                      >
                        supports HTML5 video
                      </a>
                    </p>
                  </video>
                  <div className="absolute bg-black bg-[url('https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://assets.mindvalley.com/api/v1/assets/10ed1d05-3ab5-4235-baf4-a9006dd41dfe.jpg')] bg-no-repeat bg-contain box-border caret-transparent hidden h-full align-middle bg-center inset-0"></div>
                  <div className="absolute box-border caret-transparent pointer-events-none top-0 bottom-2.5 inset-x-0">
                    <div className="static box-content caret-black inset-auto md:absolute md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:m-[1.5%] md:scroll-m-0 md:scroll-p-[auto] md:inset-0"></div>
                  </div>
                  <button
                    type="button"
                    title="Play Video"
                    className="absolute text-3xl bg-slate-800/70 caret-transparent hidden h-[48.9996px] leading-[45px] text-center w-[90px] border m-auto p-0 rounded-[9px] border-solid border-white left-2.5 right-0 top-2.5 bottom-0"
                  >
                    <span className="box-border caret-transparent before:accent-auto before:box-border before:caret-transparent before:text-white before:block before:text-3xl before:not-italic before:normal-nums before:font-normal before:h-full before:tracking-[normal] before:leading-[45px] before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-center before:indent-[0px] before:normal-case before:visible before:w-full before:border-separate before:left-0 before:top-0 before:font-videojs"></span>
                  </button>
                  <div
                    aria-label="Modal Window"
                    role="dialog"
                    className="absolute bg-[linear-gradient(rgba(0,0,0,0.8),rgba(255,255,255,0))] box-border caret-transparent hidden h-full w-full overflow-auto left-0 top-0"
                  >
                    <div
                      role="document"
                      className="absolute text-xs box-border caret-transparent h-full leading-[18px] w-full z-[1] px-6 py-5 left-0 top-0"
                    ></div>
                  </div>
                  <div
                    aria-label="Caption Settings Dialog"
                    role="dialog"
                    className="absolute bg-slate-800/80 bg-[linear-gradient(rgba(0,0,0,0.8),rgba(255,255,255,0))] box-border caret-transparent hidden h-[70%] w-full overflow-auto left-0 top-0"
                  >
                    <div
                      role="document"
                      className="absolute text-xs box-border caret-transparent grid grid-cols-[1fr_1fr] grid-rows-[1fr] h-full leading-[18px] w-full z-[1] pt-5 px-6 left-0 top-0"
                    >
                      <div className="box-border caret-transparent">
                        <fieldset className="box-border caret-transparent m-[5px] p-[3px]">
                          <legend className="box-border caret-transparent table max-w-full mb-[5px] px-0">
                            Text
                          </legend>
                          <select className="bg-zinc-100 caret-transparent leading-[normal] mr-3 mb-1.5">
                            <option
                              value="#FFF"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              White
                            </option>
                            <option
                              value="#000"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Black
                            </option>
                            <option
                              value="#F00"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Red
                            </option>
                            <option
                              value="#0F0"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Green
                            </option>
                            <option
                              value="#00F"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Blue
                            </option>
                            <option
                              value="#FF0"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Yellow
                            </option>
                            <option
                              value="#F0F"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Magenta
                            </option>
                            <option
                              value="#0FF"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Cyan
                            </option>
                          </select>
                          <span className="box-border caret-transparent inline-block">
                            <select className="bg-zinc-100 caret-transparent leading-[normal] max-w-[87.6px]">
                              <option
                                value="1"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Opaque
                              </option>
                              <option
                                value="0.5"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Semi-Transparent
                              </option>
                            </select>
                          </span>
                        </fieldset>
                        <fieldset className="box-border caret-transparent m-[5px] p-[3px]">
                          <legend className="box-border caret-transparent table max-w-full mb-[5px] px-0">
                            Background
                          </legend>
                          <select className="bg-zinc-100 caret-transparent leading-[normal] mr-3 mb-1.5">
                            <option
                              value="#000"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Black
                            </option>
                            <option
                              value="#FFF"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              White
                            </option>
                            <option
                              value="#F00"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Red
                            </option>
                            <option
                              value="#0F0"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Green
                            </option>
                            <option
                              value="#00F"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Blue
                            </option>
                            <option
                              value="#FF0"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Yellow
                            </option>
                            <option
                              value="#F0F"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Magenta
                            </option>
                            <option
                              value="#0FF"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Cyan
                            </option>
                          </select>
                          <span className="box-border caret-transparent inline-block">
                            <select className="bg-zinc-100 caret-transparent leading-[normal] max-w-[87.6px]">
                              <option
                                value="1"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Opaque
                              </option>
                              <option
                                value="0.5"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Semi-Transparent
                              </option>
                              <option
                                value="0"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Transparent
                              </option>
                            </select>
                          </span>
                        </fieldset>
                        <fieldset className="box-border caret-transparent m-[5px] p-[3px]">
                          <legend className="box-border caret-transparent table max-w-full mb-[5px] px-0">
                            Window
                          </legend>
                          <select className="bg-zinc-100 caret-transparent leading-[normal] mr-3 mb-1.5">
                            <option
                              value="#000"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Black
                            </option>
                            <option
                              value="#FFF"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              White
                            </option>
                            <option
                              value="#F00"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Red
                            </option>
                            <option
                              value="#0F0"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Green
                            </option>
                            <option
                              value="#00F"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Blue
                            </option>
                            <option
                              value="#FF0"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Yellow
                            </option>
                            <option
                              value="#F0F"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Magenta
                            </option>
                            <option
                              value="#0FF"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Cyan
                            </option>
                          </select>
                          <span className="box-border caret-transparent inline-block">
                            <select className="bg-zinc-100 caret-transparent leading-[normal] max-w-[87.6px]">
                              <option
                                value="0"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Transparent
                              </option>
                              <option
                                value="0.5"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Semi-Transparent
                              </option>
                              <option
                                value="1"
                                className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                              >
                                Opaque
                              </option>
                            </select>
                          </span>
                        </fieldset>
                      </div>
                      <div className="box-border caret-transparent">
                        <fieldset className="box-border caret-transparent m-[5px] p-[3px]">
                          <legend className="box-border caret-transparent table max-w-full mb-[5px] px-0">
                            Font Size
                          </legend>
                          <select className="bg-zinc-100 caret-transparent leading-[normal] mr-3 mb-1.5">
                            <option
                              value="0.50"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              50%
                            </option>
                            <option
                              value="0.75"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              75%
                            </option>
                            <option
                              value="1.00"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              100%
                            </option>
                            <option
                              value="1.25"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              125%
                            </option>
                            <option
                              value="1.50"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              150%
                            </option>
                            <option
                              value="1.75"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              175%
                            </option>
                            <option
                              value="2.00"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              200%
                            </option>
                            <option
                              value="3.00"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              300%
                            </option>
                            <option
                              value="4.00"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              400%
                            </option>
                          </select>
                        </fieldset>
                        <fieldset className="box-border caret-transparent m-[5px] p-[3px]">
                          <legend className="box-border caret-transparent table max-w-full mb-[5px] px-0">
                            Text Edge Style
                          </legend>
                          <select className="bg-zinc-100 caret-transparent leading-[normal] mr-3 mb-1.5">
                            <option
                              value="none"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              None
                            </option>
                            <option
                              value="raised"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Raised
                            </option>
                            <option
                              value="depressed"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Depressed
                            </option>
                            <option
                              value="uniform"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Uniform
                            </option>
                            <option
                              value="dropshadow"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Dropshadow
                            </option>
                          </select>
                        </fieldset>
                        <fieldset className="box-border caret-transparent m-[5px] p-[3px]">
                          <legend className="box-border caret-transparent table max-w-full mb-[5px] px-0">
                            Font Family
                          </legend>
                          <select className="bg-zinc-100 caret-transparent leading-[normal] mr-3 mb-1.5">
                            <option
                              value="proportionalSansSerif"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Proportional Sans-Serif
                            </option>
                            <option
                              value="monospaceSansSerif"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Monospace Sans-Serif
                            </option>
                            <option
                              value="proportionalSerif"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Proportional Serif
                            </option>
                            <option
                              value="monospaceSerif"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Monospace Serif
                            </option>
                            <option
                              value="casual"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Casual
                            </option>
                            <option
                              value="script"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Script
                            </option>
                            <option
                              value="small-caps"
                              className="items-center caret-transparent gap-x-1.5 min-h-6 min-w-6 gap-y-1.5"
                            >
                              Small Caps
                            </option>
                          </select>
                        </fieldset>
                      </div>
                      <div className="box-border caret-transparent col-end-[-1] col-start-1 text-right align-bottom">
                        <button
                          type="button"
                          title="restore all settings to the default values"
                          className="text-slate-800 bg-white bg-[linear-gradient(-180deg,rgb(255,255,255)_88%,rgb(115,133,159)_100%)] caret-transparent text-center mr-3 mb-5 p-0 rounded-sm hover:text-slate-800/80 hover:border-slate-800/80"
                        >
                          Reset
                        </button>
                        <button
                          type="button"
                          className="text-slate-800 bg-white bg-[linear-gradient(-180deg,rgb(255,255,255)_88%,rgb(115,133,159)_100%)] caret-transparent text-center p-0 rounded-sm hover:text-slate-800/80 hover:border-slate-800/80"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      title="Close Modal Dialog"
                      className="absolute bg-transparent caret-transparent block shrink-0 h-[30px] text-center w-10 z-[2] p-0 right-0 top-[5px]"
                    >
                      <span className="box-border caret-transparent font-videojs before:accent-auto before:box-border before:caret-transparent before:text-white before:block before:text-lg before:not-italic before:normal-nums before:font-normal before:h-full before:tracking-[normal] before:leading-[30.06px] before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-center before:indent-[0px] before:normal-case before:visible before:w-full before:border-separate before:left-0 before:top-0 before:font-videojs"></span>
                    </button>
                  </div>
                </div>
                <div className="absolute text-4xl font-bold items-center box-border caret-transparent flex h-full justify-center tracking-[0.25px] leading-[44px] text-center w-full z-10 top-0 font-grotesk_bold md:text-6xl md:leading-[68px]">
                  <p className="text-white text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]"></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
