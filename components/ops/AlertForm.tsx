"use client";

import { useState } from "react";
import { areas, cities } from "@/lib/areas";
import { call } from "@/lib/call";
import { Field, PrimaryButton, Select, input } from "@/components/ui/Field";

const audiences = ["Everyone", "My NGO"];

export function AlertForm({ onPosted }: { onPosted: () => void }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [city, setCity] = useState<string>(cities[0]);
  const [audience, setAudience] = useState(audiences[0]);
  const [areaPick, setAreaPick] = useState("");
  const [slots, setSlots] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const options = areas.filter((a) => a.city === city).map((a) => a.name);
  const area = options.includes(areaPick) ? areaPick : options[0];

  async function post() {
    setBusy(true);
    const err = await call("/api/alerts", "POST", {
      title, body, city, area, slots: slots ? Number(slots) : undefined, audience: audience === "My NGO" ? "ngo" : "all",
    });
    setBusy(false);
    setError(err ?? "");
    if (!err) {
      setTitle("");
      setBody("");
      setSlots("");
      onPosted();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Field label="Title">
        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder="Blanket drive, Sector 18" className={input} />
      </Field>
      <Field label="Details · optional">
        <textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={300} rows={2} className={`${input} resize-none`} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Select label="City" value={city} options={cities} onChange={setCity} />
        <Select label="Where" value={area} options={options} onChange={setAreaPick} />
      </div>
      <Select label="Send to" value={audience} options={audiences} onChange={setAudience} />
      <Field label="Volunteers needed · optional">
        <input value={slots} onChange={(e) => setSlots(e.target.value.replace(/\D/g, ""))} inputMode="numeric" placeholder="Leave empty for a plain alert" className={input} />
      </Field>
      {error && <p className="label text-flame">{error}</p>}
      <PrimaryButton onClick={post} busy={busy}>Post</PrimaryButton>
    </div>
  );
}
