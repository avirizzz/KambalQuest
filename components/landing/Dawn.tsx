import LinkButton from "@/components/ui/LinkButton";
import Footer from "./Footer";
import Magnetic from "./Magnetic";

export default function Dawn() {
  return (
    <section
      data-bg="#f2e7d3"
      data-fg="#1a1209"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden px-[5vw] pt-[16vh] pb-[3vh] md:px-[4vw] md:pt-[18vh] md:pb-[4vh]"
    >
      <div aria-hidden className="absolute -top-[20vw] -right-[20vw] size-[60vw] rounded-full bg-gold md:-top-[9vw] md:-right-[9vw] md:size-[34vw]" />
      <h2 className="relative max-w-[9em] text-[clamp(4rem,12.5vw,15rem)] leading-[.86] tracking-[-.05em]">Carry one blanket. Walk it over.</h2>
      <div className="relative mt-[6vh] flex flex-wrap items-center gap-10">
        <Magnetic><LinkButton href="/home">Start a quest</LinkButton></Magnetic>
        <p className="max-w-[26ch]">About fifteen minutes. One person.</p>
      </div>
      <Footer />
    </section>
  );
}
