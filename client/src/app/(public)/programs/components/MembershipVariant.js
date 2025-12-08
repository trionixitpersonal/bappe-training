export default function MembershipVariant({
  variant,
  title,
  description,
  listItems = [],
  ctaText,
  ctaUrl,
  image1Url,
  image1Alt,
  image2Url,
  image2Alt,
  playStoreUrl,
  appStoreUrl,
  introText,
  additionalText,
}) {
  const isBlackFriday = variant === "blackfriday";
  const titleElement = isBlackFriday ? (
    <p className="text-gray-200 text-3xl box-border caret-transparent leading-9 md:text-5xl md:leading-[56px]">
      {title}
    </p>
  ) : (
    <h2 className="text-3xl box-border caret-transparent leading-9 md:text-5xl md:leading-[56px]">
      {title}
    </h2>
  );

  return (
    <div
      className={
        isBlackFriday
          ? "box-border caret-transparent relative overflow-hidden"
          : "box-border caret-transparent hidden"
      }
    >
      <div
        className={
          isBlackFriday
            ? "box-border caret-transparent hidden md:block"
            : "box-border caret-transparent relative overflow-hidden"
        }
      >
        {isBlackFriday && (
          <div className="absolute bg-neutral-900 bg-no-repeat bg-cover box-border caret-transparent h-full min-h-full w-full bg-center left-0 top-0"></div>
        )}
        <div className="bg-[linear-gradient(rgba(250,245,229,0)_55%,rgb(250,244,228))] box-border caret-transparent z-10"></div>
        <div className="relative text-white items-center box-border caret-transparent gap-x-6 grid grid-cols-[repeat(12,minmax(0px,1fr))] max-w-none min-h-fit gap-y-6 w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div
            className={
              isBlackFriday
                ? "box-border caret-transparent gap-x-3 grid col-end-[span_12] col-start-[span_12] grid-cols-[repeat(1,minmax(0px,1fr))] min-h-fit min-w-0 gap-y-3 pt-16 pb-8 md:gap-x-4 md:col-end-[span_7] md:col-start-[span_7] md:min-w-[auto] md:gap-y-4 md:py-32"
                : "box-border caret-transparent gap-x-3 grid col-end-[span_12] col-start-[span_12] grid-cols-[repeat(1,minmax(0px,1fr))] min-h-fit gap-y-3 pt-16 pb-8 md:gap-x-4 md:col-end-[span_7] md:col-start-[span_7] md:gap-y-4 md:py-32"
            }
          >
            <div
              className={
                isBlackFriday
                  ? "text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit min-w-0 font-grotesk_bold md:text-5xl md:leading-[56px] md:min-w-[auto]"
                  : "text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit font-grotesk_bold md:text-5xl md:leading-[56px]"
              }
            >
              {titleElement}
            </div>
            <div
              className={
                isBlackFriday
                  ? "text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit min-w-0 font-grotesk_medium md:text-xl md:leading-6 md:min-w-[auto]"
                  : "text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_medium md:text-xl md:leading-6"
              }
            >
              <p className="text-gray-200 text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                {description}
              </p>
            </div>
            <div
              className={
                isBlackFriday
                  ? "relative text-gray-200 box-border caret-transparent tracking-[0.35px] list-none min-h-fit min-w-0 mt-2 mb-5 md:min-w-[auto]"
                  : "relative text-gray-200 box-border caret-transparent tracking-[0.35px] list-none min-h-fit mt-2 mb-5"
              }
            >
              {introText && (
                <p className="box-border caret-transparent mb-4">
                  {introText}
                </p>
              )}
              <ul className="relative box-border caret-transparent pl-0">
                {listItems.map((item, index) => (
                  <li
                    key={index}
                    className={
                      item.isHighlighted
                        ? "relative box-border caret-transparent mb-4 pl-8 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2013%27%3E%3Cdefs%3E%3Cfilter%20id=%27a%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20filterUnits=%27userSpaceOnUse%27%3E%3CfeColorMatrix%20values=%271%200%200%200%200%200%201%200%200%200%200%200%201%200%200%200%200%200%201%200%27/%3E%3C/filter%3E%3C/defs%3E%3Cmask%20id=%27b%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20maskUnits=%27userSpaceOnUse%27%3E%3Cg%20filter=%27url%28%23a)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-gray-200 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-4 before:tracking-[0.35px] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-4 before:mt-[5.6px] before:border-separate before:left-0 before:font-grotesk_regular"
                        : "relative box-border caret-transparent mb-3 pl-8 md:mb-4 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2013%27%3E%3Cdefs%3E%3Cfilter%20id=%27a%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20filterUnits=%27userSpaceOnUse%27%3E%3CfeColorMatrix%20values=%271%200%200%200%200%200%201%200%200%200%200%200%201%200%200%200%200%200%201%200%27/%3E%3C/filter%3E%3C/defs%3E%3Cmask%20id=%27b%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20maskUnits=%27userSpaceOnUse%27%3E%3Cg%20filter=%27url%28%23a)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-gray-200 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-4 before:tracking-[0.35px] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-4 before:mt-[5.6px] before:border-separate before:left-0 before:font-grotesk_regular"
                    }
                  >
                    {item.text}
                  </li>
                ))}
              </ul>
              {additionalText && (
                <p className="box-border caret-transparent">
                  {additionalText}
                </p>
              )}
            </div>
            <a
              href={ctaUrl}
              className="items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mt-3 px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-500"
            >
              {ctaText}
            </a>
            <div
              className={
                isBlackFriday
                  ? "box-border caret-transparent min-h-fit min-w-0 md:min-w-[auto]"
                  : "box-border caret-transparent min-h-fit"
              }
            >
              <div className="text-sm box-border caret-transparent tracking-[0.25px] leading-[18px] min-h-fit mt-8 font-grotesk_medium">
                <p className="text-gray-200 box-border caret-transparent">
                  Available on:
                </p>
              </div>
              <div className="[align-items:normal] box-border caret-transparent flex flex-wrap min-h-fit w-full mt-0 -mx-2 md:items-center md:mt-2">
                <div
                  className={
                    isBlackFriday
                      ? "box-border caret-transparent min-h-0 min-w-0 mt-4 px-2 md:min-h-[auto] md:min-w-[auto]"
                      : "box-border caret-transparent mt-4 px-2"
                  }
                >
                  <img
                    src={playStoreUrl}
                    alt="Get it on Google Play"
                    className="box-border caret-transparent max-w-full w-40"
                  />
                </div>
                <div
                  className={
                    isBlackFriday
                      ? "box-border caret-transparent min-h-0 min-w-0 mt-4 px-2 md:min-h-[auto] md:min-w-[auto]"
                      : "box-border caret-transparent mt-4 px-2"
                  }
                >
                  <img
                    src={appStoreUrl}
                    alt="Download on the App Store"
                    className="box-border caret-transparent max-w-full w-40 mr-2 mb-2 md:mb-0"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              isBlackFriday
                ? "box-border caret-transparent col-end-[span_12] col-start-[span_12] h-auto min-h-fit min-w-0 md:col-end-[span_5] md:col-start-[span_5] md:h-full md:min-w-[auto]"
                : "box-border caret-transparent col-end-[span_12] col-start-[span_12] h-auto min-h-fit md:col-end-[span_5] md:col-start-[span_5] md:h-full"
            }
          >
            <div className="box-border caret-transparent block md:hidden">
              <img
                src={image1Url}
                alt={image1Alt}
                className="box-border caret-transparent max-w-full rounded-lg"
              />
            </div>
            <div className="box-border caret-transparent hidden h-full mr-0 md:block md:-mr-32">
              <img
                src={image2Url}
                alt={image2Alt}
                className="absolute box-border caret-transparent max-w-full object-cover object-[0%_50%]"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent hidden">
        <div className="absolute bg-no-repeat bg-cover box-border caret-transparent h-full min-h-full w-full bg-[position:50%_top] left-0 top-0"></div>
        <div className="bg-[linear-gradient(rgba(250,245,229,0)_55%,rgb(250,244,228))] box-border caret-transparent z-10"></div>
        <div className="relative text-white items-center box-border caret-transparent gap-x-6 grid grid-cols-[repeat(12,minmax(0px,1fr))] max-w-none min-h-fit gap-y-6 w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div className="box-border caret-transparent gap-x-3 grid col-end-[span_12] col-start-[span_12] grid-cols-[repeat(1,minmax(0px,1fr))] min-h-fit gap-y-3 pt-16 pb-8 md:gap-x-4 md:col-end-[span_7] md:col-start-[span_7] md:gap-y-4 md:py-32">
            <div className="text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit font-grotesk_bold md:text-5xl md:leading-[56px]">
              {titleElement}
            </div>
            <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_medium md:text-xl md:leading-6">
              <p className="text-gray-200 text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                {description}
              </p>
            </div>
            <div className="relative text-gray-200 box-border caret-transparent tracking-[0.35px] list-none min-h-fit mt-2 mb-5">
              {introText && (
                <p className="box-border caret-transparent mb-4">
                  {introText}
                </p>
              )}
              <ul className="relative box-border caret-transparent pl-0">
                {listItems.map((item, index) => (
                  <li
                    key={index}
                    className={
                      item.isHighlighted
                        ? "relative box-border caret-transparent mb-4 pl-8 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2013%27%3E%3Cdefs%3E%3Cfilter%20id=%27a%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20filterUnits=%27userSpaceOnUse%27%3E%3CfeColorMatrix%20values=%271%200%200%200%200%200%201%200%200%200%200%200%201%200%200%200%200%200%201%200%27/%3E%3C/filter%3E%3C/defs%3E%3Cmask%20id=%27b%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20maskUnits=%27userSpaceOnUse%27%3E%3Cg%20filter=%27url%28%23a)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-gray-200 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-4 before:tracking-[0.35px] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-4 before:mt-[5.6px] before:border-separate before:left-0 before:font-grotesk_regular"
                        : "relative box-border caret-transparent mb-3 pl-8 md:mb-4 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2013%27%3E%3Cdefs%3E%3Cfilter%20id=%27a%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20filterUnits=%27userSpaceOnUse%27%3E%3CfeColorMatrix%20values=%271%200%200%200%200%200%201%200%200%200%200%200%201%200%200%200%200%200%201%200%27/%3E%3C/filter%3E%3C/defs%3E%3Cmask%20id=%27b%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20maskUnits=%27userSpaceOnUse%27%3E%3Cg%20filter=%27url%28%23a)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-gray-200 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-4 before:tracking-[0.35px] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-4 before:mt-[5.6px] before:border-separate before:left-0 before:font-grotesk_regular"
                    }
                  >
                    {item.text}
                  </li>
                ))}
              </ul>
              {additionalText && (
                <p className="box-border caret-transparent">
                  {additionalText}
                </p>
              )}
            </div>
            <a
              href={ctaUrl}
              className="items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mt-3 px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-500"
            >
              {ctaText}
            </a>
            <div className="box-border caret-transparent min-h-fit">
              <div className="text-sm box-border caret-transparent tracking-[0.25px] leading-[18px] min-h-fit mt-8 font-grotesk_medium">
                <p className="text-gray-200 box-border caret-transparent">
                  Available on:
                </p>
              </div>
              <div className="[align-items:normal] box-border caret-transparent flex flex-wrap min-h-fit w-full mt-0 -mx-2 md:items-center md:mt-2">
                <div className="box-border caret-transparent mt-4 px-2">
                  <img
                    src={playStoreUrl}
                    alt="Get it on Google Play"
                    className="box-border caret-transparent max-w-full w-40"
                  />
                </div>
                <div className="box-border caret-transparent mt-4 px-2">
                  <img
                    src={appStoreUrl}
                    alt="Download on the App Store"
                    className="box-border caret-transparent max-w-full w-40 mr-2 mb-2 md:mb-0"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent col-end-[span_12] col-start-[span_12] h-auto min-h-fit md:col-end-[span_5] md:col-start-[span_5] md:h-full">
            <div className="box-border caret-transparent block md:hidden">
              <img
                src={image1Url}
                alt={image1Alt}
                className="box-border caret-transparent max-w-full rounded-lg"
              />
            </div>
            <div className="box-border caret-transparent hidden h-full mr-0 md:block md:-mr-32">
              <img
                src={image2Url}
                alt={image2Alt}
                className="absolute box-border caret-transparent max-w-full object-cover object-[0%_50%]"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent block md:hidden">
        <div className="absolute bg-no-repeat bg-cover box-border caret-transparent h-full min-h-full w-full bg-[position:50%_top] left-0 top-0"></div>
        <div className="bg-[linear-gradient(rgba(250,245,229,0)_55%,rgb(250,244,228))] box-border caret-transparent z-10"></div>
        <div className="relative text-white items-center box-border caret-transparent gap-x-6 grid grid-cols-[repeat(12,minmax(0px,1fr))] max-w-none min-h-fit gap-y-6 w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div
            className={
              isBlackFriday
                ? "box-border caret-transparent gap-x-3 grid col-end-[span_12] col-start-[span_12] grid-cols-[repeat(1,minmax(0px,1fr))] min-h-fit min-w-[auto] gap-y-3 pt-16 pb-8 md:gap-x-4 md:col-end-[span_7] md:col-start-[span_7] md:min-w-0 md:gap-y-4 md:py-32"
                : "box-border caret-transparent gap-x-3 grid col-end-[span_12] col-start-[span_12] grid-cols-[repeat(1,minmax(0px,1fr))] min-h-fit gap-y-3 pt-16 pb-8 md:gap-x-4 md:col-end-[span_7] md:col-start-[span_7] md:gap-y-4 md:py-32"
            }
          >
            <div
              className={
                isBlackFriday
                  ? "text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit min-w-[auto] font-grotesk_bold md:text-5xl md:leading-[56px] md:min-w-0"
                  : "text-3xl font-bold box-border caret-transparent tracking-[0.25px] leading-9 min-h-fit font-grotesk_bold md:text-5xl md:leading-[56px]"
              }
            >
              {titleElement}
            </div>
            <div
              className={
                isBlackFriday
                  ? "text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit min-w-[auto] font-grotesk_medium md:text-xl md:leading-6 md:min-w-0"
                  : "text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_medium md:text-xl md:leading-6"
              }
            >
              <p className="text-gray-200 text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                {description}
              </p>
            </div>
            <div
              className={
                isBlackFriday
                  ? "relative text-gray-200 box-border caret-transparent tracking-[0.35px] list-none min-h-fit min-w-[auto] mt-2 mb-5 md:min-w-0"
                  : "relative text-gray-200 box-border caret-transparent tracking-[0.35px] list-none min-h-fit mt-2 mb-5"
              }
            >
              {introText && (
                <p className="box-border caret-transparent mb-4">
                  {introText}
                </p>
              )}
              <ul className="relative box-border caret-transparent pl-0">
                {listItems.map((item, index) => (
                  <li
                    key={index}
                    className={
                      item.isHighlighted
                        ? "relative box-border caret-transparent mb-4 pl-8 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2013%27%3E%3Cdefs%3E%3Cfilter%20id=%27a%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20filterUnits=%27userSpaceOnUse%27%3E%3CfeColorMatrix%20values=%271%200%200%200%200%200%201%200%200%200%200%200%201%200%200%200%200%200%201%200%27/%3E%3C/filter%3E%3C/defs%3E%3Cmask%20id=%27b%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20maskUnits=%27userSpaceOnUse%27%3E%3Cg%20filter=%27url%28%23a)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-gray-200 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-4 before:tracking-[0.35px] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-4 before:mt-[5.6px] before:border-separate before:left-0 before:font-grotesk_regular"
                        : "relative box-border caret-transparent mb-3 pl-8 md:mb-4 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2013%27%3E%3Cdefs%3E%3Cfilter%20id=%27a%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20filterUnits=%27userSpaceOnUse%27%3E%3CfeColorMatrix%20values=%271%200%200%200%200%200%201%200%200%200%200%200%201%200%200%200%200%200%201%200%27/%3E%3C/filter%3E%3C/defs%3E%3Cmask%20id=%27b%27%20width=%2716%27%20height=%2712.3%27%20x=%270%27%20y=%270%27%20maskUnits=%27userSpaceOnUse%27%3E%3Cg%20filter=%27url%28%23a)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-gray-200 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:h-4 before:tracking-[0.35px] before:leading-6 before:list-outside before:list-none before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-4 before:mt-[5.6px] before:border-separate before:left-0 before:font-grotesk_regular"
                    }
                  >
                    {item.text}
                  </li>
                ))}
              </ul>
              {additionalText && (
                <p className="box-border caret-transparent">
                  {additionalText}
                </p>
              )}
            </div>
            <a
              href={ctaUrl}
              className="items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mt-3 px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-500"
            >
              {ctaText}
            </a>
            <div
              className={
                isBlackFriday
                  ? "box-border caret-transparent min-h-fit min-w-[auto] md:min-w-0"
                  : "box-border caret-transparent min-h-fit"
              }
            >
              <div className="text-sm box-border caret-transparent tracking-[0.25px] leading-[18px] min-h-fit mt-8 font-grotesk_medium">
                <p className="text-gray-200 box-border caret-transparent">
                  Available on:
                </p>
              </div>
              <div className="[align-items:normal] box-border caret-transparent flex flex-wrap min-h-fit w-full mt-0 -mx-2 md:items-center md:mt-2">
                <div
                  className={
                    isBlackFriday
                      ? "box-border caret-transparent min-h-[auto] min-w-[auto] mt-4 px-2 md:min-h-0 md:min-w-0"
                      : "box-border caret-transparent mt-4 px-2"
                  }
                >
                  <img
                    src={playStoreUrl}
                    alt="Get it on Google Play"
                    className="box-border caret-transparent max-w-full w-40"
                  />
                </div>
                <div
                  className={
                    isBlackFriday
                      ? "box-border caret-transparent min-h-[auto] min-w-[auto] mt-4 px-2 md:min-h-0 md:min-w-0"
                      : "box-border caret-transparent mt-4 px-2"
                  }
                >
                  <img
                    src={appStoreUrl}
                    alt="Download on the App Store"
                    className="box-border caret-transparent max-w-full w-40 mr-2 mb-2 md:mb-0"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              isBlackFriday
                ? "box-border caret-transparent col-end-[span_12] col-start-[span_12] h-auto min-h-fit min-w-[auto] md:col-end-[span_5] md:col-start-[span_5] md:h-full md:min-w-0"
                : "box-border caret-transparent col-end-[span_12] col-start-[span_12] h-auto min-h-fit md:col-end-[span_5] md:col-start-[span_5] md:h-full"
            }
          >
            <div className="box-border caret-transparent block md:hidden">
              <img
                src={image1Url}
                alt={image1Alt}
                className="box-border caret-transparent max-w-full rounded-lg"
              />
            </div>
            <div className="box-border caret-transparent hidden h-full mr-0 md:block md:-mr-32">
              <img
                src={image2Url}
                alt={image2Alt}
                className="absolute box-border caret-transparent max-w-full object-cover object-[0%_50%]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
