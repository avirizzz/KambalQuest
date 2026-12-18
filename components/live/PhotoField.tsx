"use client";

import { Camera, X } from "lucide-react";

/** Phone photos are far too big to send. Shrink to a small JPEG. */
async function shrink(file: File, max = 360) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * k);
  canvas.height = Math.round(bmp.height * k);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.6);
}

type Props = { value?: string; onChange: (url?: string) => void };

export function PhotoField({ value, onChange }: Props) {
  return (
    <div className="mt-5">
      <span className="label block text-mute">Photo · optional</span>
      {value ? (
        <div className="relative mt-2 w-fit">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Spot preview" className="h-28 border border-fg/20" />
          <button
            type="button"
            aria-label="Remove photo"
            onClick={() => onChange(undefined)}
            className="absolute -right-2 -top-2 grid size-7 place-items-center bg-night text-fg ring-1 ring-fg/30 hover:text-gold"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : (
        <label className="label mt-2 flex cursor-pointer items-center gap-2 border border-dashed border-fg/30 p-3 text-mute transition-colors duration-300 ease-snap hover:border-gold hover:text-gold">
          <Camera className="size-4" /> Take or choose a photo
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) onChange(await shrink(file).catch(() => undefined));
            }}
          />
        </label>
      )}
    </div>
  );
}
