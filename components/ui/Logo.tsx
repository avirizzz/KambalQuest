import Link from "next/link";
import { Snowflake } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
      <span className="edge grid size-8 place-items-center rounded-lg bg-amber">
        <Snowflake className="size-4" />
      </span>
      Kambal Quest
    </Link>
  );
}
