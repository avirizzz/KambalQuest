/* eslint-disable @next/next/no-img-element */
import { legendIds, markUrl, marks } from "@/lib/mapMarks";

/** What each map symbol means. */
export function Legend() {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
        {marks
          .filter((m) => legendIds.includes(m.id))
          .map((m) => (
            <li key={m.id} className="flex items-center gap-2">
              <img src={markUrl(m)} alt="" className="size-5 shrink-0" />
              <span className="label text-[10px] leading-tight text-mute">{m.label}</span>
            </li>
          ))}
      </ul>
      <p className="label mt-3 text-[10px] text-mute">Ringed: someone is on it. Faded with a tick: done.</p>
    </div>
  );
}
