export default function ImageGallery() {
  return (
    <div className="box-border caret-transparent hidden min-h-fit mt-20 md:block md:mt-32">
      <section className="box-border caret-transparent min-h-fit">
        <span className="box-border caret-transparent hidden"></span>
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div className="box-border caret-transparent">
            <div className="box-border caret-transparent grid grid-cols-[repeat(2,1fr)] grid-rows-[repeat(2,200px)] w-full overflow-hidden mx-auto rounded-lg md:grid-rows-[repeat(2,280px)] md:w-[83.3333%]">
              <div className="box-border caret-transparent row-end-[-1] row-start-1 min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/1000x1120/02af07e690/ub_sp_author-collage-1_2x.jpg?quality=60&auto=webp&dpr=1&width=500"
                  alt="Put some alt text here"
                  className="box-border caret-transparent max-w-full object-cover w-full"
                />
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/1000x560/cc1f12d7f4/ub_sp_author-collage-2_2x.jpg?quality=60&auto=webp&dpr=1&width=500"
                  alt="Put some alt text here"
                  className="aspect-[auto_500_/_280] box-border caret-transparent h-full max-w-full object-cover w-full"
                />
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <img
                  src="https://storyblok-cdn.mindvalley.com/f/60579/1000x560/222613d688/ub_sp_author-collage-3_2x.jpg?quality=60&auto=webp&dpr=1&width=500"
                  alt="Put some alt text here"
                  className="aspect-[auto_500_/_280] box-border caret-transparent h-full max-w-full object-cover w-full"
                />
              </div>
            </div>
          </div>
          <div className="text-gray-800 text-xs box-border caret-transparent tracking-[0.5px] leading-4 min-h-fit text-center w-full mt-3 mx-auto md:w-[83.3333%] md:mt-5">
            <p className="box-border caret-transparent">
              Jeffrey Perlman is a Brand Architect, Chief Strategy Officer of
              Mindvalley, and the former CMO of Zumba Fitness: a major global
              fitness movement valued at $550 million.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
