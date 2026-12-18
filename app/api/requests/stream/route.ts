import { getSession } from "@/lib/auth/session";
import { canSee } from "@/lib/requests/rules";
import { list, subscribe } from "@/lib/requests/store";
import type { LiveEvent } from "@/lib/requests/types";

/** Server-sent events: one snapshot, then every create and update the user may see. */
export async function GET(req: Request) {
  const user = await getSession();
  if (!user) return new Response("Sign in first", { status: 401 });

  const enc = new TextEncoder();
  let stop = () => {};

  const stream = new ReadableStream({
    start(ctrl) {
      const send = (e: LiveEvent) => ctrl.enqueue(enc.encode(`data: ${JSON.stringify(e)}\n\n`));
      send({ type: "snapshot", items: list().filter((r) => canSee(user, r)) });

      const off = subscribe((e) => {
        if (e.type === "snapshot" || canSee(user, e.item)) send(e);
      });
      const beat = setInterval(() => ctrl.enqueue(enc.encode(": ping\n\n")), 25_000);
      stop = () => {
        off();
        clearInterval(beat);
      };
      req.signal.addEventListener("abort", stop);
    },
    cancel: () => stop(),
  });

  return new Response(stream, {
    headers: { "content-type": "text/event-stream", "cache-control": "no-cache, no-transform", connection: "keep-alive" },
  });
}
