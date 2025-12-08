export default function MembershipCTA() {
  return (
    <section className="bg-[linear-gradient(rgb(254,237,237),rgb(232,249,241))] box-border caret-transparent min-h-fit mt-20 py-12 md:mt-32 md:py-20">
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
        <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit text-center font-grotesk_medium md:text-6xl md:leading-[68px]">
          <h2 className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
            Get 50% off Buppy Training Membership
          </h2>
        </div>
        <div className="text-gray-600 text-xl box-border caret-transparent tracking-[0.25px] leading-6 text-center mt-3 mb-5 font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px] md:mt-4 md:mb-6">
          <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
            Get unlimited access to 110+ programs today
          </p>
        </div>
        <a
          href="https://www.mindvalley.com/membership/blackfriday?itm_source=mv.com&itm_campaign=qaap_evergreen&otag=mv.com_qaap_hp%2Ctop_navigation"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
          aria-label="Claim your Black Friday offer - Opens in new tab"
        >
          Claim your Black Friday offer
        </a>
      </div>
    </section>
  );
}