import { spots } from "@/lib/story";

const loop = [...spots, ...spots, ...spots, ...spots];

export default function Marquee() {
  return (
    <div aria-hidden className="group overflow-hidden bg-gold py-4.5 whitespace-nowrap text-night">
      <div className="inline-flex animate-marquee group-hover:[animation-play-state:paused]">
        {loop.map((s, i) => (
          <span key={i} className="inline-flex font-display text-[clamp(2rem,4vw,3.6rem)] leading-none tracking-[-.02em]">
            <span className="px-5.5 italic">{s.name}</span>
            <span>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
