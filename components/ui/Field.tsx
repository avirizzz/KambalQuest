import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export const input =
  "mt-2 w-full border border-fg/20 bg-transparent p-3 outline-none placeholder:text-mute/60 focus:border-gold";

export function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={className}>
      <span className="label block text-mute">{label}</span>
      {children}
    </label>
  );
}

type SelectProps = { label: string; value: string; options: readonly string[]; onChange: (v: string) => void; className?: string };

/** Native select, so phones show their own picker. */
export function Select({ label, value, options, onChange, className }: SelectProps) {
  return (
    <Field label={label} className={className}>
      <span className="relative block">
        <select value={value} onChange={(e) => onChange(e.target.value)} className={`${input} cursor-pointer appearance-none bg-night pr-10`}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 mt-1 size-4 -translate-y-1/2 text-gold" />
      </span>
    </Field>
  );
}

export const PrimaryButton = ({ busy, children, ...rest }: React.ComponentProps<"button"> & { busy?: boolean }) => (
  <button
    {...rest}
    disabled={busy || rest.disabled}
    className="cta w-full justify-center border-gold bg-gold text-night hover:border-fg hover:bg-fg disabled:opacity-60"
  >
    {children}
  </button>
);
