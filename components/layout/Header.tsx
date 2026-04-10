"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, Wrench } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { company } from "@/lib/constants";
import { serviceSummaries } from "@/data/services";
import { getServiceIcon } from "@/lib/service-icons";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

const mainNav = [
  { href: "/projekte", label: "Projekte" },
  { href: "/blog", label: "Blog" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b border-transparent bg-white transition-shadow",
          scrolled && "shadow-lg"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-lg font-bold text-foreground"
            aria-label={`${company.name} – Startseite`}
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow">
              <Wrench className="size-5" aria-hidden />
            </span>
            <span className="hidden sm:inline">MusterSHK</span>
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Hauptnavigation"
          >
            <NavigationMenu>
              <NavigationMenuList className="gap-0">
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className="rounded-xl font-medium text-foreground"
                    aria-label="Leistungen Untermenü öffnen"
                  >
                    Leistungen
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="p-2">
                    <ul className="grid w-[min(90vw,22rem)] gap-1">
                      {serviceSummaries.map((s) => {
                        const Icon = getServiceIcon(s.slug);
                        return (
                          <li key={s.slug}>
                            <NavigationMenuLink
                              render={
                                <Link
                                  href={`/leistungen/${s.slug}`}
                                  className="flex items-start gap-3 rounded-lg p-3"
                                />
                              }
                            >
                              <Icon
                                className="mt-0.5 size-5 shrink-0 text-primary"
                                aria-hidden
                              />
                              <span>
                                <span className="block font-medium leading-tight">
                                  {s.title}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {s.short.slice(0, 72)}…
                                </span>
                              </span>
                            </NavigationMenuLink>
                          </li>
                        );
                      })}
                      <li className="border-t border-border pt-1">
                        <NavigationMenuLink
                          render={
                            <Link
                              href="/leistungen"
                              className="rounded-lg p-3 font-semibold text-primary"
                            />
                          }
                        >
                          Alle Leistungen ansehen →
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-destructive">
                Notdienst
              </p>
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="flex items-center justify-end gap-1.5 text-sm font-bold text-destructive hover:underline"
                aria-label={`Notdienst anrufen: ${company.phone}`}
              >
                <Phone className="size-4" aria-hidden />
                {company.phone}
              </a>
            </div>
            <Link
              href="/kontakt"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 rounded-xl px-5 text-sm shadow-lg"
              )}
            >
              Angebot anfragen
            </Link>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Menü öffnen"
          >
            <Menu className="size-6" />
          </Button>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
