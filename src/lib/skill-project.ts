import { projects, type Project } from "@/data/projects";

/** "Next.js" → "nextjs", "C#" → "csharp", "ASP.NET Core" → "aspnetcore" */
export function techKey(name: string) {
  return name
    .toLowerCase()
    .replace(/#/g, "sharp")
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Projects whose CONFIRMED tech stack includes the given skill.
 * Only `techStack` is used — never the unverified candidates — so a skill is
 * only ever linked to a project once the technology is genuinely confirmed.
 */
export function projectsUsing(skillName: string): Project[] {
  const key = techKey(skillName);
  return projects.filter((p) => p.techStack.some((t) => techKey(t) === key));
}
