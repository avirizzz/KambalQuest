"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { X } from "lucide-react";
import { areas } from "@/lib/areas";
import { kinds } from "@/lib/requests/types";
import { useLive } from "./RequestsProvider";

const snap = [0.76, 0, 0.24, 1] as const;

export function Composer() {
  const { composer } = useLive();
  return <AnimatePresence>{composer && <Sheet key="sheet" />}</AnimatePresence>;
}

function Sheet() {
  const { composer, openComposer, create } = useLive();
  const [area, setArea] = useState(areas[0].name);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!composer) return null;
  const close = () => openComposer(null);

  async function send() {
    if (!composer) return;
    setBusy(true);
    const err = await create(composer, area, note);
    if (err) {
      setError(err);
      setBusy(false);
    } else close();
  }

  return (
    <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button aria-label="Close" onClick={close} className="absolute inset-0 bg-night/85" />
      <motion.div
        role="dialog"
        aria-label={kinds[composer].label}
        initial={{ y: "100%" }}
        animate={{ y: 0, transition: { duration: 0.5, ease: snap } }}
        exit={{ y: "100%", transition: { duration: 0.4, ease: snap } }}
        className="absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto border-t border-gold bg-night p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:inset-auto lg:left-1/2 lg:top-1/2 lg:w-[34rem] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:border"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="label text-gold">{kinds[composer].label}</p>
            <h2 className="mt-2 text-5xl leading-none">Where?</h2>
          </div>
          <button aria-label="Close" onClick={close} className="grid size-10 place-items-center border border-fg/20 hover:border-gold hover:text-gold">
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-px bg-fg/15">
          {areas.map((a) => (
            <button
              key={a.name}
              onClick={() => setArea(a.name)}
              aria-pressed={area === a.name}
              className={clsx(
                "label bg-night p-3 text-left transition-colors duration-300 ease-snap",
                area === a.name ? "bg-gold! text-night" : "text-mute hover:text-gold",
              )}
            >
              {a.name}
            </button>
          ))}
        </div>

        <label className="label mt-5 block text-mute" htmlFor="note">
          Note · optional
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={140}
          rows={2}
          placeholder="How many people, landmark, anything useful"
          className="mt-2 w-full resize-none border border-fg/20 bg-transparent p-3 outline-none placeholder:text-mute/60 focus:border-gold"
        />
        {error && <p className="label mt-3 text-flame">{error}</p>}
        <button
          onClick={send}
          disabled={busy}
          className="cta mt-5 w-full justify-center border-gold bg-gold text-night hover:border-fg hover:bg-fg disabled:opacity-60"
        >
          {busy ? "Sending" : "Send request"}
        </button>
      </motion.div>
    </motion.div>
  );
}
