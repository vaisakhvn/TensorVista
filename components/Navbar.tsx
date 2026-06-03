"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const links = [
  { label: "Home", href: "#" },
  { label: "Explorers", href: "#explorers" },
  { label: "Learning", href: "#learning" },
  { label: "Notes", href: "#notes" },
  { label: "Open Source", href: "#open-source" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 90], ["rgba(9, 11, 16, 0.95)", "rgba(9, 11, 16, 0.98)"]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10"
      style={{ background }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
      >
        <a href="/" className="text-sm font-semibold tracking-wide text-white" aria-label="TensorVista home">
          TensorVista
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white/70 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <motion.a
          href="/explorers/derivative"
          className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/[0.14]"
          whileHover={{ y: -1, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Open explorer
        </motion.a>
      </nav>
    </motion.header>
  );
}
