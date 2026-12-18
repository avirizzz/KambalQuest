import type { RoleId } from "./roles";

export type SessionUser = { id: string; name: string; role: RoleId };

/** Demo identity provider. Swap for Cognito groups later: same SessionUser shape. */
export const users: SessionUser[] = [
  { id: "u-asha", name: "Asha Verma", role: "volunteer" },
  { id: "u-dev", name: "Dev Malhotra", role: "volunteer" },
  { id: "u-ravi", name: "Ravi Kumar", role: "volunteer" },
  { id: "u-kabir", name: "Kabir Singh", role: "coordinator" },
  { id: "u-nisha", name: "Nisha Arora", role: "coordinator" },
  { id: "u-guest", name: "Guest seeker", role: "seeker" },
];
