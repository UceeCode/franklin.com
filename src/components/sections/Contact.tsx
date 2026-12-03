import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { contactMessage, profile, roles } from "@/data/portfolio";

export function Contact() {
  const links = [
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="size-5" /> },
    { href: profile.github, label: "GitHub", icon: <GitHubIcon className="size-5" /> },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-navy-deep text-white">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:px-8 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="contact-title" className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-balance md:text-[3.25rem]">
              {contactMessage}
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-10 inline-flex items-center gap-3 border-b border-ice/40 pb-1 font-display text-xl font-medium text-ice transition-colors hover:border-ice hover:text-white md:text-2xl"
            >
              <Mail className="size-5 md:size-6" aria-hidden />
              <span className="break-all">{profile.email}</span>
            </a>
            <div className="mt-5">
              <CopyEmail email={profile.email} />
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-4 lg:col-start-9 lg:pt-3">
            <div>
              <h3 className="text-sm text-ice-dim">Elsewhere</h3>
              <ul className="mt-3 divide-y divide-line-dark border-y border-line-dark">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 py-4 text-lg text-white transition-colors hover:text-ice"
                    >
                      {l.icon}
                      {l.label}
                      <span className="sr-only">(opens in a new tab)</span>
                      <ArrowUpRight className="ml-auto size-4 text-ice-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm text-ice-dim">Resumes (PDF)</h3>
              <div className="mt-3 flex flex-col gap-2.5">
                {(["software", "ai"] as const).map((r) => (
                  <ButtonLink
                    key={r}
                    tone="dark"
                    variant={r === "software" ? "primary" : "secondary"}
                    href={roles[r].resume}
                    download
                    className="justify-start"
                    icon={<FileText className="size-4" aria-hidden />}
                  >
                    {roles[r].resumeLabel}
                  </ButtonLink>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-navy-deep text-ice-dim">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="border-t border-line-dark py-6 text-sm">© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}
