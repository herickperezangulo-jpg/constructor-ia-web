// Tipos de dominio de Constructor IA. Alineados con las tablas de Supabase.

export type Role = "visitor" | "lead" | "student" | "admin";
export type MembershipStatus = "active" | "inactive" | "trial" | "cancelled";
export type MembershipPlan = "free" | "monthly" | "lifetime" | "premium";
export type ProgressState = "pending" | "in_progress" | "completed";
export type Level = "inicial" | "intermedio" | "avanzado";
export type ContentAccess = "free" | "premium";

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarColor: string;
  membership: MembershipStatus;
  plan: MembershipPlan;
}

export interface RoadmapStep {
  id: number;
  slug: string;
  name: string;
  objective: string;
  short: string;
  lessons: string[];
  resources: string[];
  prompts: string[];
  tasks: string[];
  agentSlug: string;
  state: ProgressState;
  progress: number; // 0-100
}

export interface Course {
  id: string;
  title: string;
  description: string;
  cover: string; // clase css de gradiente (reserva)
  image?: string; // ruta opcional a banner real, ej: /modulos/fase-1.jpg
  lessons: number;
  level: Level;
  access: ContentAccess;
  tag: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: Level;
  access: ContentAccess;
  courseId: string;
  skillSlug?: string;
  agentSlug?: string;
  cover: string;
}

export interface Skill {
  slug: string;
  name: string;
  level: Level;
  icon: string;
  lessons: number;
  progress: number;
  agentSlug?: string;
}

export interface Agent {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  systemPrompt: string;
  starters: string[];
}

export interface CommunityEvent {
  id: string;
  name: string;
  day: string;
  time: string;
  description: string;
  category: string;
  recurring: boolean;
}

export interface Resource {
  id: string;
  title: string;
  type: string;
  access: ContentAccess;
  icon: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  color: string;
}
