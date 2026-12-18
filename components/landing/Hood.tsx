import { hood } from "@/lib/data";
import Facts from "./Facts";
import Rise from "./Rise";

export default function Hood() {
  return (
    <section id="hood" data-bg="#150e12" data-fg="#e6eef5" className="px-[5vw] pt-[22vh] pb-[14vh] md:px-[4vw]">
      <span className="label mb-12 block text-mute">Under the hood</span>
      {hood.map((row, i) => (
        <Rise key={row.title}>
          <div data-hot className="group relative grid grid-cols-[2.4rem_1fr] items-baseline gap-x-3 gap-y-1 overflow-hidden border-t border-fg/15 py-9 md:grid-cols-[4rem_1fr_auto] md:gap-x-8">
            <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-snap group-hover:scale-y-100" />
            <span className="label relative text-mute transition-colors duration-500 ease-snap group-hover:text-night">0{i + 1}</span>
            <h3 className="relative text-[clamp(2.4rem,5.4vw,5.6rem)] leading-[.95] tracking-[-.03em] transition-colors duration-500 ease-snap group-hover:text-night">
              {row.title}
            </h3>
            <span className="label relative text-mute transition-colors duration-500 ease-snap group-hover:text-night max-md:col-start-2">{row.tag}</span>
          </div>
        </Rise>
      ))}
      <Facts />
    </section>
  );
}
