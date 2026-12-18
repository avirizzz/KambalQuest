"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import clsx from "clsx";
import type { Action } from "@/lib/data";
import { useLive } from "@/components/live/RequestsProvider";
import { useSession } from "@/components/session/SessionProvider";
import { useActions, useActiveQuest } from "./useCreateAction";

const maps = (lat: number, lng: number) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

async function share() {
  const data = { title: "Kambal Quest", text: "Someone is sleeping out in the cold tonight. Help with a blanket.", url: location.origin };
  if (navigator.share) return navigator.share(data).catch(() => {});
  await navigator.clipboard?.writeText(`${data.text} ${data.url}`);
}

export function Actions({ className }: { className?: string }) {
  const { role } = useSession();
  const actions = useActions();
  const quest = useActiveQuest();
  const { openComposer, complete } = useLive();
  const router = useRouter();

  function run({ open, href, go }: Action) {
    if (open) return openComposer(open);
    if (href) return router.push(href);
    if (go === "share") return void share();
    if (!quest) return;
    if (go === "navigate") window.open(maps(quest.lat, quest.lng), "_blank", "noopener");
    if (go === "complete") void complete(quest.id);
  }

  return (
    <div className={clsx("grid grid-cols-2 gap-px bg-fg/15", className)}>
      {actions.map((a, i) => (
        <motion.button
          key={`${role}-${a.label}`}
          onClick={() => run(a)}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          whileTap={{ scale: 0.98 }}
          className="group flex min-h-24 flex-col items-start justify-between bg-night p-4 text-left transition-colors duration-300 ease-snap hover:bg-gold hover:text-night"
        >
          <a.icon className="size-5 text-gold transition-colors duration-300 ease-snap group-hover:text-night" />
          <span className="font-display text-2xl leading-none">{a.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
