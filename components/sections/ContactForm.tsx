"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Bitte geben Sie Ihren Namen ein."),
  email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
  phone: z.string().min(6, "Bitte geben Sie eine Telefonnummer ein."),
  subject: z.enum(["sanitaer", "heizung", "klima", "notdienst", "sonstiges"]),
  message: z.string().min(10, "Bitte beschreiben Sie Ihr Anliegen etwas genauer."),
  privacy: z.boolean().refine((v) => v === true, {
    message: "Bitte stimmen Sie der Datenschutzerklärung zu.",
  }),
});

export type ContactFormValues = z.infer<typeof schema>;

type ContactFormProps = {
  id?: string;
};

export function ContactForm({ id = "kontakt-formular" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      subject: "sanitaer",
      privacy: false,
    },
  });

  const subject = useWatch({ control, name: "subject" });
  const privacyAccepted = useWatch({ control, name: "privacy" });

  async function onSubmit() {
    setStatus("idle");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-lg md:p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" className="text-sm text-destructive" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-Mail *</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-destructive" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Telefon *</Label>
        <Input
          id="phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          {...register("phone")}
        />
        {errors.phone ? (
          <p id="phone-error" className="text-sm text-destructive" role="alert">
            {errors.phone.message}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="subject">Betreff *</Label>
        <Select
          value={subject}
          onValueChange={(v) =>
            setValue("subject", v as ContactFormValues["subject"], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger id="subject" aria-label="Betreff wählen">
            <SelectValue placeholder="Betreff" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sanitaer">Sanitär</SelectItem>
            <SelectItem value="heizung">Heizung</SelectItem>
            <SelectItem value="klima">Klima</SelectItem>
            <SelectItem value="notdienst">Notdienst</SelectItem>
            <SelectItem value="sonstiges">Sonstiges</SelectItem>
          </SelectContent>
        </Select>
        {errors.subject ? (
          <p className="text-sm text-destructive" role="alert">
            {errors.subject.message}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Nachricht *</Label>
        <Textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-destructive" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>
      <div className="flex items-start gap-3">
        <Checkbox
          id="privacy"
          checked={privacyAccepted === true}
          onCheckedChange={(c) =>
            setValue("privacy", c === true, { shouldValidate: true })
          }
          aria-invalid={!!errors.privacy}
          aria-describedby={errors.privacy ? "privacy-error" : undefined}
        />
        <div className="grid gap-1">
          <Label htmlFor="privacy" className="text-sm font-normal leading-snug">
            Ich habe die{" "}
            <a href="/datenschutz" className="text-primary underline">
              Datenschutzerklärung
            </a>{" "}
            gelesen und stimme der Verarbeitung meiner Daten zu. *
          </Label>
          {errors.privacy ? (
            <p id="privacy-error" className="text-sm text-destructive" role="alert">
              {errors.privacy.message}
            </p>
          ) : null}
        </div>
      </div>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 w-full rounded-xl text-base shadow-lg"
        aria-busy={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" aria-hidden />
            Wird gesendet…
          </>
        ) : (
          "Nachricht senden"
        )}
      </Button>
      {status === "success" ? (
        <p className="text-center text-sm font-medium text-emerald-700" role="status">
          Vielen Dank! Wir melden uns schnellstmöglich bei Ihnen.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-center text-sm text-destructive" role="alert">
          Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder rufen Sie uns an.
        </p>
      ) : null}
    </form>
  );
}
