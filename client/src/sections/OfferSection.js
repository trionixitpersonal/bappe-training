import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// Program images for the first carousel row
const programImagesRow1 = [
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "Vishen",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
];

// Program images for the second carousel row
const programImagesRow2 = [
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "Jade",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
  {
    src: "/imgs/thumbnail_1.jpg",
    alt: "",
  },
];

// Meditation images for the first carousel row
const meditationImagesRow1 = [
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/cb80e9b65d/meditation_negative-thoughts-reset.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/76aea91421/meditation_quick-stress-worry-releaser.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/29d0209c50/meditation_self-motivation.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/d8ab4e50cc/meditation_powerup-motivation.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/c75f54dc73/meditation_great-day-ahead.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/315x315/11a2a9da2a/meditation_manifesting-ideal-reality.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/314x315/1cf7995c8f/meditation_energetic-foreplay.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/318x314/c2f46e432d/meditation_total-mind-relaxation.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/315x315/57e0c22af6/meditation_deep-relaxation.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/314x315/1b70132c92/meditation_prepare-for-date.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/315x315/ed2c0ada51/meditation_creative-visualisation-career.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
];

// Meditation images for the second carousel row
const meditationImagesRow2 = [
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/d28158814f/meditation_movation-to-get-fit.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/f5b3b89d35/meditation_powerful-comm.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/55f91aff2f/meditation_confidence-booster.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/41c5f681de/meditation_build-rapport.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x316/713a2790f0/meditation_feel-calm-and-relax.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/314x314/785eab0f9a/meditation_magical-forest.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x314/37a5532f17/meditation_sleep.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/315x314/02b2c02bef/meditation_overcoming-fear-anxiety.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/315x314/f551121168/meditation_social-energizer.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/316x315/5093836d12/meditation_releasingstress3x3.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
  {
    src: "https://storyblok-cdn.mindvalley.com/f/60579/314x314/ed38e59186/meditation_hooponopono.jpg?quality=60&auto=webp&dpr=1&width=183",
    alt: "Put a good description of the photo here",
  },
];

