"use client";

import { useConditions } from "@/lib/weather";

export function LiveLine() {
  const { live, temp, wind } = useConditions();
  return (
    <span>
      <i className="mr-[.7em] inline-block size-1.75 animate-pulse rounded-full bg-gold" />
      Live · <b className="font-medium text-fg">{live ? `${Math.round(temp)}°C` : "--"}</b> · wind{" "}
      <b className="font-medium text-fg">{live ? `${Math.round(wind)} km/h` : "--"}</b>
    </span>
  );
}

export function FeelsLike() {
  const { live, feels } = useConditions();
  return (
    <div className="flex items-baseline gap-4 border border-fg/15 px-4 py-3 md:block md:min-w-38 md:px-5 md:py-3.5">
      <b className="block font-display text-4xl leading-none font-normal tracking-tight md:text-[3.2rem]">
        {live ? `${Math.round(feels)}°` : "--°"}
      </b>
      <small className="label text-mute">feels like now</small>
    </div>
  );
}
