"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";

const snap = [0.76, 0, 0.24, 1] as const;

type Props = { label: string; title: string; onClose: () => void; children: ReactNode };

/** Bottom sheet on phones, centred panel on desktop. Mount inside AnimatePresence. */
export function Sheet({ label, title, onClose, children }: Props) {
  return (
    <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 bg-night/85" />
      <motion.div
        role="dialog"
        aria-label={label}
        initial={{ y: "100%" }}
        animate={{ y: 0, transition: { duration: 0.5, ease: snap } }}
        exit={{ y: "100%", transition: { duration: 0.4, ease: snap } }}
        className="absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto border-t border-gold bg-night p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:inset-auto lg:left-1/2 lg:top-1/2 lg:w-[34rem] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:border"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label text-gold">{label}</p>
            <h2 className="mt-2 text-5xl leading-none">{title}</h2>
          </div>
          <button aria-label="Close" onClick={onClose} className="grid size-10 shrink-0 place-items-center border border-fg/20 hover:border-gold hover:text-gold">
            <X className="size-4" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}
