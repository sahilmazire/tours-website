"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Field, inputClass } from "./Field";
import { tours } from "@/data/tours";
import { useT } from "@/lib/i18n/LanguageProvider";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(/^[0-9+\s-]{10,15}$/, "Enter a valid phone number"),
  destination: z.string().min(1, "Choose a destination"),
  message: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});
type Values = z.infer<typeof schema>;

const places = Array.from(new Set(tours.map((t) => (t.country === "India" ? t.destination : t.country)))).sort();

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const { t } = useT();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { destination: "" } });
  const on = (id: keyof Values) => ({ "aria-invalid": !!errors[id], "aria-describedby": `c-${id}-err` });

  return (
    <form noValidate aria-label="Contact form" onSubmit={handleSubmit(() => { setSent(true); reset(); })} className="grid gap-x-5 sm:grid-cols-2">
      <Field id="c-name" label={t("f.name")} error={errors.name?.message}><input id="c-name" autoComplete="name" className={inputClass} {...on("name")} {...register("name")} /></Field>
      <Field id="c-email" label={t("f.email")} error={errors.email?.message}><input id="c-email" type="email" autoComplete="email" className={inputClass} {...on("email")} {...register("email")} /></Field>
      <Field id="c-phone" label={t("f.phone")} error={errors.phone?.message}><input id="c-phone" type="tel" autoComplete="tel" className={inputClass} {...on("phone")} {...register("phone")} /></Field>
      <Field id="c-destination" label={t("f.destination")} error={errors.destination?.message}>
        <select id="c-destination" className={inputClass} {...on("destination")} {...register("destination")}>
          <option value="">{t("f.choose")}</option>
          {places.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field id="c-message" label={t("f.message")} error={errors.message?.message}><textarea id="c-message" rows={5} className={`${inputClass} py-3`} {...on("message")} {...register("message")} /></Field>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary">{t("f.send")}</button>
        <p role="status" aria-live="polite" className="mt-3 text-sm font-semibold text-plum">{sent ? t("f.sentContact") : ""}</p>
      </div>
    </form>
  );
}
