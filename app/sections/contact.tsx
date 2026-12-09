import { ArrowUpRight, Download, Mail } from "lucide-react";

import { SocialIcon } from "@/components/icons";
import { profile } from "@/lib/portfolio-data";
import { ContactForm, CopyEmailButton } from "./contact-form";
import { Reveal } from "./reveal";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-y relative overflow-hidden bg-mist px-4 sm:px-8"
    >
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">
        <Reveal>
          <p className="font-display text-lg font-semibold text-teal-deep sm:text-xl">Work with me.</p>
          <h2
            id="contact-title"
            className="type-section mt-3 text-balance font-display font-semibold leading-[1.1] tracking-tight text-ink"
          >
            Let&apos;s build something stellar.
          </h2>
          <p className="type-body mt-5 max-w-md text-ink sm:mt-6">
            Have a project in mind, a role to fill, or just want to say hi? Send a
            message and I&apos;ll get back to you.
          </p>

          <p className="mt-8 inline-flex items-center gap-2.5 text-sm font-medium text-ink">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-teal" />
            </span>
            {profile.availability}
          </p>

          <div className="mt-6 flex items-center gap-3 border-y border-mist-deep py-3 sm:gap-4 sm:py-4">
            <Mail className="size-5 shrink-0 text-teal" aria-hidden="true" />
            <a
              href={`mailto:${profile.email}`}
              className="flex min-h-11 min-w-0 flex-1 items-center break-all font-display text-base font-medium text-ink hover:underline sm:text-lg"
            >
              {profile.email}
            </a>
            <CopyEmailButton />
          </div>

          <ul className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border border-ink/20 bg-white/50 px-3 text-sm sm:gap-2.5 sm:px-4 font-medium text-ink transition-colors hover:border-ink hover:bg-white"
                >
                  <SocialIcon label={social.label} className="size-4" />
                  {social.label}
                  <ArrowUpRight className="size-3.5 text-ink-soft" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/Abdelrahman-Mohamed-Rabie-CV.pdf"
            download
            className="mt-6 inline-flex h-11 items-center gap-2 border border-ink/20 bg-white/50 px-4 font-display text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-white"
          >
            <Download className="size-4 text-teal" aria-hidden="true" />
            Download CV (PDF)
          </a>
        </Reveal>

        {/* Form panel over a mist arc, like the reference's photo over its circle. */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-28 left-1/2 aspect-square w-[118%] -translate-x-1/2 rounded-full bg-mist-deep/70 sm:-bottom-40"
          />
          <Reveal delay={0.12} className="relative">
            <div className="bg-white p-5 shadow-frame sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
