export const ProgramCard = (props) => {
    return (
      <div className="bg-stone-50 box-border caret-transparent min-h-fit overflow-hidden rounded-2xl">
        <div className="box-border caret-transparent min-h-fit p-6 md:p-14">
          <div className="text-[28px] box-border caret-transparent hidden tracking-[0.25px] leading-[34px] min-h-fit text-center font-grotesk_medium md:text-4xl md:block md:leading-[44px] md:text-left">
            <h3 className="text-[28px] box-border caret-transparent leading-[34px] text-center md:text-4xl md:leading-[44px] md:text-left">
              {props.topTitle}
            </h3>
          </div>
          <div className="text-[28px] box-border caret-transparent block tracking-[0.25px] leading-[34px] min-h-fit text-center font-grotesk_medium md:text-4xl md:hidden md:leading-[44px] md:text-left">
            <h3 className="text-[28px] box-border caret-transparent leading-[34px] text-center md:text-4xl md:leading-[44px] md:text-left">
              {props.mainTitle}
            </h3>
          </div>
          <div className="text-gray-800 box-border caret-transparent hidden tracking-[0.35px] min-h-fit mt-3 mb-5 md:block md:mt-5 md:mb-6">
            <p className="box-border caret-transparent">{props.description}</p>
          </div>
          <a
            href={props.buttonHref}
            className="text-purple-700 items-center shadow-[rgb(122,18,212)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full text-center w-fit mt-5 mx-auto px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] md:ml-0 md:mt-6 hover:bg-purple-700/10"
          >
            {props.buttonText}
          </a>
        </div>
        <div
          className={`box-border caret-transparent ${props.imageContainerClassName || ""}`}
        >
          <img
            src={props.imageUrl}
            alt={props.imageAlt}
            className="box-border caret-transparent max-w-full w-full"
          />
        </div>
      </div>
    );
  };