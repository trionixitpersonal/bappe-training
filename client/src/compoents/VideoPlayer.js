export const VideoPlayer = () => {
    return (
      <div className="caret-transparent">
        <div className="relative box-border caret-transparent">
          <div className="box-border caret-transparent">
            <div
              role="region"
              aria-label="Video Player"
              className="relative text-white text-[10px] bg-black box-border caret-transparent h-0 leading-[10px] max-w-full align-top w-full overflow-hidden mx-auto pt-[56.25%] rounded-2xl font-arial"
            >
              <video
                autoPlay
                playsInline
                preload="auto"
                role="application"
                src="https://assets.mindvalley.com/api/v1/assets/a3a4ad34-fc2e-43d3-b6d3-6919ef23b796.mp4"
                muted
                className="absolute box-border caret-transparent h-full max-w-full w-full left-0 top-0"
              >
                <p className="text-lg bg-black box-border caret-transparent h-[150px] leading-[normal] text-center w-[300px] mx-auto p-5">
                  To view this video please enable JavaScript, and consider
                  upgrading to a web browser that
                </p>
              </video>
              <div className="absolute bg-black bg-[url('https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_1200/https://assets.mindvalley.com/api/v1/assets/10ed1d05-3ab5-4235-baf4-a9006dd41dfe.jpg')] bg-no-repeat bg-contain box-border caret-transparent hidden h-full align-middle bg-center inset-0"></div>
              <div className="absolute box-border caret-transparent pointer-events-none top-0 bottom-2.5 inset-x-0">
                <div className="absolute box-border caret-transparent m-[1.5%] inset-0"></div>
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
                      <select className="bg-zinc-100 caret-transparent leading-[normal] opacity-70 mr-3 mb-1.5">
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
                        <select className="bg-zinc-100 caret-transparent leading-[normal] max-w-[87.6px] opacity-70">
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
                      <select className="bg-zinc-100 caret-transparent leading-[normal] opacity-70 mr-3 mb-1.5">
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
                        <select className="bg-zinc-100 caret-transparent leading-[normal] max-w-[87.6px] opacity-70">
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
                      <select className="bg-zinc-100 caret-transparent leading-[normal] opacity-70 mr-3 mb-1.5">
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
                        <select className="bg-zinc-100 caret-transparent leading-[normal] max-w-[87.6px] opacity-70">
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
                      <select className="bg-zinc-100 caret-transparent leading-[normal] opacity-70 mr-3 mb-1.5">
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
                      <select className="bg-zinc-100 caret-transparent leading-[normal] opacity-70 mr-3 mb-1.5">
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
                      <select className="bg-zinc-100 caret-transparent leading-[normal] opacity-70 mr-3 mb-1.5">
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
              <p className="text-white text-4xl box-border caret-transparent leading-[44px] min-h-0 min-w-0 md:text-6xl md:leading-[68px] md:min-h-[auto] md:min-w-[auto]"></p>
            </div>
          </div>
        </div>
      </div>
    );
  };
  