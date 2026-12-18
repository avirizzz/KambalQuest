"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import useSWR from "swr";
import { ArrowDown, ArrowUp } from "lucide-react";
import { call, getJson } from "@/lib/call";
import { genders, isWorn, itemNames, sizes } from "@/lib/catalog";
import type { StockRow } from "@/lib/ops/types";
import { Section } from "@/components/home/Section";
import { PrimaryButton, Select } from "@/components/ui/Field";

const cols = [
  { key: "item", label: "Item" },
  { key: "gender", label: "For" },
  { key: "size", label: "Size" },
  { key: "qty", label: "Qty" },
  { key: "at", label: "Donated" },
] as const;
type Key = (typeof cols)[number]["key"];

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" });

export function StockScreen() {
  const { data, mutate } = useSWR<StockRow[]>("/api/stock", getJson, { refreshInterval: 4000 });
  const [sort, setSort] = useState<{ key: Key; down: boolean }>({ key: "at", down: true });
  const [filter, setFilter] = useState("All");

  const rows = useMemo(() => {
    const list = (data ?? []).filter((r) => filter === "All" || r.item === filter);
    const dir = sort.down ? -1 : 1;
    return list.sort((a, b) => (a[sort.key] > b[sort.key] ? dir : a[sort.key] < b[sort.key] ? -dir : 0));
  }, [data, sort, filter]);
  const total = rows.reduce((n, r) => n + r.qty, 0);

  const head = (key: Key) => setSort((s) => ({ key, down: s.key === key ? !s.down : key === "at" || key === "qty" }));

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <div>
        <h1 className="text-5xl leading-none lg:hidden">Stock levels</h1>
        <p className="label mt-3 text-mute">{total} units · {rows.length} lines · donations land here once collected</p>
      </div>

      <Section title="In the store room">
        <Select label="Show" value={filter} options={["All", ...itemNames]} onChange={setFilter} className="max-w-56" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left">
            <thead>
              <tr>
                {cols.map((c) => (
                  <th key={c.key} className="label border-b border-fg/15 p-0 font-normal">
                    <button onClick={() => head(c.key)} className={clsx("flex items-center gap-1 py-3 pr-3", sort.key === c.key ? "text-gold" : "text-mute hover:text-fg")}>
                      {c.label}
                      {sort.key === c.key && (sort.down ? <ArrowDown className="size-3" /> : <ArrowUp className="size-3" />)}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-fg/10">
                  <td className="py-3 pr-3 font-display text-xl">{r.item}</td>
                  <td className="label py-3 pr-3 text-mute">{r.gender}</td>
                  <td className="label py-3 pr-3 text-mute">{r.size}</td>
                  <td className="label py-3 pr-3 tabular-nums text-fg">{r.qty}</td>
                  <td className="label py-3 pr-3 text-mute">{day.format(r.at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Add stock">
        <AddStock onAdded={() => mutate()} />
      </Section>
    </div>
  );
}

function AddStock({ onAdded }: { onAdded: () => void }) {
  const [item, setItem] = useState(itemNames[0]);
  const [gender, setGender] = useState<string>(genders[0]);
  const [size, setSize] = useState<string>(sizes[0]);
  const [qty, setQty] = useState("10");
  const [error, setError] = useState("");

  async function add() {
    const worn = isWorn(item);
    const err = await call("/api/stock", "POST", { item, qty: Number(qty), gender: worn ? gender : "Any", size: worn ? size : "Free" });
    setError(err ?? "");
    if (!err) onAdded();
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Select label="Item" value={item} options={itemNames} onChange={setItem} />
      {isWorn(item) ? (
        <>
          <Select label="For" value={gender} options={genders} onChange={setGender} />
          <Select label="Size" value={size} options={sizes} onChange={setSize} />
        </>
      ) : (
        <span className="hidden sm:col-span-2 sm:block" />
      )}
      <label>
        <span className="label block text-mute">Qty</span>
        <input value={qty} onChange={(e) => setQty(e.target.value.replace(/\D/g, ""))} inputMode="numeric" className="mt-2 w-full border border-fg/20 bg-transparent p-3 outline-none focus:border-gold" />
      </label>
      {error && <p className="label col-span-full text-flame">{error}</p>}
      <div className="col-span-full">
        <PrimaryButton onClick={add}>Add to stock</PrimaryButton>
      </div>
    </div>
  );
}
