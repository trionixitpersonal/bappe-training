import InstructorBio from "../components/InstructorBio";
import InstructorCredentials from "../components/InstructorCredentials";
import InstructorMedia from "../components/InstructorMedia";

export default function InstructorSection() {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit mt-8 md:mt-16">
        <div className="box-border caret-transparent min-h-fit">
          <section className="box-border caret-transparent min-h-fit">
            <span className="box-border caret-transparent hidden"></span>
            <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
              <div className="box-border caret-transparent min-h-fit text-center w-full">
                <div className="text-2xl font-bold box-border caret-transparent tracking-[0.250001px] leading-[30px] min-h-fit w-auto mb-8 mx-auto font-grotesk_bold md:text-[28px] md:tracking-[0.25px] md:leading-[34px] md:w-[66.6667%] md:mb-14">
                  <h3 className="text-2xl box-border caret-transparent tracking-[0.250001px] leading-[30px] md:text-[28px] md:tracking-[0.25px] md:leading-[34px]">
                    About Jeffrey Perlman, creator of Building an Unstoppable
                    Brand
                  </h3>
                </div>
              </div>
              <InstructorBio />
            </div>
          </section>
        </div>
        {/* <div className="box-border caret-transparent min-h-fit">
          <InstructorCredentials />
        </div> */}
        {/* <div className="box-border caret-transparent hidden min-h-fit md:block">
          <section className="box-border caret-transparent min-h-fit">
            <span className="box-border caret-transparent hidden"></span>
            <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
              <div className="box-border caret-transparent flex flex-wrap min-h-fit w-auto mx-auto my-8 md:w-[83.3333%]">
                <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit min-w-0 w-full mb-4 md:min-w-[auto]">
                  <p className="box-border caret-transparent">As seen on</p>
                </div>
                <div className="items-center box-border caret-transparent flex justify-normal min-h-fit min-w-0 w-full -mx-2 md:justify-start md:min-w-[auto]">
                  <div className="box-border caret-transparent min-h-0 min-w-0 px-2 md:min-h-[auto] md:min-w-[auto]">
                    <img
                      src="https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_144/https://a.storyblok.com/f/60579/x/bc5b7967ff/logo_adage.svg"
                      alt="AdAge Logo"
                      className="aspect-[auto_128_/_23] box-border caret-transparent max-w-full w-32"
                    />
                  </div>
                  <div className="box-border caret-transparent min-h-0 min-w-0 px-2 md:min-h-[auto] md:min-w-[auto]">
                    <img
                      src="https://res.cloudinary.com/mindvalley/image/fetch/c_scale,dpr_1,f_auto,fl_lossy,q_auto,w_112/https://a.storyblok.com/f/60579/x/0c6e870d22/logo-inc.svg"
                      alt="Inc Logo"
                      className="aspect-[auto_128_/_23] box-border caret-transparent max-w-full w-24"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div> */}
        {/* <InstructorMedia /> */}
      </div>
    </section>
  );
}
