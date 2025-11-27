'use client';

function EmailForm() {
  return (
    <div className="box-border caret-transparent w-full mt-4 md:mt-6">
      <form className="box-border caret-transparent" onSubmit={(e) => e.preventDefault()}>
        <div className="relative [align-items:normal] box-border caret-transparent gap-x-4 grid grid-cols-[1fr] min-w-[200px] gap-y-4 md:items-center md:grid-cols-[1fr_auto]">
          <div className="relative box-border caret-transparent col-end-auto col-start-auto md:col-end-[span_1] md:col-start-[span_1]">
            <input
              id="email-input"
              placeholder="Your email address"
              name="email-input"
              type="email"
              required
              aria-label="Your email address"
              className="box-border caret-transparent tracking-[0.25px] leading-5 min-h-[45px] w-full border border-gray-400 pt-[18.4px] pb-1 px-4 rounded-lg border-solid font-grotesk_medium md:min-h-[55px] md:pt-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            />
            <label htmlFor="email-input" className="absolute box-border caret-transparent block tracking-[0.25px] leading-5 text-ellipsis text-nowrap w-full overflow-hidden px-4 left-0 top-3 bottom-0 font-grotesk_medium md:top-[17px] pointer-events-none">
              Your email address
            </label>
          </div>
          <div className="relative box-border caret-transparent col-end-[span_1] col-start-[span_1]">
            <div className="box-border caret-transparent flex justify-start">
              <button 
                type="submit"
                className="text-white items-center bg-transparent bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-w-full text-center w-full px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] md:w-fit hover:bg-purple-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                aria-label="Subscribe to newsletter"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function NewsletterSignup() {
  return (
    <div className="bg-none box-border caret-transparent min-h-fit py-0 md:bg-[linear-gradient(0deg,rgb(232,249,241)_0%,rgb(254,237,237)_100%)] md:py-24">
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-10">
        <div className="bg-[linear-gradient(rgb(254,237,237),rgb(232,249,241))] box-border caret-transparent gap-x-4 flex flex-col grid-cols-[repeat(12,minmax(0px,1fr))] min-h-fit gap-y-4 overflow-hidden rounded-2xl md:gap-x-16 md:grid md:gap-y-16 md:rounded-lg">
          <div className="box-border caret-transparent col-end-[span_4] col-start-[span_4] min-h-fit">
            <div className="relative box-border caret-transparent hidden w-full overflow-hidden rounded-2xl md:block before:accent-auto before:bg-[linear-gradient(rgba(255,255,255,0),rgb(0,0,0))] before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[55%] before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-10 before:rounded-2xl before:border-separate before:bottom-0 before:inset-x-0 before:font-grotesk_regular">
              <div className="absolute items-center box-border caret-transparent grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-2 z-20 px-4 py-5 bottom-0 inset-x-0">
                <div className="box-border caret-transparent min-h-0 min-w-0 mx-auto md:min-h-[auto] md:min-w-[auto]">
                  <img
                    src="https://res.cloudinary.com/mindvalley/image/upload/v1639386266/mvcom/Author Name/type_vishen.svg"
                    alt="Vishen Lakhiani"
                    className="aspect-[auto_243_/_68] box-border caret-transparent max-h-full max-w-full w-full"
                  />
                </div>
                <div className="text-white text-xs box-border caret-transparent tracking-[0.35px] leading-4 min-h-fit min-w-0 text-center font-grotesk_medium md:min-w-[auto]">
                  <p className="box-border caret-transparent tracking-[0.25px] md:tracking-[0.35px]">
                    Founder and CEO of Mindvalley
                  </p>
                </div>
              </div>
              <div className="box-border caret-transparent">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/1536x2300/bddf3ec3ac/04-author-vishen.webp?quality=60&auto=webp&dpr=1&width=331"
                  alt="Vishen Lakhiani, Founder and CEO of Mindvalley"
                  className="box-border caret-transparent max-w-full w-full rounded-2xl"
                />
              </div>
            </div>
            <div className="relative box-border caret-transparent block w-full overflow-hidden rounded-2xl md:hidden before:accent-auto before:bg-[linear-gradient(rgba(255,255,255,0),rgb(0,0,0))] before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[55%] before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-10 before:rounded-2xl before:border-separate before:bottom-0 before:inset-x-0 before:font-grotesk_regular">
              <div className="absolute items-center box-border caret-transparent grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-2 z-20 px-4 py-5 bottom-0 inset-x-0">
                <div className="box-border caret-transparent min-h-[auto] min-w-[auto] mx-auto md:min-h-0 md:min-w-0">
                  <img
                    src="https://res.cloudinary.com/mindvalley/image/upload/v1639386266/mvcom/Author Name/type_vishen.svg"
                    alt="Vishen Lakhiani"
                    className="aspect-[auto_243_/_68] box-border caret-transparent max-h-full max-w-full w-full"
                  />
                </div>
                <div className="text-white text-xs box-border caret-transparent tracking-[0.35px] leading-4 min-h-fit min-w-[auto] text-center font-grotesk_medium md:min-w-0">
                  <p className="box-border caret-transparent tracking-[0.25px] md:tracking-[0.35px]">
                    Founder and CEO of Mindvalley
                  </p>
                </div>
              </div>
              <div className="box-border caret-transparent">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/685x682/e94717aa3f/vishen-2_3.png?quality=60&auto=webp&dpr=1&width=auto"
                  alt="Vishen Lakhiani, Founder and CEO of Mindvalley"
                  className="bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.2)_20%,rgba(255,255,255,0.5)_60%,rgba(255,255,255,0))] bg-no-repeat bg-contain box-border caret-transparent max-w-full w-full rounded-2xl"
                />
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent col-end-[span_8] col-start-[span_8] min-h-fit pb-5 px-4 md:pl-2 md:pr-0 md:pb-0">
            <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit font-grotesk_medium md:text-6xl md:leading-[68px]">
              <h2 className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
                Become 1% Better Every Day
              </h2>
            </div>
            <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit mt-4 font-grotesk_medium md:text-xl md:leading-6 md:mt-6">
              <p className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                Upgrade Your Mind. Elevate Your Life. Shape the Future.
              </p>
            </div>
            <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit my-4 md:mt-6 md:mb-12">
              <p className="box-border caret-transparent">
                <span className="box-border caret-transparent">
                  Welcome to Mindvalley Daily. We’ll send you the latest
                  breakthroughs in personal growth, performance, and
                  transformation—straight to your inbox
                </span>
              </p>
            </div>
            <div className="box-border caret-transparent max-w-xl min-h-fit w-full">
              <div className="box-border caret-transparent h-full w-full">
                <div className="box-border caret-transparent">
                  <EmailForm />
                  <div className="box-border caret-transparent min-h-fit">
                    <div className="text-gray-800 text-xs box-border caret-transparent tracking-[0.5px] leading-4 min-h-fit mt-4">
                      <p className="box-border caret-transparent">
                        Your data is safe with us. Unsubscribe anytime.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="box-border caret-transparent hidden h-full w-full">
                  <div className="box-border caret-transparent min-h-fit">
                    <div className="box-border caret-transparent tracking-[0.25px] leading-5 min-h-fit font-grotesk_medium">
                      <p className="box-border caret-transparent">
                        Thank you for subscribing!
                      </p>
                    </div>
                    <div className="text-gray-800 text-xs box-border caret-transparent tracking-[0.5px] leading-4 min-h-fit mt-4">
                      <p className="box-border caret-transparent">
                        Stay tuned for updates straight to your inbox!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
