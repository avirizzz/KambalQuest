import Link from "next/link";

const links = [
  { href: "#story", label: "How it works" },
  { href: "#hood", label: "Under the hood" },
  { href: "#roles", label: "Join" },
];

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-80 flex items-center justify-between px-[5vw] py-4.5 text-white mix-blend-difference md:px-[4vw] md:py-5.5">
      <a href="#top" className="font-display text-3xl leading-none tracking-tight">Kambal</a>
      <div className="flex items-center gap-10">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="label hidden md:block">{l.label}</a>
        ))}
        <Link href="/home" className="label border border-white px-5 py-3.5 transition-colors duration-300 ease-snap hover:bg-white hover:text-black">
          Open app
        </Link>
      </div>
    </nav>
  );
}
