import { profile } from "@/config/profile";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Profile", href: "#about" },
  { label: "Practice Areas", href: "#practice-areas" },
  { label: "Credentials", href: "#qualifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const siteConfig = {
  title: `${profile.identity.name} · ${profile.identity.designation} · Review Prototype`,
  description: `Professional profile of ${profile.identity.name}, Advocate, ${profile.identity.location}. Local review prototype pending approval.`,
} as const;
