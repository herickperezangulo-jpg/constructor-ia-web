import { Profile } from "@/lib/types";

// Usuario actual simulado (fase mock). En producción viene de Supabase Auth.
export const currentUser: Profile = {
  id: "u_demo",
  name: "Herick",
  email: "acesinfoproductos@gmail.com",
  role: "student", // cambia a "admin" para ver el panel de control
  avatarColor: "from-cyan to-neon",
  membership: "active",
  plan: "premium",
};

export const isAdmin = currentUser.role === "admin";
