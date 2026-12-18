import { ChevronRight, MapPin } from "lucide-react";
import clsx from "clsx";
import { quests } from "@/lib/data";

export function Feed() {
  return (
    <ul className="flex flex-col gap-2">
      {quests.map((q) => (
        <li key={q.id} className="glass flex items-center gap-3 p-3">
          <span className={clsx("edge grid size-11 shrink-0 place-items-center rounded-xl", q.tone)}>
            <MapPin className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display font-bold">{q.title}</p>
            <p className="truncate text-sm text-slate">{q.where}</p>
          </div>
          <span className="font-mono text-xs text-slate">{q.dist}</span>
          <ChevronRight className="size-4 text-slate" />
        </li>
      ))}
    </ul>
  );
}
