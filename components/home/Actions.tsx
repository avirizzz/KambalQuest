"use client";

import { motion } from "motion/react";
import clsx from "clsx";
import { useRole } from "./RoleProvider";

export function Actions({ className }: { className?: string }) {
  const { role } = useRole();
  return (
    <div className={clsx("grid grid-cols-2 gap-3", className)}>
      {role.actions.map(({ label, icon: Icon }, i) => (
        <motion.button
          key={`${role.id}-${label}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          whileTap={{ scale: 0.97 }}
          className="glass flex min-h-24 flex-col items-start justify-between p-4 text-left"
        >
          <span className={clsx("edge grid size-9 place-items-center rounded-lg", role.tone)}>
            <Icon className="size-5" />
          </span>
          <span className="font-display text-base leading-tight font-bold">{label}</span>
        </motion.button>
      ))}
    </div>
  );
}
