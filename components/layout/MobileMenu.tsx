"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { company } from "@/lib/constants";
import { serviceSummaries } from "@/data/services";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/projekte", label: "Projekte" },
  { href: "/blog", label: "Blog" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
            aria-label="Menü schließen"
            onClick={onClose}
          />
          <motion.nav
            className={cn(
              "absolute right-0 top-0 flex h-full w-[min(100%,22rem)] flex-col bg-white shadow-xl"
            )}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            aria-label="Hauptnavigation mobil"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="flex flex-col gap-1 text-destructive"
                aria-label={`Notdienst anrufen unter ${company.phone}`}
              >
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Notdienst
                </span>
                <span className="flex items-center gap-2 text-lg font-bold">
                  <Phone className="size-5" aria-hidden />
                  {company.phone}
                </span>
              </a>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-xl"
                onClick={onClose}
                aria-label="Navigation schließen"
              >
                <X className="size-6" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">
              <p className="mb-3 text-sm font-semibold text-foreground">
                Leistungen
              </p>
              <ul className="mb-8 space-y-1">
                {serviceSummaries.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/leistungen/${s.slug}`}
                      className="block rounded-xl px-3 py-2.5 text-base text-foreground hover:bg-muted"
                      onClick={onClose}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/leistungen"
                    className="block rounded-xl px-3 py-2.5 text-base font-medium text-primary hover:bg-muted"
                    onClick={onClose}
                  >
                    Alle Leistungen
                  </Link>
                </li>
              </ul>
              <ul className="space-y-1">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block rounded-xl px-3 py-2.5 text-base text-foreground hover:bg-muted"
                      onClick={onClose}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-border p-5">
              <Link
                href="/kontakt"
                onClick={onClose}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-12 w-full rounded-xl text-base shadow-lg"
                )}
              >
                Angebot anfragen
              </Link>
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
