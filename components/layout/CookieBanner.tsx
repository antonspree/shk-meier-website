"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "mustershk-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      if (!v) {
        const id = window.setTimeout(() => setVisible(true), 0);
        return () => window.clearTimeout(id);
      }
    } catch {
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-live="polite"
    >
      <Alert className="mx-auto max-w-3xl border-border bg-white shadow-lg">
        <Cookie className="size-5 text-primary" aria-hidden />
        <AlertTitle id="cookie-banner-title">Cookies &amp; Datenschutz</AlertTitle>
        <AlertDescription className="mt-2 text-muted-foreground">
          Wir verwenden notwendige Cookies für den Betrieb dieser Website. Weitere Informationen
          finden Sie in unserer{" "}
          <Link href="/datenschutz" className="font-medium text-primary underline">
            Datenschutzerklärung
          </Link>
          .
        </AlertDescription>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            className="rounded-xl"
            onClick={() => {
              try {
                window.localStorage.setItem(STORAGE_KEY, "1");
              } catch {
                /* ignore */
              }
              setVisible(false);
            }}
            aria-label="Cookie-Hinweis schließen und Auswahl speichern"
          >
            Verstanden
          </Button>
        </div>
      </Alert>
    </div>
  );
}
