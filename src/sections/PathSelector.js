const pathCards = [
  {
    href: "https://www.mindvalley.com/archetype/career-growth?itm_source=mv.com&itm_campaign=mvcom1&otag=top_navigation",
    logoSrc: "https://res.cloudinary.com/mindvalley/image/upload/v1723169661/archetype/archetype_copy_career-growth.svg",
    logoAlt: "",
    bgImageSrc: "https://storyblok-cdn.mindvalley.com/f/60579/750x1120/64cf0d47f8/archetype_career_bg-img_m.jpg?quality=60&auto=webp&dpr=1&width=280",
    bgImageAlt: "career growth",
    opacity: "opacity-30"
  },
  {
    href: "https://www.mindvalley.com/archetype/entrepreneur-expansion?itm_source=mv.com&itm_campaign=mvcom1&otag=top_navigation",
    logoSrc: "https://res.cloudinary.com/mindvalley/image/upload/v1723169661/archetype/archetype_copy_business-growth.svg",
    logoAlt: "Vishen",
    bgImageSrc: "https://storyblok-cdn.mindvalley.com/f/60579/750x1120/e8d9a7e545/archetype_business_bg-img_m.jpg?quality=60&auto=webp&dpr=1&width=280",
    bgImageAlt: "grow my business ",
    opacity: "opacity-30"
  },
  {
    href: "https://www.mindvalley.com/archetype/health-seeker?itm_source=mv.com&itm_campaign=mvcom1&otag=top_navigation",
    logoSrc: "https://res.cloudinary.com/mindvalley/image/upload/v1723169661/archetype/archetype_copy_master-body.svg",
    logoAlt: "",
    bgImageSrc: "https://storyblok-cdn.mindvalley.com/f/60579/750x1120/4a93e85a01/archetype_health_bg-img_m.jpg?quality=60&auto=webp&dpr=1&width=280",
    bgImageAlt: "master my body",
    opacity: "" // Active card - no opacity
  },
  {
    href: "https://www.mindvalley.com/archetype/life-transition?itm_source=mv.com&itm_campaign=mvcom1&otag=top_navigation",
    logoSrc: "https://res.cloudinary.com/mindvalley/image/upload/v1723169661/archetype/archetype_copy_life-transition.svg",
    logoAlt: "",
    bgImageSrc: "https://storyblok-cdn.mindvalley.com/f/60579/750x1120/902d74bef4/archetype_transition_bg-img_m.jpg?quality=60&auto=webp&dpr=1&width=280",
    bgImageAlt: "transition in life",
    opacity: "opacity-30"
  },
  {
    href: "https://www.mindvalley.com/archetype/love-connection?itm_source=mv.com&itm_campaign=mvcom1&otag=top_navigation",
    logoSrc: "https://res.cloudinary.com/mindvalley/image/upload/v1723169661/archetype/archetype_copy_love-connection.svg",
    logoAlt: "",
    bgImageSrc: "https://storyblok-cdn.mindvalley.com/f/60579/750x1120/bc03da747c/archetype_love_bg-img_m.jpg?quality=60&auto=webp&dpr=1&width=280",
    bgImageAlt: "love",
    opacity: "opacity-30"
  },
  {
    href: "https://www.mindvalley.com/archetype/spiritual-seeker?itm_source=mv.com&itm_campaign=mvcom1&otag=top_navigation",
    logoSrc: "https://res.cloudinary.com/mindvalley/image/upload/v1723169662/archetype/archetype_copy_spiritual-seeker.svg",
    logoAlt: "",
    bgImageSrc: "https://storyblok-cdn.mindvalley.com/f/60579/750x1120/a6cca1e487/archetype_spirituality_bg-img_m.jpg?quality=60&auto=webp&dpr=1&width=280",
    bgImageAlt: "spirituality ",
    opacity: "opacity-30"
  }
];

