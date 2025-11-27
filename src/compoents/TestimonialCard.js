export const TestimonialCard = (props) => {
    return (
      <div className="bg-white shadow-[rgba(89,94,103,0.07)_0px_5px_12px_0px,rgba(89,94,103,0.086)_0px_10px_30px_0px] box-border caret-transparent col-end-[span_6] col-start-[span_6] min-h-fit border border-zinc-200 rounded-2xl border-solid">
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent">
            <div className="box-border caret-transparent min-h-fit">
              <div className="box-border caret-transparent min-h-fit">
                <div className="box-border caret-transparent">
                  <img
                    src={props.imageUrl}
                    alt={props.imageAlt}
                    className="box-border caret-transparent max-w-full rounded-t-2xl"
                  />
                </div>
              </div>
              <div className="box-border caret-transparent min-h-fit p-5">
                <div className="box-border caret-transparent pb-4">
                  <img
                    src={props.iconUrl}
                    alt={props.iconAlt}
                    className={`box-border caret-transparent ${props.iconHeight} ${props.iconWidth}`}
                  />
                </div>
                <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_medium md:text-xl md:leading-6">
                  <p className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
                    {props.title}
                  </p>
                </div>
                <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit pt-3">
                  <p className="box-border caret-transparent">
                    {props.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="fixed backdrop-blur-[6px] bg-black/70 box-border caret-transparent hidden flex-col z-[100000] inset-0">
            <div className="box-border caret-transparent flex justify-end w-full pt-20"></div>
          </div>
        </div>
      </div>
    );
  };
  