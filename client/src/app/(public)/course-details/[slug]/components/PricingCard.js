export default function PricingCard() {
  return (
    <div className="box-border caret-transparent">
      <div className="box-border caret-transparent">
        <div className="bg-white shadow-[rgba(0,0,0,0.1)_0px_5px_20px_0px] box-border caret-transparent rounded-2xl">
          <div className="box-border caret-transparent">
            <div className="items-center box-border caret-transparent flex pt-5 px-6 md:px-10">
              <div className="box-border caret-transparent min-h-0 min-w-0 mr-1 md:min-h-[auto] md:min-w-[auto]">
                <div className="items-center bg-white box-border caret-transparent gap-x-px flex gap-y-px border border-gray-300 p-1 rounded-full border-solid">
                  <div className="box-border caret-transparent min-h-0 min-w-0 text-center md:min-h-[auto] md:min-w-[auto]">
                    <button className="text-xs bg-transparent caret-transparent h-7 tracking-[0.35px] leading-4 w-full px-3 py-1.5 font-grotesk_medium hover:bg-violet-50 hover:rounded-[100px]">
                      Monthly
                    </button>
                  </div>
                  <div className="box-border caret-transparent min-h-0 min-w-0 text-center md:min-h-[auto] md:min-w-[auto]">
                    <button className="text-white text-xs items-center bg-transparent bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] caret-transparent flex h-7 justify-center tracking-[0.35px] leading-4 w-full px-3 py-1.5 rounded-[999px] font-grotesk_medium hover:bg-purple-700">
                      Yearly
                    </button>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 break-words md:min-h-[auto] md:min-w-[auto]">
                <div className="text-white text-xs font-medium items-center bg-emerald-600 box-border caret-transparent gap-x-1 grid grid-cols-[1fr] tracking-[0.35px] leading-4 break-words gap-y-1 w-fit px-2 py-1 rounded-bl rounded-br rounded-tl rounded-tr font-grotesk_medium">
                  Best Value
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent pt-5 px-6 md:px-10">
              <p className="text-gray-600 text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] font-grotesk_medium md:text-xl md:leading-6">
                Mindvalley Membership
              </p>
            </div>
            <div className="box-border caret-transparent pt-2 pb-3 px-6 md:px-10">
              <div className="items-start box-border caret-transparent flex flex-col text-center mb-2">
                <p className="text-3xl font-bold items-baseline box-border caret-transparent flex tracking-[0.25px] leading-9 min-h-0 min-w-0 font-grotesk_bold md:text-5xl md:leading-[56px] md:min-h-[auto] md:min-w-[auto]">
                  $199
                  <span className="text-sm font-normal box-border caret-transparent block tracking-[0.249999px] leading-[18px] min-h-0 min-w-0 font-grotesk_medium md:min-h-[auto] md:min-w-[auto]">
                    /year
                  </span>
                </p>
              </div>
              <div className="text-gray-600 text-[10px] box-border caret-transparent col-end-[-1] col-start-1 row-end-2 row-start-1 tracking-[0.35px] leading-[14px] font-grotesk_medium md:col-end-auto">
                <p className="box-border caret-transparent">
                  That&#39;s just $16.58/month, billed annually, cancel anytime.{" "}
                </p>
              </div>
            </div>
            <div className="box-border caret-transparent text-center w-full pb-2 px-6 rounded-b-lg md:px-10">
              <div className="box-border caret-transparent mb-2 md:mb-3">
                <div className="box-border caret-transparent mb-2 mx-auto md:mb-3">
                  <div className="box-border caret-transparent">
                    <a className="text-white items-center bg-[linear-gradient(rgb(255,147,31),rgb(237,99,37))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full w-fit mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium hover:bg-amber-500">
                      Become a member
                    </a>
                  </div>
                </div>
                <div className="items-center self-stretch box-border caret-transparent gap-x-1.5 flex justify-center gap-y-1.5 mt-3 px-6">
                  <span
                    aria-label="Guarantee Icon"
                    role="img"
                    className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]"
                  >
                    <img
                      src="https://c.animaapp.com/mio7o5t5Qx6DTN/assets/icon-1.svg"
                      alt="Icon"
                      className="box-border caret-transparent h-[15px] w-[13px]"
                    />
                  </span>
                  <p className="text-gray-800 text-xs box-border caret-transparent tracking-[0.5px] leading-4 min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                    15-day money-back guarantee
                  </p>
                </div>
              </div>
              <div className="box-border caret-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
