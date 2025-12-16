const logosDesktop = [
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_236/https://a.storyblok.com/f/60579/229x31/4504f459d4/logo_nyt.svg",
    alt: "New York Times",
    className: "aspect-[auto_206_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_102/https://a.storyblok.com/f/60579/106x29/edff29df59/logo_forbes.svg",
    alt: "Forbes",
    className: "aspect-[auto_105_/_28] box-border caret-transparent h-7 max-w-full",
    heightClass: "h-7"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_173/https://a.storyblok.com/f/60579/178x33/660efad2fd/logo_usa-today.svg",
    alt: "USA Today",
    className: "aspect-[auto_154_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_161/https://a.storyblok.com/f/60579/166x33/8cf263ffec/logo_entrepreneur.svg",
    alt: "Enttrepreneurs",
    className: "aspect-[auto_144_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_110/https://a.storyblok.com/f/60579/107x31/5d683c5c4d/logo-bbc.svg",
    alt: "BBC",
    className: "aspect-[auto_98_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/94x33/85550dbb85/logo-inc.svg",
    alt: "Inc. Magazine",
    className: "aspect-[auto_21_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/68x33/74c459c6fe/logo_cnn.svg",
    alt: "CNN",
    className: "aspect-[auto_41_/_19] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  }
];

const logosMobile = [
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/229x31/4504f459d4/logo_nyt.svg",
    alt: "New York Times",
    className: "aspect-[auto_206_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/106x29/edff29df59/logo_forbes.svg",
    alt: "Forbes",
    className: "aspect-[auto_105_/_28] box-border caret-transparent h-7 max-w-full",
    heightClass: "h-7"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/178x33/660efad2fd/logo_usa-today.svg",
    alt: "USA Today",
    className: "aspect-[auto_154_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/166x33/8cf263ffec/logo_entrepreneur.svg",
    alt: "Enttrepreneurs",
    className: "aspect-[auto_144_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/107x31/5d683c5c4d/logo-bbc.svg",
    alt: "BBC",
    className: "aspect-[auto_98_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/94x33/85550dbb85/logo-inc.svg",
    alt: "Inc. Magazine",
    className: "aspect-[auto_21_/_28] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  },
  {
    src: "https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_auto/https://a.storyblok.com/f/60579/68x33/74c459c6fe/logo_cnn.svg",
    alt: "CNN",
    className: "aspect-[auto_41_/_19] box-border caret-transparent h-8 max-w-full",
    heightClass: "h-8"
  }
];

export const FeaturedLogos = () => {
  return (
    <section className="bg-stone-50 box-border caret-transparent min-h-fit w-full py-6 md:py-10">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <div className="text-sm box-border caret-transparent tracking-[0.249999px] leading-[18px] min-h-fit text-center mb-5 font-grotesk_medium">
          <p className="box-border caret-transparent">Featured on</p>
        </div>
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent overflow-hidden">
            {/* Desktop View */}
            <div className="items-center box-border caret-transparent gap-x-[20.8px] hidden justify-center md:flex">
              {logosDesktop.map((logo, index) => (
                <div key={index} className={`box-border caret-transparent ${logo.heightClass} min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]`}>
                  <div className="box-border caret-transparent">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className={logo.className}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Mobile View - Scrolling logos (duplicated for seamless loop) */}
            <div className="items-center box-border caret-transparent gap-x-[21px] flex justify-start gap-y-[21px] -translate-x-2.5 md:hidden md:transform-none">
              {[...logosMobile, ...logosMobile].map((logo, index) => (
                <div key={index} className={`box-border caret-transparent shrink-0 ${logo.heightClass} min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0`}>
                  <div className="box-border caret-transparent">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className={logo.className}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
