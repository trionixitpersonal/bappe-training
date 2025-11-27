"use client";

const CookieConsent = () => {
    return (
      <div
        aria-label="Preference center"
        role="region"
        className="fixed bg-white shadow-[rgb(153,153,153)_0px_2px_10px_-3px] box-border caret-transparent hidden h-full max-w-[575px] min-w-full w-2/5 z-[2147483647] overflow-hidden mx-auto rounded-none top-0 inset-x-0 md:h-auto md:min-w-[575px] md:rounded-[2.5px] md:top-[5%]"
      >
        <div
          role="dialog"
          aria-label="Cookie Preference Center"
          className="caret-transparent h-full leading-[normal] text-left"
        >
          <div className="border-b-gray-200 border-l-neutral-900 border-r-neutral-900 border-t-neutral-900 caret-transparent h-[39px] pl-[30px] py-2.5 border-b">
            <div
              role="img"
              aria-label="Company Logo"
              className="items-center bg-no-repeat bg-contain caret-transparent inline-flex h-10 justify-center w-[120px] bg-center"
            >
              <img
                alt="Company Logo"
                src="https://cookie-cdn.cookiepro.com/logos/static/cookiepro_logo.png"
                className="caret-transparent max-h-full max-w-full overflow-hidden"
              />
            </div>
            <button
              aria-label="Close preference center"
              className="absolute text-neutral-600 text-[14.4px] font-bold bg-transparent bg-[url('https://cookie-cdn.cookiepro.com/logos/static/ot_close.svg')] bg-no-repeat bg-size-[10px] caret-transparent block h-11 tracking-[0.144px] leading-[14.4px] max-w-[394px] break-words text-center w-11 z-[1] bg-center mb-4 p-0 rounded-sm right-0 top-2.5 hover:text-zinc-800 hover:border-zinc-800"
            ></button>
          </div>
          <div className="absolute caret-transparent overflow-x-auto overflow-y-scroll w-[calc(100%_-_23px)] ml-2.5 mr-[3px] mt-px pl-0.5 pr-2.5 top-[60px] bottom-[110px] md:w-[calc(100%_-_63px)] md:ml-[30px] md:pr-[30px]">
            <div className="text-stone-500 text-[13.6px] bg-gray-50 caret-transparent hidden leading-[27.2px] border border-emerald-500 my-2.5 p-[5px] rounded-[3px] border-solid">
              <div className="caret-transparent leading-[normal] mr-[5px]">
                <img
                  src="https://c.animaapp.com/mih184p205AriC/assets/icon-5.svg"
                  alt="Icon"
                  className="caret-transparent h-5 w-[30px]"
                />
              </div>
              <span className="caret-transparent leading-[normal]"></span>
            </div>
            <h2 className="text-stone-500 font-bold caret-transparent float-left leading-6 w-full my-2.5">
              Cookie Preference Center
            </h2>
            <div className="text-stone-500 text-[12.992px] caret-transparent clear-both leading-[19.488px] w-full mb-[25px]">
              When you visit any website, it may store or retrieve information on
              your browser, mostly in the form of cookies. This information might
              be about you, your preferences or your device and is mostly used to
              make the site work as you expect it to. The information does not
              usually directly identify you, but it can give you a more
              personalized web experience. Because we respect your right to
              privacy, you can choose not to allow some types of cookies. Click on
              the different category headings to find out more and change our
              default settings. However, blocking some types of cookies may impact
              your experience of the site and the services we are able to offer.
              <br className="caret-transparent" />
              <a
                href="https://www.mindvalley.com/privacy-policy"
                aria-label="More information about your privacy, opens in a new tab"
                className="text-blue-700 caret-transparent underline mr-2 hover:no-underline"
              >
                More information
              </a>
            </div>
            <button className="relative text-white text-[14.4px] font-bold bg-purple-700 caret-transparent tracking-[0.144px] leading-[14.4px] max-w-[394px] -outline-offset-1 break-words text-center w-full border border-purple-700 mr-2.5 mb-[25px] px-[30px] py-3 rounded-[100px] border-solid md:w-auto">
              Accept All
            </button>
            <section className="caret-transparent max-w-none w-full mt-2.5 mx-0 md:max-w-[1200px] md:mt-0 md:mx-auto after:accent-auto after:caret-transparent after:clear-both after:text-neutral-900 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:font-grotesk_regular">
              <h3 className="text-stone-500 font-bold caret-transparent float-left leading-[20.8px] w-full pb-2.5">
                {" "}
                Manage Consent Preferences
              </h3>
              <div className="relative caret-transparent float-left leading-[17.6px] w-[calc(100%_-_2px)] border border-zinc-300 mt-2.5 rounded-sm border-solid">
                <button className="absolute text-neutral-600 text-[14.4px] font-bold bg-transparent caret-transparent block h-full tracking-[0.144px] leading-[14.4px] break-words text-center w-full z-[1] px-[30px] py-3 rounded-[100px] left-0 top-0 hover:text-zinc-800 hover:border-zinc-500"></button>
                <div className="relative items-center caret-transparent flex justify-between leading-[normal] min-h-[25px] w-full py-[11.2px]">
                  <div className="relative text-2xl caret-transparent h-5 w-5 ml-2 mr-[5px] top-0">
                    <span className="absolute bg-slate-700 caret-transparent block w-[10%] rounded-[1px] left-[45%] inset-y-1/4"></span>
                    <span className="absolute bg-slate-700 caret-transparent block h-[10%] rounded-[1px] top-[45%] inset-x-1/4"></span>
                  </div>
                  <h4 className="text-stone-500 text-sm font-bold caret-transparent basis-[0%] grow leading-[21px] max-w-[90%] min-h-[25px] break-words align-middle w-[55%] mx-2">
                    Strictly Necessary Cookies
                  </h4>
                  <div className="relative text-blue-700 text-[13.008px] font-bold caret-transparent float-right leading-[16.9104px] mx-2">
                    Always Active
                  </div>
                </div>
              </div>
              <div className="relative border-b-zinc-300 border-l-zinc-300 border-r-zinc-300 border-t-neutral-900 caret-transparent float-left leading-[17.6px] w-[calc(100%_-_2px)] rounded-sm border-b border-l border-r">
                <button className="absolute text-neutral-600 text-[14.4px] font-bold bg-transparent caret-transparent block h-full tracking-[0.144px] leading-[14.4px] break-words text-center w-full z-[1] px-[30px] py-3 rounded-[100px] left-0 top-0 hover:text-zinc-800 hover:border-zinc-500"></button>
                <div className="relative items-center caret-transparent flex justify-between leading-[normal] min-h-[25px] w-full py-[11.2px]">
                  <div className="relative text-2xl caret-transparent h-5 w-5 ml-2 mr-[5px] top-0">
                    <span className="absolute bg-slate-700 caret-transparent block w-[10%] rounded-[1px] left-[45%] inset-y-1/4"></span>
                    <span className="absolute bg-slate-700 caret-transparent block h-[10%] rounded-[1px] top-[45%] inset-x-1/4"></span>
                  </div>
                  <h4 className="text-stone-500 text-sm font-semibold caret-transparent basis-[0%] grow leading-[21px] max-w-[90%] min-h-[25px] break-words align-middle w-[calc(100%_-_130px)] mx-2">
                    Functional Cookies
                  </h4>
                  <div className="relative caret-transparent z-[1] mx-2 right-0 top-0">
                    <label className="relative font-semibold caret-transparent inline-block h-[25px] opacity-80 pointer-events-none w-[45px]">
                      <span className="absolute font-normal bg-gray-600 caret-transparent block outline-offset-1 border rounded-[20px] border-solid border-white inset-0 before:accent-auto before:bg-white before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[18px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:outline-offset-1 before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:rounded-[20px] before:border-separate before:left-[3px] before:bottom-[3px] before:font-grotesk_regular"></span>
                      <span className="font-normal caret-transparent hidden">
                        Functional Cookies
                      </span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="relative border-b-zinc-300 border-l-zinc-300 border-r-zinc-300 border-t-neutral-900 caret-transparent float-left leading-[17.6px] w-[calc(100%_-_2px)] rounded-sm border-b border-l border-r">
                <button className="absolute text-neutral-600 text-[14.4px] font-bold bg-transparent caret-transparent block h-full tracking-[0.144px] leading-[14.4px] break-words text-center w-full z-[1] px-[30px] py-3 rounded-[100px] left-0 top-0 hover:text-zinc-800 hover:border-zinc-500"></button>
                <div className="relative items-center caret-transparent flex justify-between leading-[normal] min-h-[25px] w-full py-[11.2px]">
                  <div className="relative text-2xl caret-transparent h-5 w-5 ml-2 mr-[5px] top-0">
                    <span className="absolute bg-slate-700 caret-transparent block w-[10%] rounded-[1px] left-[45%] inset-y-1/4"></span>
                    <span className="absolute bg-slate-700 caret-transparent block h-[10%] rounded-[1px] top-[45%] inset-x-1/4"></span>
                  </div>
                  <h4 className="text-stone-500 text-sm font-semibold caret-transparent basis-[0%] grow leading-[21px] max-w-[90%] min-h-[25px] break-words align-middle w-[calc(100%_-_130px)] mx-2">
                    Performance Cookies
                  </h4>
                  <div className="relative caret-transparent z-[1] mx-2 right-0 top-0">
                    <label className="relative font-semibold caret-transparent inline-block h-[25px] opacity-80 pointer-events-none w-[45px]">
                      <span className="absolute font-normal bg-gray-600 caret-transparent block outline-offset-1 border rounded-[20px] border-solid border-white inset-0 before:accent-auto before:bg-white before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[18px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:outline-offset-1 before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:rounded-[20px] before:border-separate before:left-[3px] before:bottom-[3px] before:font-grotesk_regular"></span>
                      <span className="font-normal caret-transparent hidden">
                        Performance Cookies
                      </span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="relative border-b-zinc-300 border-l-zinc-300 border-r-zinc-300 border-t-neutral-900 caret-transparent float-left leading-[17.6px] w-[calc(100%_-_2px)] rounded-sm border-b border-l border-r">
                <button className="absolute text-neutral-600 text-[14.4px] font-bold bg-transparent caret-transparent block h-full tracking-[0.144px] leading-[14.4px] break-words text-center w-full z-[1] px-[30px] py-3 rounded-[100px] left-0 top-0 hover:text-zinc-800 hover:border-zinc-500"></button>
                <div className="relative items-center caret-transparent flex justify-between leading-[normal] min-h-[25px] w-full py-[11.2px]">
                  <div className="relative text-2xl caret-transparent h-5 w-5 ml-2 mr-[5px] top-0">
                    <span className="absolute bg-slate-700 caret-transparent block w-[10%] rounded-[1px] left-[45%] inset-y-1/4"></span>
                    <span className="absolute bg-slate-700 caret-transparent block h-[10%] rounded-[1px] top-[45%] inset-x-1/4"></span>
                  </div>
                  <h4 className="text-stone-500 text-sm font-semibold caret-transparent basis-[0%] grow leading-[21px] max-w-[90%] min-h-[25px] break-words align-middle w-[calc(100%_-_130px)] mx-2">
                    Targeting Cookies
                  </h4>
                  <div className="relative caret-transparent z-[1] mx-2 right-0 top-0">
                    <label className="relative font-semibold caret-transparent inline-block h-[25px] opacity-80 pointer-events-none w-[45px]">
                      <span className="absolute font-normal bg-gray-600 caret-transparent block outline-offset-1 border rounded-[20px] border-solid border-white inset-0 before:accent-auto before:bg-white before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[18px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:outline-offset-1 before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:rounded-[20px] before:border-separate before:left-[3px] before:bottom-[3px] before:font-grotesk_regular"></span>
                      <span className="font-normal caret-transparent hidden">
                        Targeting Cookies
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <section className="absolute caret-transparent hidden w-full top-[60px] bottom-[100px]">
            <div className="caret-transparent w-[calc(100%_-_15px)] ml-[5px] mr-2.5 mt-2.5 md:w-auto md:ml-[30px] md:mr-0 md:mt-0">
              <div className="text-stone-500 font-bold caret-transparent my-2.5">
                <button
                  aria-label="Back"
                  className="text-neutral-600 font-normal bg-transparent caret-transparent tracking-[0.16px] max-w-[394px] break-words text-center p-0 rounded-sm hover:underline"
                >
                  <img
                    src="https://c.animaapp.com/mih184p205AriC/assets/icon-6.svg"
                    alt="Icon"
                    className="caret-transparent h-3 tracking-[normal] text-left w-3 ml-3 md:ml-0"
                  />
                </button>
                <h3 className="caret-transparent inline-block leading-[20.8px] break-words ml-[15px]">
                  Cookie List
                </h3>
              </div>
              <div className="caret-transparent inline-block w-full">
                <div className="relative caret-transparent float-left w-[78%]">
                  <input
                    type="text"
                    name="vendor-search-handler"
                    placeholder="Search…"
                    aria-label="Cookie list search"
                    className="text-[12.8px] box-border caret-transparent block float-left h-[31px] w-full border border-neutral-300 ml-[15px] pl-[15px] pr-[35px] py-1.5 rounded-[50px] border-solid"
                  />
                  <img
                    src="https://c.animaapp.com/mih184p205AriC/assets/icon-7.svg"
                    alt="Icon"
                    className="absolute caret-transparent h-[30px] right-[-15px] w-[30px]"
                  />
                </div>
                <div className="relative caret-transparent float-right right-2.5 md:right-[50px]">
                  <button
                    aria-label="Filter Cookie List"
                    className="relative text-neutral-600 text-[14.4px] font-bold bg-blue-700 caret-transparent h-8 tracking-[0.144px] leading-[14.4px] max-w-[394px] break-words text-center w-8 border border-zinc-400 p-0 rounded-[17px] border-solid hover:text-zinc-800 hover:border-zinc-500"
                  >
                    <img
                      src="https://c.animaapp.com/mih184p205AriC/assets/icon-8.svg"
                      alt="Icon"
                      className="font-normal caret-transparent h-3 tracking-[normal] leading-[normal] text-left w-3 mt-[3px] mx-2.5"
                    />
                  </button>
                </div>
                <div className="absolute bg-white shadow-[rgb(199,197,199)_-3px_-3px_5px_-2px] caret-transparent hidden z-[2147483647] border-[12px] border-solid border-transparent right-[25px] top-[75px] md:right-[55px]"></div>
                <section className="caret-transparent hidden w-full overflow-hidden right-0">
                  <div className="absolute bg-white shadow-[rgb(199,197,199)_0px_0px_12px_2px] caret-transparent h-[90%] max-h-[300px] max-w-xs w-[90%] z-[2147483646] ml-[15px] my-0 pr-2.5 rounded-r-none rounded-l-[3px] left-auto right-2.5 top-[85px] md:max-w-none md:w-[325px] md:ml-0 md:mt-2.5 md:mb-5 md:rounded-r-[3px] md:left-[210px] md:right-auto md:top-auto">
                    <div className="text-blue-700 text-[14.4px] font-bold caret-transparent float-left max-w-[150px] text-ellipsis text-nowrap overflow-hidden mt-5 mb-2.5 pl-[15px] pr-px py-px"></div>
                    <button className="text-stone-500 text-[14.4px] font-bold bg-transparent caret-transparent block float-right tracking-[0.144px] leading-[14.4px] max-w-[200px] break-words text-center w-full border mt-5 mb-2.5 px-px rounded-sm border-solid border-transparent md:w-auto">
                      Clear
                    </button>
                    <div className="caret-transparent clear-both max-h-[calc(100%_-_60px)] overflow-x-hidden overflow-y-auto">
                      <ul className="caret-transparent list-none pl-0">
                        <li className="relative caret-transparent list-disc min-h-5 w-9/12 ml-[25px] mb-2.5 md:ml-[15px] md:mb-[5px]">
                          <div className="caret-transparent">
                            <label className="relative font-medium items-center caret-transparent flex min-h-7 opacity-80 pointer-events-none pl-[30px] before:accent-auto before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:opacity-80 before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border before:border-blue-700 before:rounded-[3px] before:border-separate before:border-solid before:left-1 before:top-1 before:font-grotesk_regular">
                              <span className="text-stone-500 text-[13.6px] font-normal caret-transparent block">
                                checkbox label
                              </span>
                            </label>
                            <span className="relative text-stone-500 text-xs caret-transparent hidden float-left pr-[5px] top-0.5">
                              label
                            </span>
                          </div>
                        </li>
                      </ul>
                      <div className="caret-transparent ml-[15px]">
                        <button className="text-white text-[14.4px] font-bold bg-purple-700 caret-transparent tracking-[0.144px] leading-[14.4px] max-w-[394px] break-words text-center w-full border border-purple-700 mr-[15px] mb-4 px-[30px] py-3 rounded-sm border-solid md:w-auto">
                          Apply
                        </button>
                        <button className="text-white text-[14.4px] font-bold bg-purple-700 caret-transparent tracking-[0.144px] leading-[14.4px] max-w-[394px] break-words text-center w-full border border-purple-700 mb-4 px-[30px] py-3 rounded-sm border-solid md:w-auto">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
            <section className="caret-transparent h-full max-h-[calc(100%_-_96px)] min-w-[95%] w-[calc(100%_-_27px)] overflow-auto mt-0 mx-0 pl-2.5 pr-[5px] md:min-w-0 md:ml-5 md:mr-[7px] md:mt-4 md:px-0">
              <div className="sticky bg-white caret-transparent w-full z-[3] overflow-hidden top-0">
                <div className="relative caret-transparent float-right pr-[9px] md:pr-[23px]">
                  <div className="relative caret-transparent inline-block w-full">
                    <span className="text-stone-500 text-[12.992px] caret-transparent block float-right max-w-[55px] break-words text-center">
                      Consent
                    </span>
                    <span className="text-stone-500 text-[12.992px] caret-transparent block float-right max-w-[100px] break-words text-center pr-2.5">
                      Leg.Interest
                    </span>
                  </div>
                  <div className="relative caret-transparent inline-block w-full z-[1]">
                    <div className="relative caret-transparent float-right h-7 w-7 right-[15px]">
                      <label className="absolute font-medium items-center caret-transparent block h-7 min-h-7 opacity-80 pointer-events-none w-7 before:accent-auto before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:opacity-80 before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border before:border-blue-700 before:rounded-[3px] before:border-separate before:border-solid before:left-1 before:top-1 before:font-grotesk_regular">
                        <span className="text-stone-500 text-[13.6px] font-normal caret-transparent hidden">
                          checkbox label
                        </span>
                      </label>
                      <span className="relative text-stone-500 text-xs caret-transparent hidden float-left pr-[5px] top-0.5">
                        label
                      </span>
                    </div>
                    <div className="relative caret-transparent float-right h-7 w-7 right-[15px]">
                      <label className="absolute font-medium items-center caret-transparent block h-7 min-h-7 opacity-80 pointer-events-none w-7 before:accent-auto before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:opacity-80 before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border before:border-blue-700 before:rounded-[3px] before:border-separate before:border-solid before:left-1 before:top-1 before:font-grotesk_regular">
                        <span className="text-stone-500 text-[13.6px] font-normal caret-transparent hidden">
                          checkbox label
                        </span>
                      </label>
                      <span className="relative text-stone-500 text-xs caret-transparent hidden float-left pr-[5px] top-0.5">
                        label
                      </span>
                    </div>
                    <div className="relative caret-transparent float-right h-7 w-7 right-20">
                      <label className="absolute font-medium items-center caret-transparent block h-7 min-h-7 opacity-80 pointer-events-none w-7 before:accent-auto before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-medium before:h-[18px] before:tracking-[normal] before:leading-[normal] before:list-outside before:list-disc before:opacity-80 before:pointer-events-none before:absolute before:text-left before:indent-[0px] before:normal-case before:visible before:w-[18px] before:border before:border-blue-700 before:rounded-[3px] before:border-separate before:border-solid before:left-1 before:top-1 before:font-grotesk_regular">
                        <span className="text-stone-500 text-[13.6px] font-normal caret-transparent hidden">
                          checkbox label
                        </span>
                      </label>
                      <span className="relative text-stone-500 text-xs caret-transparent hidden float-left pr-[5px] top-0.5">
                        label
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="caret-transparent max-w-none w-full mx-0 md:max-w-[1200px] md:mx-auto after:accent-auto after:caret-transparent after:clear-both after:text-neutral-900 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[normal] after:list-outside after:list-disc after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:font-grotesk_regular">
                <div className="box-border caret-transparent float-left w-full"></div>
              </div>
            </section>
          </section>
          <div className="absolute border-b-neutral-900 border-l-neutral-900 border-r-neutral-900 border-t-zinc-300 caret-transparent max-h-40 w-full border-t bottom-0">
            <div className="caret-transparent text-right">
              <button className="text-white text-xs font-bold bg-purple-700 caret-transparent tracking-[0.12px] leading-3 max-w-none break-words text-center w-full border border-purple-700 mr-5 mt-[19px] mb-4 px-[30px] py-3 rounded-[100px] border-solid md:tracking-[0.96px] md:max-w-[394px] md:w-auto">
                Apply
              </button>
            </div>
            <div className="bg-zinc-100 caret-transparent h-[30px] text-right w-full">
              <a
                href="https://www.cookiepro.com/products/cookie-consent/"
                aria-label="Powered by OneTrust Opens in a new Tab"
                className="text-stone-500 text-xs bg-no-repeat bg-contain caret-transparent inline-block h-[25px] text-left w-[152px] bg-center mr-2.5 mt-[5px] hover:text-neutral-600 hover:border-neutral-600"
              >
                <img
                  alt="Powered by Onetrust"
                  src="https://cookie-cdn.cookiepro.com/logos/static/poweredBy_cp_logo.svg"
                  title="Powered by OneTrust Opens in a new Tab"
                  className="caret-transparent h-4 w-[136px] overflow-hidden"
                />
              </a>
            </div>
          </div>
        </div>
        <iframe
          title="onetrust-text-resize"
          className="absolute caret-transparent top-[-50000px] w-[1600px]"
        ></iframe>
      </div>
    );
};

export default CookieConsent;