export const CTASection = () => {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes scrollRightToLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes scrollLeftToRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-scroll-right-to-left {
          animation: scrollRightToLeft 30s linear infinite;
        }
        .animate-scroll-left-to-right {
          animation: scrollLeftToRight 30s linear infinite;
        }
      `,
        }}
      />
      <section className="box-border caret-transparent min-h-fit mt-16 md:mt-20">
        <span className="box-border caret-transparent hidden"></span>
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:w-[83.3333%] md:px-0">
          <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit text-center font-grotesk_medium md:text-6xl md:leading-[68px]">
            <h2 className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
              Begin your journey today
            </h2>
          </div>
          <div className="text-gray-600 text-xl box-border caret-transparent tracking-[0.25px] leading-6 min-h-fit text-center pt-6 pb-7 font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px] md:pb-8">
            <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
              Take the first step toward a stronger future with BAPPE Training.
              Our industry-focused programs are designed to help you build
              practical skills, gain recognised knowledge, and progress
              confidently in your chosen field. With structured learning, expert
              guidance, and flexible study options, your journey starts here.
            </p>
          </div>
          <Link
            href="https://www.mindvalley.com/membership/blackfriday?itm_source=mv.com&itm_campaign=qaap_evergreen&otag=mv.com_qaap_hp%2Ctop_navigation"
            className="text-white items-center bg-[linear-gradient(rgb(155,55,242),rgb(122,18,212))] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mb-6 mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:bg-purple-700"
          >
            Choose A Program
          </Link>
          {/* <div className="box-border caret-transparent gap-x-4 hidden justify-center min-h-fit gap-y-4 md:flex">
            <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:">
              <Avatar>
                <AvatarImage src="/imgs/head-shot_1.jpg" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="/imgs/head-shot_2.jpg" alt="@maxleiter" />
                <AvatarFallback>LR</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="/imgs/head-shot_3.jpg" alt="@evilrabbit" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="/imgs/head-shot_4.jpg" alt="@shadcn" />
                <AvatarFallback>AX</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="/imgs/head-shot_5.jpg" alt="@maxleiter" />
                <AvatarFallback>PL</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="/imgs/head-shot_6.jpg" alt="@evilrabbit" />
                <AvatarFallback>VD</AvatarFallback>
              </Avatar>
            </div>
            <div className="box-border caret-transparent min-h-fit min-w-0 md:min-w-[auto]">
              <div className="text-gray-800 text-sm box-border caret-transparent tracking-[0.249999px] leading-[18px] min-h-fit mb-0.5 font-grotesk_medium">
                <p className="box-border caret-transparent">
                  Over 10K success stories
                </p>
              </div>
              <div className="text-zinc-500 text-[10px] box-border caret-transparent tracking-[0.35px] leading-[14px] min-h-fit font-grotesk_medium">
                <p className="box-border caret-transparent">since 2020</p>
              </div>
            </div>
            <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]"></div>
          </div> */}
        </div>
        <div className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <div className="box-border caret-transparent min-h-fit w-full mb-6 md:w-[66.6667%] md:mb-12">
              <div className="text-gray-800 text-sm box-border caret-transparent tracking-[0.5px] leading-5 min-h-fit uppercase font-grotesk_medium">
                <p className="text-gray-600 box-border caret-transparent">
                  Unlock Your Full Potential
                </p>
              </div>
              <div className="text-[28px] box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit pt-4 pb-0 font-grotesk_medium md:text-4xl md:leading-[44px] md:py-5">
                <h3 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                  Just 20 minutes a day to gain practical, career-ready
                  knowledge from experienced educators and industry
                  professionals.
                </h3>
              </div>
              {/* <div className="text-gray-800 box-border caret-transparent hidden tracking-[0.35px] min-h-fit md:block">
                <p className="box-border caret-transparent">
                  Forge lasting transformations in your mind, body, soul, love
                  and career with 20-minute micro-coaching sessions each day led
                  by top-tier teachers worldwide.
                </p>
              </div> */}
            </div>
          </div>
          <div className="relative box-border caret-transparent overflow-hidden">
            <div className="box-border caret-transparent flex flex-col gap-y-1 overflow-hidden">
              {/* First carousel row - moves from right to left **animate-scroll-right-to-left */}
              <div className="box-border caret-transparent flex gap-x-2 md:gap-x-3 animate-scroll-right-to-left">
                {[...programImagesRow2, ...programImagesRow2].map(
                  (image, index) => (
                    <div
                      key={index}
                      className="box-border caret-transparent basis-[250px] shrink-0 rounded-2xl md:basis-[426.666px]"
                    >
                      <div className="box-border caret-transparent">
                        <Image
                          width={500}
                          height={500}
                          src={image.src}
                          alt={image.alt}
                          className="box-border caret-transparent max-w-full rounded-2xl"
                        />
                      </div>
                    </div>
                  )
                )}
              </div>
              {/* Second carousel row - moves from left to right */}
              <div className="box-border caret-transparent flex gap-x-2 md:gap-x-3 animate-scroll-left-to-right">
                {[...programImagesRow2, ...programImagesRow2].map(
                  (image, index) => (
                    <div
                      key={index}
                      className="box-border caret-transparent basis-[250px] shrink-0 rounded-2xl md:basis-[426.666px]"
                    >
                      <div className="box-border caret-transparent">
                        <Image
                          width={500}
                          height={500}
                          src={image.src}
                          alt={image.alt}
                          className="box-border caret-transparent max-w-full rounded-2xl"
                        />
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
            <div className="box-border caret-transparent min-h-fit w-full mb-6 md:w-[66.6667%] md:mb-12">
              <div className="text-gray-800 text-sm box-border caret-transparent tracking-[0.5px] leading-5 min-h-fit uppercase font-grotesk_medium">
                <p className="text-gray-600 box-border caret-transparent">
                  immersive experiences
                </p>
              </div>
              <div className="text-[28px] box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit pt-4 pb-0 font-grotesk_medium md:text-4xl md:leading-[44px] md:py-5">
                <h3 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                  1,000+ customised tracks to elevate your mindset and feelings
                </h3>
              </div>
              <div className="text-gray-800 box-border caret-transparent hidden tracking-[0.35px] min-h-fit md:block">
                <p className="box-border caret-transparent">
                  With a push of a button — experience brain changing hypnotic
                  audios, sound healings, meditations and instant mood
                  elevations. Take charge of your mind.
                </p>
              </div>
            </div>
          </div>
          <div className="relative box-border caret-transparent min-h-fit">
            <div className="box-border caret-transparent min-h-fit">
              <div className="relative box-border caret-transparent overflow-hidden py-[49px]">
                <Image
                  width={400}
                  height={400}
                  src="https://storyblok-cdn.mindvalley.com/f/60579/1116x1528/be646c55db/mvcom_mm-meditation-iphone.png?quality=60&auto=webp&dpr=1&width=1905"
                  alt="Center image"
                  className="absolute box-border caret-transparent max-h-full max-w-[50%] translate-x-[-50.0%] z-[1] left-2/4 top-0 object-contain"
                />
                <div className="box-border caret-transparent gap-x-2 grid gap-y-2 overflow-hidden md:gap-x-4 md:gap-y-4">
                  {/* First meditation carousel row - duplicated multiple times for seamless loop */}
                  <div className="box-border caret-transparent gap-x-2 flex gap-y-2 animate-scroll-right-to-left md:gap-x-4 md:gap-y-4">
                    {[
                      ...meditationImagesRow1,
                      ...meditationImagesRow1,
                      ...meditationImagesRow1,
                    ].map((image, index) => (
                      <div
                        key={index}
                        className="box-border caret-transparent basis-[75px] shrink-0 rounded-lg md:basis-[121.905px]"
                      >
                        <div className="box-border caret-transparent">
                          <Image
                            width={400}
                            height={400}
                            src={image.src}
                            alt={image.alt}
                            className="box-border caret-transparent max-w-full rounded-lg"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Second meditation carousel row - duplicated multiple times for seamless loop */}
                  <div className="box-border caret-transparent gap-x-2 flex gap-y-2 animate-scroll-left-to-right md:gap-x-4 md:gap-y-4">
                    {[
                      ...meditationImagesRow2,
                      ...meditationImagesRow2,
                      ...meditationImagesRow2,
                    ].map((image, index) => (
                      <div
                        key={index}
                        className="box-border caret-transparent basis-[75px] shrink-0 rounded-lg md:basis-[121.905px]"
                      >
                        <div className="box-border caret-transparent">
                          <Image
                            width={400}
                            height={400}
                            src={image.src}
                            alt={image.alt}
                            className="box-border caret-transparent max-w-full rounded-lg"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Advertising Platform  */}
        {/* <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-20 mx-auto px-4 md:max-w-[1200px] md:mt-32 md:px-0">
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
                Whether you&#39;re on the go, in the comfort of your own home,
                or immersed in a revolutionary virtual environment, you have the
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
        </div> */}
      </section>
    </>
  );
};
