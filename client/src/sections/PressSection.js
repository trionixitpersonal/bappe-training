import { VideoTestimonial } from "@/components/ui/VideoTestimonial";
import { TestimonialCard } from "@/components/ui/TestimonialCard";

export const PressSection = () => {
  return (
    <section className="box-border caret-transparent min-h-fit py-20">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent grid grid-cols-none max-w-none min-h-fit w-full mx-auto px-4 md:grid-cols-[repeat(12,minmax(0px,1fr))] md:max-w-[1200px] md:px-0">
        <div className="box-border caret-transparent col-end-[span_12] col-start-[span_12] min-h-fit md:col-end-[span_10] md:col-start-2">
          <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit text-center mb-4 font-grotesk_medium md:text-xl md:leading-6">
            <p className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
              What the press says
            </p>
          </div>
          <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit text-center mb-6 mx-auto font-grotesk_medium md:text-6xl md:leading-[68px]">
            <p className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
              The world&#39;s most effective transformation platform
            </p>
          </div>
          <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit">
            <div className="box-border caret-transparent min-h-fit text-center w-full mb-8 mx-auto md:w-4/5 md:mb-16">
              <p className="box-border caret-transparent">
                From leading media platforms like CNN, CBS to influential voices
                like Jay Shetty and Impact Theory, Bappe Training is recognized
                worldwide for empowering people to transform their mind, body,
                and soul—unlocking their fullest potential and leading
                extraordinary lives.
              </p>
            </div>
          </div>
          <div className="box-border caret-transparent justify-center min-h-fit mb-10">
            <div className="box-border caret-transparent w-full mx-auto">
              <div className="box-border caret-transparent">
                <VideoTestimonial />
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent gap-x-4 grid grid-cols-none min-h-fit gap-y-4 pb-6 md:gap-x-6 md:grid-cols-[repeat(12,minmax(0px,1fr))] md:gap-y-6">
            <TestimonialCard
              imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/1944x864/fab88d7982/card-cbs.webp?quality=60&auto=webp&dpr=1&width=486"
              imageAlt="Put a good description of the photo here"
              iconUrl="https://c.animaapp.com/mih184p205AriC/assets/icon-3.svg"
              iconAlt="Icon"
              iconWidth="w-[127px]"
              iconHeight="h-[37px]"
              title="Bappe Training brings together cutting-edge technology and timeless wisdom"
              description="Featured globally in Apple Stores, Bappe Training brings together cutting-edge technology and timeless wisdom, offering you tools to master meditation, relationships, fitness, and even life's biggest challenges."
            />
            <TestimonialCard
              imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/1944x864/5550a0ad1c/card-cnn.webp?quality=60&auto=webp&dpr=1&width=486"
              imageAlt="Put a good description of the photo here"
              iconUrl="https://c.animaapp.com/mih184p205AriC/assets/icon-4.svg"
              iconAlt="Icon"
              iconWidth="w-[82px]"
              iconHeight="h-[39px]"
              title={'"This app really did change my life."'}
              description={
                '"I absolutely love, love, love this app, Bappe Training. I mean, it represents the intersection of technology, and also spirituality. Two things that people think are somewhat incongruous, but of course they\'re not. And this app really did change my life." - Zain Asher'
              }
            />
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent"></div>
    </section>
  );
};
