import Logo from "@/components/ui/Logo";
import { users } from "@/lib/auth/users";
import { roles } from "@/lib/data";

export default function SignIn() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 px-[5vw] py-10">
      <Logo />
      <div>
        <p className="label text-gold">Demo sign-in</p>
        <h1 className="mt-2 text-6xl leading-none">Who are you tonight?</h1>
        <p className="mt-3 text-mute">Pick an account. Each role sees and does different things.</p>
      </div>
      <ul className="grid gap-px bg-fg/15">
        {users.map((u) => {
          const role = roles.find((r) => r.id === u.role)!;
          return (
            <li key={u.id} className="bg-night">
              <form action="/api/auth/signin" method="post">
                <button
                  name="user"
                  value={u.id}
                  className="group flex w-full items-center gap-4 p-4 text-left transition-colors duration-300 ease-snap hover:bg-gold hover:text-night"
                >
                  <role.icon className="size-5 text-gold transition-colors duration-300 ease-snap group-hover:text-night" />
                  <span className="flex-1 font-display text-3xl leading-none">{u.name}</span>
                  <span className="label text-mute transition-colors duration-300 ease-snap group-hover:text-night">{role.label}</span>
                </button>
              </form>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
