import { Suspense } from "react";
import { requireSession } from "@/lib/auth/session";
import { permsOf } from "@/lib/auth/roles";
import { roles } from "@/lib/data";
import { Section } from "@/components/home/Section";
import { NgoPicker } from "@/components/me/NgoPicker";

export default function MePage() {
  return (
    <Suspense>
      <Profile />
    </Suspense>
  );
}

async function Profile() {
  const me = await requireSession();
  const role = roles.find((r) => r.id === me.role)!;
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <div>
        <p className="label text-gold">{role.label}</p>
        <h1 className="mt-2 text-6xl leading-none">{me.name}</h1>
        <p className="mt-3 text-mute">{role.blurb}</p>
      </div>
      {me.role !== "seeker" && (
        <Section title={me.role === "coordinator" ? "Your NGO" : "Your NGO · or work independently"}>
          <NgoPicker />
        </Section>
      )}
      <Section title="What you can do">
        <ul className="flex flex-wrap gap-px bg-fg/15">
          {permsOf(me.role).map((p) => (
            <li key={p} className="label bg-night px-3 py-2 text-fg">
              {p}
            </li>
          ))}
        </ul>
      </Section>
      <form action="/api/auth/signout" method="post">
        <button className="cta justify-center border-fg/25 hover:border-gold hover:text-gold">Sign out</button>
      </form>
    </div>
  );
}
