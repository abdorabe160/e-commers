import Image from "next/image";
import { ArrowUp } from "lucide-react";

import { profile } from "@/lib/portfolio-data";
import avatar from "@/public/avatar.png";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Selected projects", href: "#projects" },
  { label: "Tools I work with", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const elsewhere = [{ label: "GitHub", href: profile.github }, ...profile.socials];

// Tall enough to tap comfortably; the lists below drop their spacing to match.
const linkClassName =
  "inline-flex min-h-11 items-center text-white/85 transition-colors hover:text-white hover:underline";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-4 pb-8 pt-14 text-white sm:px-8 sm:pb-10 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 space-y-5 lg:col-span-1">
            <p className="flex items-center gap-3">
              <Image
                src={avatar}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full object-cover ring-2 ring-white"
              />
              <span className="font-display text-2xl font-semibold tracking-tight">
                {profile.name}
              </span>
            </p>
            <p className="leading-[1.8] text-white/85">
              {profile.fullName}
              <br />
              {profile.role} · {profile.location}
            </p>
            <p lang="ar" dir="rtl" className="text-left text-white/70">
              {profile.fullNameAr} · {profile.roleAr}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-xl font-semibold">Navigate</h2>
            <ul className="mt-3 sm:mt-4">
              {navigation.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClassName}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-xl font-semibold">Elsewhere</h2>
            <ul className="mt-3 sm:mt-4">
              {elsewhere.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClassName}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="font-display text-xl font-semibold">Contact</h2>
            <ul className="mt-3 sm:mt-4">
              <li>
                <a href={`mailto:${profile.email}`} className={`${linkClassName} break-all`}>
                  {profile.email}
                </a>
              </li>
              <li className="py-2 text-white/85">{profile.availability}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/25 pt-8 text-sm text-white/75 sm:mt-16 sm:flex-row">
          <p className="text-center sm:text-start">
            &copy; {new Date().getFullYear()} {profile.fullName} ({profile.name}). Built
            with Next.js &amp; Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
