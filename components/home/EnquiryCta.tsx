"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useT } from "@/lib/i18n/LanguageProvider";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  phone: z.string().regex(/^[0-9+\s-]{10,15}$/, "Enter a valid phone number"),
});
type Values = z.infer<typeof schema>;

const input = "min-h-[48px] w-full rounded-sm border border-white/30 bg-white px-3 text-ink";

export function EnquiryCta() {
  const [sent, setSent] = useState(false);
  const { t } = useT();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = () => { setSent(true); reset(); };

  return (
    <section className="bg-plum-deep text-white section" aria-labelledby="cta-title">
      <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 id="cta-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t("cta.title")}</h2>
          <p className="mt-3 max-w-md text-white/80">{t("cta.text")}</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2" aria-label="Request a call back">
          <div>
            <label htmlFor="e-name" className="mb-1 block text-sm font-semibold">{t("f.name")}</label>
            <input id="e-name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="e-name-err" className={input} {...register("name")} />
            <p id="e-name-err" className="mt-1 min-h-[1.25rem] text-sm text-gold">{errors.name?.message}</p>
          </div>
          <div>
            <label htmlFor="e-phone" className="mb-1 block text-sm font-semibold">{t("f.phone")}</label>
            <input id="e-phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="e-phone-err" className={input} {...register("phone")} />
            <p id="e-phone-err" className="mt-1 min-h-[1.25rem] text-sm text-gold">{errors.phone?.message}</p>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className="btn btn-primary w-full sm:w-auto">{t("cta.btn")}</button>
            <p role="status" aria-live="polite" className="mt-3 text-sm text-gold">{sent ? t("cta.done") : ""}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
