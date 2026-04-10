"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FadeInUp } from "@/components/animations/FadeInUp";

const ctaSchema = z.object({
  name: z.string().min(2, "Bitte Ihren Namen angeben."),
  phone: z.string().min(6, "Bitte Telefon angeben."),
  message: z.string().min(10, "Kurze Beschreibung Ihres Anliegens."),
});

type CtaValues = z.infer<typeof ctaSchema>;

export function CTASection() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CtaValues>({
    resolver: zodResolver(ctaSchema),
  });

  async function onSubmit(data: CtaValues) {
    void data;
    await new Promise((r) => setTimeout(r, 700));
    setDone(true);
  }

  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <FadeInUp>
          <h2 className="mb-2 text-center font-heading text-3xl font-bold text-white md:text-[40px]">
            Kostenlose Beratung anfordern – Heute noch!
          </h2>
          <p className="mb-10 text-center text-white/85">
            Hinterlassen Sie Ihre Daten – wir rufen Sie zeitnah zurück.
          </p>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl bg-white p-6 shadow-xl md:p-10"
            noValidate
          >
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="cta-name">Name *</Label>
                <Input id="cta-name" {...register("name")} aria-invalid={!!errors.name} />
                {errors.name ? (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="cta-phone">Telefon *</Label>
                <Input
                  id="cta-phone"
                  type="tel"
                  {...register("phone")}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone ? (
                  <p className="text-sm text-destructive">{errors.phone.message}</p>
                ) : null}
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <Label htmlFor="cta-message">Nachricht *</Label>
              <Textarea
                id="cta-message"
                rows={4}
                {...register("message")}
                aria-invalid={!!errors.message}
              />
              {errors.message ? (
                <p className="text-sm text-destructive">{errors.message.message}</p>
              ) : null}
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || done}
              className="mt-6 h-12 w-full rounded-xl text-base shadow-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
                  Senden…
                </>
              ) : done ? (
                "Gesendet – wir melden uns!"
              ) : (
                "Beratung anfragen"
              )}
            </Button>
            {done ? (
              <p className="mt-4 text-center text-sm text-emerald-700" role="status">
                Vielen Dank! Wir haben Ihre Anfrage erhalten.
              </p>
            ) : null}
          </form>
        </FadeInUp>
      </div>
    </section>
  );
}
