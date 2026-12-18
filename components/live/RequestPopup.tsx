"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Snowflake } from "lucide-react";
import { etaMin, kmFromHub } from "@/lib/geo";
import { kinds, type Req } from "@/lib/requests/types";
import { useSession } from "@/components/session/SessionProvider";
import { useLive } from "./RequestsProvider";

const LIFE = 20;
const snap = [0.76, 0, 0.24, 1] as const;

export function RequestPopup() {
  const { incoming } = useLive();
  const r = incoming[0];
  return <AnimatePresence mode="wait">{r && <Card key={r.id} r={r} more={incoming.length - 1} />}</AnimatePresence>;
}

function Card({ r, more }: { r: Req; more: number }) {
  const me = useSession();
  const { accept, verify, dismiss } = useLive();
  const [left, setLeft] = useState(LIFE);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const gone = r.status !== "open" && r.helper?.id !== me.id;
  const km = kmFromHub(r.lat, r.lng);

  useEffect(() => {
    navigator.vibrate?.([180, 80, 180]);
    const id = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (left <= 0) dismiss(r.id);
  }, [left, r.id, dismiss]);

  useEffect(() => {
    if (!gone) return;
    const id = setTimeout(() => dismiss(r.id), 1800);
    return () => clearTimeout(id);
  }, [gone, r.id, dismiss]);

  async function take() {
    setBusy(true);
    const err = await (r.kind === "spot" ? verify(r.id) : accept(r.id));
    if (err) {
      setError(err === "taken" ? "Someone else just took it." : err);
      setBusy(false);
    } else dismiss(r.id);
  }

  return (
    <motion.aside
      role="alertdialog"
      aria-label="New request"
      initial={{ y: "110%" }}
      animate={{ y: 0, transition: { duration: 0.55, ease: snap } }}
      exit={{ y: 150, x: 70, scale: 0.55, opacity: 0, transition: { duration: 0.5, ease: snap } }}
      className="fixed inset-x-0 bottom-0 z-50 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:inset-x-auto lg:bottom-6 lg:right-6 lg:w-[26rem] lg:p-0"
    >
      <div className="relative overflow-hidden border border-gold bg-night">
        <motion.div
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: LIFE, ease: "linear" }}
          className="h-1 origin-left bg-gold"
        />
        <div className="p-5">
          <div className="flex items-center gap-3">
            <span className="relative grid size-11 shrink-0 place-items-center">
              <span className="hex absolute inset-0 animate-ping bg-gold/40" />
              <span className="hex absolute inset-0.5 bg-gold" />
              <Snowflake className="relative size-5 text-night" />
            </span>
            <p className="label flex-1 text-gold">New request · {kinds[r.kind].label}</p>
            <p className="label tabular-nums text-mute">0:{String(Math.max(left, 0)).padStart(2, "0")}</p>
          </div>

          <h2 className="mt-4 font-display text-5xl leading-none">{r.title}</h2>
          <p className="label mt-2 text-mute">{r.area}{r.gender ? ` · ${r.gender} ${r.size}` : ""}</p>
          <p className="label mt-3 flex flex-wrap gap-x-4 gap-y-1 whitespace-nowrap text-fg">
            <span>{km.toFixed(1)} km</span>
            <span>{etaMin(km)} min</span>
            <span className="text-mute">{r.behalf ? "raised for a seeker by" : "from"} {r.by.name}</span>
          </p>
          {r.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.photo} alt="Spot" className="mt-3 h-24 border border-fg/20" />
          )}
          {r.note && <p className="mt-3 text-mute">{r.note}</p>}
          {error && <p className="label mt-3 text-flame">{error}</p>}

          {gone ? (
            <p className="label mt-5 border border-fg/15 p-4 text-center text-mute">{r.kind === "spot" ? "Verified" : "Taken"} by {r.helper?.name}</p>
          ) : (
            <div className="mt-5 grid grid-cols-[1fr_2fr] gap-2">
              <button onClick={() => dismiss(r.id)} className="cta justify-center border-fg/25 hover:border-gold hover:text-gold">
                Skip
              </button>
              <button
                onClick={take}
                disabled={busy}
                className="cta justify-center border-gold bg-gold text-night hover:border-fg hover:bg-fg disabled:opacity-60"
              >
                <Check className="size-4" /> {r.kind === "spot" ? "Verify" : "Accept"}
              </button>
            </div>
          )}
          {more > 0 && <p className="label mt-3 text-center text-mute">+{more} more waiting</p>}
        </div>
      </div>
    </motion.aside>
  );
}
