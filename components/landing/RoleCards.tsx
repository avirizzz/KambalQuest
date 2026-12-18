import Heading from "@/components/ui/Heading";
import { roles } from "@/lib/data";
import clsx from "clsx";

export default function RoleCards() {
  return (
    <section className="py-8 lg:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Heading eyebrow="Pick your part" title="Everyone has a role." />
      </div>
      <div className="no-bar mx-auto mt-8 flex max-w-6xl snap-x gap-4 overflow-x-auto px-4 pb-3 lg:grid lg:grid-cols-5 lg:overflow-visible">
        {roles.map(({ id, label, blurb, icon: Icon, tone, actions }) => (
          <article
            key={id}
            className={clsx("edge pop min-w-64 shrink-0 snap-start rounded-2xl p-5 lg:min-w-0", tone)}
          >
            <Icon size={28} />
            <h3 className="mt-4 font-display text-xl font-bold">{label}</h3>
            <p className="mt-1 text-sm text-ink/70">{blurb}</p>
            <ul className="mt-4 space-y-1.5 text-sm font-medium">
              {actions.map(({ label: action, icon: ActionIcon }) => (
                <li key={action} className="flex items-center gap-2">
                  <ActionIcon size={14} /> {action}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
