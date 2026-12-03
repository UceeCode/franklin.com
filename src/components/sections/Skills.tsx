"use client";

import { motion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { linkedSkills, skillGroupOrder, skillGroups, skillProjectCount } from "@/data/portfolio";
import type { SkillGroup } from "@/data/portfolio";

export function Skills() {
  const { role, setSkillFilter } = usePortfolio();
  const groups = skillGroupOrder[role]
    .map((name) => skillGroups.find((g) => g.name === name))
    .filter((g): g is SkillGroup => !!g);

  const showProjects = (skill: string) => {
    setSkillFilter(skill);
    document.getElementById("work")?.scrollIntoView({ block: "start" });
    // Move keyboard focus with the scroll so screen reader users land on the results.
    const heading = document.getElementById("work-title");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="skills-title" title="Skills" lede="The number on a skill is how many projects use it. Select one to see them." />

        <ul className="border-t border-line">
          {groups.map((group) => (
            <motion.li
              key={group.name}
              layout
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-4 border-b border-line py-6 md:grid-cols-12 md:gap-8 md:py-7"
            >
              <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-navy-deep md:col-span-3 md:pt-1">
                {group.name}
              </h3>
              <ul className="flex flex-wrap gap-2 md:col-span-9">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    {linkedSkills.has(skill) ? (
                      <button
                        type="button"
                        onClick={() => showProjects(skill)}
                        aria-label={`${skill}: show ${skillProjectCount(skill)} ${skillProjectCount(skill) === 1 ? "project" : "projects"} that use it`}
                        className="group inline-flex items-center gap-1 rounded-md border border-navy/30 bg-white py-1.5 pl-3 pr-1.5 text-[0.95rem] font-medium text-navy transition-[background-color,color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-navy hover:bg-navy hover:text-white active:translate-y-0"
                      >
                        {skill}
                        <span className="ml-1 inline-flex min-w-5 justify-center rounded bg-ice px-1 text-xs tabular-nums text-navy transition-colors group-hover:bg-ice/20 group-hover:text-white">
                          {skillProjectCount(skill)}
                        </span>
                      </button>
                    ) : (
                      <span className="inline-flex rounded-md bg-paper px-3 py-1.5 text-[0.95rem] text-muted">{skill}</span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