export const PathSelector = () => {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-6">
        <div className="text-gray-800 text-sm box-border caret-transparent tracking-[0.5px] leading-5 min-h-fit uppercase pb-2 font-grotesk_medium">
          <p className="text-gray-600 box-border caret-transparent">
            begin your journey
          </p>
        </div>
        <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit m-auto font-grotesk_medium md:text-6xl md:leading-[68px]">
          <p className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
            A better you
          </p>
        </div>
        <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit w-auto md:w-[66.6667%]">
          <p className="box-border caret-transparent">
            <span className="text-gray-600 box-border caret-transparent">
              Grow your business, elevate your career, establish deep
              connections, uplift your health and more.{" "}
              <strong className="font-bold box-border caret-transparent tracking-[0.25px] font-grotesk_bold">
                Tell us your goals
              </strong>
              , and become a better you like never before.
            </span>
          </p>
        </div>
      </div>
      <div className="box-border caret-transparent">
        <div className="relative box-border caret-transparent list-none z-[1] overflow-hidden ml-4 mr-auto md:ml-0">
          <div className="relative caret-transparent flex h-full min-h-[500px] translate-x-[204.5px] w-full z-[1] md:min-h-[520px]">
            {pathCards.map((card, index) => (
              <div key={index} className={`relative box-border caret-transparent shrink-0 max-w-[1200px] ${card.opacity} w-[280px] mr-6 my-auto`}>
                <a
                  href={card.href}
                  className="box-border caret-transparent"
                >
                  <div className="relative box-border caret-transparent overflow-hidden rounded-2xl before:accent-auto before:bg-[linear-gradient(rgba(255,255,255,0),rgb(0,0,0))] before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-[30%] before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-10 before:rounded-2xl before:border-separate before:bottom-0 before:inset-x-0 before:font-grotesk_regular">
                    <div className="absolute items-center box-border caret-transparent grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-2 z-20 px-4 py-5 bottom-0 inset-x-0">
                      <div className="box-border caret-transparent mx-auto">
                        <img
                          src={card.logoSrc}
                          alt={card.logoAlt}
                          className="aspect-[auto_243_/_68] box-border caret-transparent max-h-full max-w-full w-full"
                        />
                      </div>
                    </div>
                    <div className="box-border caret-transparent">
                      <img
                        src={card.bgImageSrc}
                        alt={card.bgImageAlt}
                        className="box-border caret-transparent max-w-full w-full rounded-2xl"
                      />
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="items-center box-border caret-transparent flex justify-center">
          <div className="shadow-[rgba(89,94,103,0.07)_0px_5px_12px_0px,rgba(89,94,103,0.086)_0px_10px_30px_0px] box-border caret-transparent h-12 w-12 overflow-hidden rounded-[100%] left-0 md:left-4 hover:text-white hover:bg-purple-700 hover:border-white">
            <span className="relative box-border caret-transparent pr-0.5 md:pr-1 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2724%27%20height=%2724%27%3E%3Cpath%20fill-rule=%27evenodd%27%20d=%27M15.707%205.293a1%201%200%200%201%200%201.414L10.414%2012l5.293%205.293a1%201%200%200%201-1.414%201.414l-6-6a1%201%200%200%201%200-1.414l6-6a1%201%200%200%201%201.414%200%27%20clip-rule=%27evenodd%27/%3E%3C/svg%3E)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-6 before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-6 before:border-separate before:left-2.5 before:top-2.5 before:font-grotesk_regular"></span>
          </div>
          <a
            href="https://www.mindvalley.com/archetype/health-seeker?itm_source=mv.com&itm_campaign=mvcom1&otag=top_navigation"
            className="text-white items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent gap-x-2 flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit gap-y-2 text-center w-fit ml-10 px-6 py-3 rounded-[999px] font-grotesk_medium hover:bg-purple-700"
          >
            <span className="box-border caret-transparent block leading-[0px]">
              <div className="items-center box-border caret-transparent gap-x-2 flex gap-y-2">
                <span className="box-border caret-transparent block">
                  Select path
                </span>
                <img
                  src="https://c.animaapp.com/mih184p205AriC/assets/icon-2.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-[25px] w-3"
                />
              </div>
            </span>
          </a>
          <div className="shadow-[rgba(89,94,103,0.07)_0px_5px_12px_0px,rgba(89,94,103,0.086)_0px_10px_30px_0px] box-border caret-transparent h-12 w-12 overflow-hidden ml-10 rounded-[100%] hover:text-white hover:bg-purple-700 hover:border-white">
            <span className="relative box-border caret-transparent before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2720%27%20height=%2721%27%20fill=%27none%27%3E%3Cpath%20fill=%27%23000%27%20fill-rule=%27evenodd%27%20d=%27M6.91%204.589a.833.833%200%200%201%201.18%200l5%205a.833.833%200%200%201%200%201.178l-5%205a.833.833%200%200%201-1.18-1.178l4.412-4.411-4.411-4.41a.833.833%200%200%201%200-1.18Z%27%20clip-rule=%27evenodd%27/%3E%3C/svg%3E)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-neutral-900 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-6 before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-6 before:border-separate before:left-3 before:top-3 before:font-grotesk_regular"></span>
          </div>
        </div>
      </div>
    </section>
  );
};
