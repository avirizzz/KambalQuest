import { ChevronRight } from "lucide-react";
import { quests } from "@/lib/data";

export function Feed() {
  return (
    <ul>
      {quests.map((q, i) => (
        <li key={q.id} className="group flex items-center gap-4 border-t border-fg/15 py-4 first:border-t-0">
          <span className="label text-mute">0{i + 1}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-2xl leading-tight">{q.title}</p>
            <p className="label truncate text-mute">{q.where}</p>
          </div>
          <span className="label text-gold">{q.dist}</span>
          <ChevronRight className="size-4 text-mute transition-transform duration-300 ease-snap group-hover:translate-x-1" />
        </li>
      ))}
    </ul>
  );
}
