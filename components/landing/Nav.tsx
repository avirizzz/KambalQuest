import Logo from "@/components/ui/Logo";
import LinkButton from "@/components/ui/LinkButton";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#hood", label: "Under the hood" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-3 top-3 z-40">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full! px-4 py-2">
        <Logo />
        <div className="hidden gap-6 text-sm font-medium text-slate md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </a>
          ))}
        </div>
        <LinkButton href="/home" tone="ink" className="px-4 py-2 text-sm">
          Open app
        </LinkButton>
      </nav>
    </header>
  );
}
