"use client";

import { LogOut, Plus } from "lucide-react";
import { useCreateAction } from "@/components/home/useCreateAction";
import { useLive } from "@/components/live/RequestsProvider";
import { useSession } from "@/components/session/SessionProvider";
import { roles } from "@/lib/data";

const btn =
  "label inline-flex items-center gap-2 border px-4 py-3 transition-colors duration-300 ease-snap";

/** Who is signed in, the role's main action and sign out. */
export function MenuFooter({ onDone }: { onDone: () => void }) {
  const me = useSession();
  const role = roles.find((r) => r.id === me.role)!;
  const create = useCreateAction();
  const { openComposer } = useLive();

  return (
    <footer className="shrink-0 border-t border-fg/15 bg-night">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-[5vw] py-3 lg:px-8">
        <p className="mr-auto min-w-0 leading-tight">
          <span className="label block truncate text-mute">{me.name}</span>
          <span className="font-display text-2xl">{role.label}</span>
        </p>
        {create?.open && (
          <button
            onClick={() => {
              onDone();
              openComposer(create.open!);
            }}
            className={`${btn} border-gold bg-gold text-night hover:border-fg hover:bg-fg`}
          >
            <Plus className="size-4" /> {create.label}
          </button>
        )}
        <form action="/api/auth/signout" method="post" className="ml-auto">
          <button
            aria-label="Sign out"
            className={`${btn} border-fg/20 text-mute hover:border-gold hover:text-gold`}
          >
            <LogOut className="size-4" />{" "}
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </form>
      </div>
    </footer>
  );
}
