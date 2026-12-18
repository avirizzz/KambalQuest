"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import clsx from "clsx";
import { useLive } from "@/components/live/RequestsProvider";
import { useSession } from "@/components/session/SessionProvider";
import { useActions } from "./useCreateAction";

export function Actions({ className }: { className?: string }) {
  const { role } = useSession();
  const actions = useActions();
  const { openComposer } = useLive();
  const router = useRouter();

  return (
    <div className={clsx("grid grid-cols-2 gap-px bg-fg/15", className)}>
      {actions.map(({ label, icon: Icon, kind, href }, i) => (
        <motion.button
          key={`${role}-${label}`}
          onClick={() => (kind ? openComposer(kind) : href && router.push(href))}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          whileTap={{ scale: 0.98 }}
          className="group flex min-h-28 flex-col items-start justify-between bg-night p-4 text-left transition-colors duration-300 ease-snap hover:bg-gold hover:text-night"
        >
          <Icon className="size-5 text-gold transition-colors duration-300 ease-snap group-hover:text-night" />
          <span className="font-display text-2xl leading-none">{label}</span>
        </motion.button>
      ))}
    </div>
  );
}
