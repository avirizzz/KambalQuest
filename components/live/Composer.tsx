"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { areas } from "@/lib/areas";
import { call } from "@/lib/call";
import { genders, isWorn, itemNames, sizes } from "@/lib/catalog";
import type { Draft } from "@/lib/requests/types";
import { Field, PrimaryButton, Select, input } from "@/components/ui/Field";
import { Sheet } from "@/components/ui/Sheet";
import { PhotoField } from "./PhotoField";
import { useLive } from "./RequestsProvider";
import { WhereField, type Pos } from "./WhereField";

const heads = {
  need: ["Ask for help", "I need…"],
  behalf: ["On behalf of a seeker", "Who needs what?"],
  spot: ["Report a spot", "Where are they?"],
  donation: ["Donate", "What are you giving?"],
  message: ["Call a helper", "Message us"],
} as const;

export function Composer() {
  const { draft } = useLive();
  return <AnimatePresence>{draft && <Form key="form" draft={draft} />}</AnimatePresence>;
}

function Form({ draft }: { draft: Draft }) {
  const { openComposer, create } = useLive();
  const [item, setItem] = useState(itemNames[0]);
  const [qty, setQty] = useState(1);
  const [gender, setGender] = useState<string>(genders[0]);
  const [size, setSize] = useState<string>(sizes[0]);
  const [area, setArea] = useState(areas[0].name);
  const [pos, setPos] = useState<Pos | null>(null);
  const [photo, setPhoto] = useState<string>();
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const { kind } = draft;
  const [label, title] = heads[kind === "need" && draft.behalf ? "behalf" : kind];
  const close = () => openComposer(null);

  async function send() {
    if (kind === "message" && !note.trim()) return setError("Write a message first.");
    setBusy(true);
    const err =
      kind === "message"
        ? await call("/api/messages", "POST", { text: note })
        : await create({ kind, item, qty, gender, size, area, ...pos, note, photo, behalf: draft.behalf });
    if (err) {
      setError(err);
      setBusy(false);
    } else close();
  }

  return (
    <Sheet label={label} title={title} onClose={close}>
      {kind === "message" ? (
        <p className="mt-3 text-mute">Tell us what is happening. A coordinator reads every message.</p>
      ) : (
        <>
          {kind !== "spot" && (
            <div className="mt-5 grid grid-cols-[1fr_auto] items-end gap-3">
              <Select label="Item" value={item} options={itemNames} onChange={setItem} />
              <Stepper value={qty} onChange={setQty} />
              {isWorn(item) && (
                <div className="col-span-2 grid grid-cols-2 gap-3">
                  <Select label="For" value={gender} options={genders} onChange={setGender} />
                  <Select label="Size" value={size} options={sizes} onChange={setSize} />
                </div>
              )}
            </div>
          )}
          <WhereField area={area} pos={pos} onArea={setArea} onPos={setPos} auto={kind === "spot"} />
          {kind === "spot" && <PhotoField value={photo} onChange={setPhoto} />}
        </>
      )}

      <Field label={kind === "message" ? "Message" : "Note · optional"} className="mt-5 block">
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={kind === "message" ? 400 : 140}
          rows={kind === "message" ? 5 : 2}
          placeholder={kind === "message" ? "Where you are, what you need, how urgent" : "How many people, landmark, anything useful"}
          className={`${input} resize-none`}
        />
      </Field>

      {error && <p className="label mt-3 text-flame">{error}</p>}
      <div className="mt-5">
        <PrimaryButton onClick={send} busy={busy}>
          {busy ? "Sending" : kind === "message" ? "Send message" : kind === "donation" ? "Offer donation" : "Send request"}
        </PrimaryButton>
      </div>
    </Sheet>
  );
}

function Stepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const step = "grid size-12 place-items-center border border-fg/20 hover:border-gold hover:text-gold";
  return (
    <div className="flex items-center">
      <button type="button" aria-label="Fewer" onClick={() => onChange(Math.max(1, value - 1))} className={step}>
        <Minus className="size-4" />
      </button>
      <span className="label w-10 text-center tabular-nums text-fg">{value}</span>
      <button type="button" aria-label="More" onClick={() => onChange(Math.min(99, value + 1))} className={step}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}
