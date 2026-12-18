import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-display text-3xl leading-none tracking-tight">
      <span className="size-2.5 bg-gold" />
      Kambal
    </Link>
  );
}
