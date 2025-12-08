import HeroContent from "../components/HeroContent";

export default function HeroSection() {
  return (
    <section className="box-border caret-transparent min-h-fit mb-8 pt-20 md:mb-14 md:pt-[104px]">
      <span className="box-border caret-transparent hidden"></span>
      <HeroContent />
    </section>
  );
}
