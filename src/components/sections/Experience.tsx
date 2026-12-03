import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TimelineRail } from "@/components/ui/TimelineRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education, experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="experience-title" title="Experience" />

        <TimelineRail>
        <ol className="relative">
          {experience.map((job, i) => (
            <li key={job.company} className="relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-12 md:gap-8 md:pl-0">
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 z-10 size-[11px] rounded-full border-2 md:left-[25%] ${i === 0 ? "border-navy bg-navy" : "border-navy bg-paper"}`}
              />
              <p className="text-sm text-muted md:col-span-3 md:pr-6 md:pt-1 md:text-right lg:whitespace-nowrap">{job.dates}</p>
              <Reveal className="md:col-span-9 md:pl-10">
                <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-navy-deep">{job.company}</h3>
                <p className="mt-1 font-medium text-navy-2">{job.title}</p>
                <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/85">{job.summary}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        </TimelineRail>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-6 md:p-8">
            <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-navy-deep">
              <GraduationCap className="size-5 text-navy-2" aria-hidden />
              Education
            </h3>
            <p className="mt-5 font-medium text-ink">{education.school}</p>
            <p className="mt-1 text-ink/85">{education.qualification}</p>
            <p className="mt-1 text-[0.95rem] text-muted">{education.dates}</p>
          </div>
          <div className="rounded-lg border border-line bg-white p-6 md:p-8">
            <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-navy-deep">
              <Award className="size-5 text-navy-2" aria-hidden />
              Certifications
            </h3>
            <ul className="mt-5 space-y-4">
              {certifications.map((c) => (
                <li key={c.name}>
                  <p className="font-medium leading-snug text-ink">{c.name}</p>
                  <p className="mt-0.5 text-[0.95rem] text-muted">{c.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
