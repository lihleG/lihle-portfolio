"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { OutlineWord } from "@/components/ui/OutlineWord";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { skillCategories, type SkillCategoryId } from "@/data/skills";
import { projectsUsing } from "@/lib/skill-projects";
import { cn } from "@/lib/utils";

type Filter = "all" | SkillCategoryId;

/** Only projects with a tech stack can be used to highlight technologies. */
const linkedProjects = projects.filter((p) => p.techStack.length > 0);

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...skillCategories.map((c) => ({ id: c.id, label: c.label })),
  ];

  // Technologies (by unique name) the selected project uses, for the screen-reader summary
  const highlightedCount = useMemo(() => {
    if (!activeProject) return 0;
    const names = new Set<string>();
    skillCategories.forEach((c) =>
      c.skills.forEach((s) => {
        if (projectsUsing(s.name).some((p) => p.slug === activeProject)) names.add(s.name);
      }),
    );
    return names.size;
  }, [activeProject]);

  const activeName = linkedProjects.find((p) => p.slug === activeProject)?.name;

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-40">
      <OutlineWord word="STACK" />
      <div className="container-x">
        <SectionHeading
          titleId="skills-title"
          index="02"
          eyebrow="Technical skills"
          title="The technology ecosystem I build with."
          highlight={["ecosystem"]}
          description="Grouped by the part of a product they help me build. These are the tools I work with and keep learning — filter by area, or pick a project to see which technologies it uses."
        />

        <div role="group" aria-label="Filter technologies by area" className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                data-cursor="button"
                className={cn(
                  "relative rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors",
                  on ? "border-transparent text-bg" : "border-white/10 text-muted hover:text-white",
                )}
              >
                {on ? (
                  <motion.span
                    layoutId="skill-filter"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </div>

        {linkedProjects.length > 0 ? (
          <div className="mb-10">
            <div role="group" aria-label="Highlight technologies by project" className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/40">
                Used in
              </span>
              {linkedProjects.map((p) => {
                const on = activeProject === p.slug;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActiveProject(on ? null : p.slug)}
                    data-cursor="button"
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors",
                      on
                        ? "border-violet/60 bg-violet/15 text-white"
                        : "border-white/10 text-muted hover:border-white/25 hover:text-white",
                    )}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="mt-3 min-h-5 text-sm text-muted">
              {activeName
                ? `${activeName} uses ${highlightedCount} of the technologies below (highlighted).`
                : null}
            </p>
          </div>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((cat, ci) => {
            const dimmed = filter !== "all" && filter !== cat.id;
            return (
              <Reveal
                key={cat.id}
                delay={0.06 * ci}
                className={cn("h-full", cat.id === "tools" && "md:col-span-2")}
              >
                <div
                  className={cn(
                    "surface-card h-full rounded-3xl p-6 transition-all duration-500 sm:p-8",
                    dimmed && "scale-[0.985] opacity-30 saturate-0",
                  )}
                >
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight">{cat.label}</h3>
                      <p className="mt-1 text-sm text-muted">{cat.blurb}</p>
                    </div>
                    <span className="font-mono text-xs text-white/40">
                      {String(cat.skills.length).padStart(2, "0")}
                    </span>
                  </div>

                  <ul
                    className={cn(
                      "grid grid-cols-2 gap-3 sm:grid-cols-3",
                      cat.id === "tools" && "md:grid-cols-4",
                    )}
                  >
                    {cat.skills.map((skill, si) => {
                      const usedIn = projectsUsing(skill.name);
                      const highlighted = activeProject !== null && usedIn.some((p) => p.slug === activeProject);
                      const faded = activeProject !== null && !highlighted;

                      return (
                        <li key={skill.name}>
                          <Reveal y={14} delay={si * 0.05} className="h-full">
                            <div
                              style={{ "--c": skill.color } as CSSProperties}
                              className={cn(
                                "group flex h-full flex-col items-start gap-3 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_18px_40px_-18px_var(--c)]",
                                highlighted
                                  ? "border-violet/60 bg-violet/10 shadow-[0_18px_40px_-20px_rgb(139_92_246/0.8)]"
                                  : "border-white/[0.07] bg-white/[0.02]",
                                faded && "opacity-35",
                              )}
                            >
                              <skill.icon
                                aria-hidden="true"
                                className="size-7 text-white/60 transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--c)]"
                              />
                              <span className="text-sm font-medium text-white/90">{skill.name}</span>

                              {usedIn.length > 0 ? (
                                <p className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-1 text-[0.65rem]">
                                  <span className="font-mono uppercase tracking-[0.16em] text-white/35">Used in</span>
                                  {usedIn.map((p) => (
                                    <Link
                                      key={p.slug}
                                      href={`/projects/${p.slug}`}
                                      data-cursor="button"
                                      className="text-violet underline-offset-2 hover:underline"
                                    >
                                      {p.name}
                                    </Link>
                                  ))}
                                </p>
                              ) : null}
                            </div>
                          </Reveal>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
