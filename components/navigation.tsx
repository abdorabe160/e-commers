"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

import { profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import avatar from "@/public/avatar.png";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Hash picked in the mobile menu. Navigating while the menu's collapse
  // animation runs cancels the browser's smooth scroll, so we wait for the
  // exit animation to finish and only then go to the section.
  const pendingHash = useRef<string | null>(null);

  const goToPendingHash = () => {
    const hash = pendingHash.current;
    pendingHash.current = null;
    if (!hash) return;
    if (window.location.hash === hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.location.hash = hash;
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-300",
        (scrolled || open) && "shadow-[0_1px_0_var(--line),0_10px_30px_-24px_rgb(47_51_73/0.5)]"
      )}
    >
      <a
        href="#about"
        className="sr-only bg-ink px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto flex h-(--header-h) max-w-6xl items-center justify-between px-4 sm:px-8 xl:px-0"
      >
        <a
          href="#home"
          className="flex min-h-11 items-center gap-2.5 sm:gap-3"
          aria-label={`${profile.name}, back to top`}
        >
          <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-ink p-0.5 lg:size-12 [@media(max-height:500px)]:size-9">
            <Image
              src={avatar}
              alt=""
              width={44}
              height={44}
              className="size-full rounded-full object-cover"
            />
          </span>
          <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-ink lg:text-2xl">
            {profile.name}
          </span>
        </a>

        <ul className="hidden items-center gap-5 md:flex lg:gap-10">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative inline-flex h-11 items-center font-display text-base font-medium text-ink after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-sand after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 bg-ink px-5 font-display text-[0.9375rem] font-medium text-white transition-colors hover:bg-[#1f2235]"
            >
              Let&apos;s talk
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center text-ink transition-colors hover:bg-cream md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <AnimatePresence onExitComplete={goToPendingHash}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-line bg-white md:hidden"
          >
            <ul className="px-4 py-3 sm:px-8">
              {[...links, { label: "Let's talk", href: "#contact" }].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      pendingHash.current = link.href;
                      setOpen(false);
                    }}
                    className="flex items-center justify-between border-b border-line py-3.5 font-display text-lg font-medium text-ink last:border-0"
                  >
                    {link.label}
                    <ArrowRight className="size-4 text-sand-deep" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
