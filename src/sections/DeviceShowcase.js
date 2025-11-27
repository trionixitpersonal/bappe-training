export const DeviceShowcase = () => {
    return (
      <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-20 mx-auto px-4 md:max-w-[1200px] md:mt-32 md:px-0">
        <div className="box-border caret-transparent min-h-fit w-full md:w-[66.6667%]">
          <div className="text-gray-800 text-sm box-border caret-transparent tracking-[0.5px] leading-5 min-h-fit uppercase font-grotesk_medium">
            <p className="text-gray-600 box-border caret-transparent">
              now available
            </p>
          </div>
          <div className="text-[28px] box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit pt-4 pb-0 font-grotesk_medium md:text-4xl md:leading-[44px] md:py-5">
            <h3 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
              Transform your life on mobile, desktop and Apple Vision Pro
            </h3>
          </div>
          <div className="text-gray-800 box-border caret-transparent hidden tracking-[0.35px] min-h-fit md:block">
            <p className="box-border caret-transparent">
              Whether you&#39;re on the go, in the comfort of your own home, or
              immersed in a revolutionary virtual environment, you have the
              flexibility to learn and grow whenever and wherever you choose.
            </p>
          </div>
        </div>
        <div className="box-border caret-transparent gap-x-5 grid grid-cols-[repeat(12,minmax(0px,1fr))] min-h-fit gap-y-5 mt-6 md:gap-x-6 md:gap-y-6 md:mt-12">
          <div className="box-border caret-transparent col-end-[span_12] col-start-[span_12] min-h-fit md:col-end-[span_5] md:col-start-[span_5]">
            <div className="box-border caret-transparent hidden md:block">
              <img
                src="https://storyblok-cdn.mindvalley.com/f/60579/972x1458/af226d6733/mvcom_device-android_d.jpg?quality=60&auto=webp&dpr=1&width=486"
                alt="Desktop Device"
                className="box-border caret-transparent max-w-full rounded-2xl"
              />
            </div>
            <div className="box-border caret-transparent block md:hidden">
              <img
                src="https://storyblok-cdn.mindvalley.com/f/60579/1392x711/d7316b3ecf/mvcom_device-android_m.jpg?quality=60&auto=webp&dpr=1&width=auto"
                alt="Mobile Device"
                className="box-border caret-transparent max-w-full rounded-2xl"
              />
            </div>
          </div>
          <div className="box-border caret-transparent gap-x-5 flex flex-col col-end-[span_12] col-start-[span_12] min-h-fit gap-y-5 md:gap-x-6 md:col-end-[span_7] md:col-start-[span_7] md:gap-y-6">
            <div className="box-border caret-transparent basis-[0%] grow min-h-fit">
              <div className="box-border caret-transparent">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/1382x706/5c44b37f70/mvcom_device-laptop.jpg?quality=60&auto=webp&dpr=1&width=690"
                  alt="Laptop device"
                  className="box-border caret-transparent max-w-full rounded-2xl"
                />
              </div>
            </div>
            <div className="box-border caret-transparent basis-[0%] grow min-h-fit">
              <div className="box-border caret-transparent h-full">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/1382x705/6beae16d3a/mvcom_device-visionpro.jpg?quality=60&auto=webp&dpr=1&width=690"
                  alt="Vision pro"
                  className="box-border caret-transparent max-w-full rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  