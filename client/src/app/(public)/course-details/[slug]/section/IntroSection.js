import IntroContent from "../components/IntroContent";
import Player from "@/components/ui/YoutubePlayer";

export default function IntroSection() {
  return (
    <section className="box-border caret-transparent min-h-fit my-12">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit mt-8 md:mt-16">
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <IntroContent />
        </section>
      </div>
      <div className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <div className="items-start box-border caret-transparent flex flex-wrap max-w-none min-h-fit w-full mx-auto px-4 md:items-center md:max-w-[1200px] md:px-0">
            <Player
              video_url={"https://youtu.be/-m8uJExpzo4?si=HxMRDvuhAMJhJHPi"}
            />
          </div>
        </section>
      </div>
    </section>
  );
}
