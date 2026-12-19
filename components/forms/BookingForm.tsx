"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Field, inputClass } from "./Field";
import { tours } from "@/data/tours";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/LanguageProvider";

const schema = z.object({
  tour: z.string().min(1, "Choose a tour"),
  travelDate: z.string().min(1, "Choose a travel date"),
  adults: z.number({ error: "Enter number of adults" }).int().min(1, "At least 1 adult").max(20, "Up to 20 adults"),
  children: z.number({ error: "Enter 0 or more" }).int().min(0, "Cannot be negative").max(10, "Up to 10 children"),
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(/^[0-9+\s-]{10,15}$/, "Enter a valid phone number"),
  requests: z.string().max(500, "Keep it under 500 characters").optional(),
});
type Values = z.infer<typeof schema>;

export function BookingForm() {
  const params = useSearchParams();
  const { t } = useT();
  const initial = tours.some((t) => t.slug === params.get("tour")) ? (params.get("tour") as string) : "";
  const [minDate, setMinDate] = useState("");
  const [done, setDone] = useState<{ ref: string; values: Values } | null>(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { tour: initial, adults: 2, children: 0, travelDate: "", requests: "" },
  });
  const on = (id: keyof Values) => ({ "aria-invalid": !!errors[id], "aria-describedby": `b-${id}-err` });

  useEffect(() => { setMinDate(new Date().toISOString().slice(0, 10)); }, []);

  const [tourSlug, adults, children] = watch(["tour", "adults", "children"]);
  const selected = useMemo(() => tours.find((t) => t.slug === tourSlug), [tourSlug]);
  const adultCount = Number.isFinite(adults) ? adults : 0;
  const childCount = Number.isFinite(children) ? children : 0;

  const onSubmit = (values: Values) => {
    const ref = `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    try { localStorage.setItem("shivsagar:last-enquiry", JSON.stringify({ ref, tour: values.tour, travelDate: values.travelDate })); } catch { /* storage unavailable */ }
    setDone({ ref, values });
  };

  if (done) {
    const doneTour = tours.find((x) => x.slug === done.values.tour);
    return (
      <div role="status" className="mx-auto max-w-xl border border-line bg-white p-8 text-center">
        <CheckCircle2 size={40} aria-hidden className="mx-auto text-gold-dark" />
        <h2 className="mt-4 text-2xl font-extrabold text-plum">{t("b.doneTitle")}</h2>
        <p className="mt-2 text-ink-soft">Reference {done.ref}. Nothing was sent or charged. On the live site, the team would contact {done.values.name} to confirm {doneTour?.name} for {done.values.travelDate}.</p>
        <button type="button" className="btn btn-primary mt-6" onClick={() => setDone(null)}>{t("b.again")}</button>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <form noValidate aria-label="Booking enquiry" onSubmit={handleSubmit(onSubmit)} className="grid gap-x-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="b-tour" label={t("f.tour")} error={errors.tour?.message}>
            <select id="b-tour" className={inputClass} {...on("tour")} {...register("tour")}>
              <option value="">{t("f.chooseTour")}</option>
              {tours.map((t) => <option key={t.id} value={t.slug}>{t.name} ({t.durationDays} days)</option>)}
            </select>
          </Field>
        </div>
        <Field id="b-travelDate" label={t("f.date")} error={errors.travelDate?.message}>
          <input id="b-travelDate" type="date" min={minDate} className={inputClass} {...on("travelDate")} {...register("travelDate")} />
        </Field>
        <div className="grid grid-cols-2 gap-x-4">
          <Field id="b-adults" label={t("f.adults")} error={errors.adults?.message}><input id="b-adults" type="number" inputMode="numeric" min={1} className={inputClass} {...on("adults")} {...register("adults", { valueAsNumber: true })} /></Field>
          <Field id="b-children" label={t("f.children")} error={errors.children?.message}><input id="b-children" type="number" inputMode="numeric" min={0} className={inputClass} {...on("children")} {...register("children", { valueAsNumber: true })} /></Field>
        </div>
        <Field id="b-name" label={t("f.fullName")} error={errors.name?.message}><input id="b-name" autoComplete="name" className={inputClass} {...on("name")} {...register("name")} /></Field>
        <Field id="b-email" label={t("f.email")} error={errors.email?.message}><input id="b-email" type="email" autoComplete="email" className={inputClass} {...on("email")} {...register("email")} /></Field>
        <Field id="b-phone" label={t("f.phone")} error={errors.phone?.message}><input id="b-phone" type="tel" autoComplete="tel" className={inputClass} {...on("phone")} {...register("phone")} /></Field>
        <div className="sm:col-span-2">
          <Field id="b-requests" label={t("f.requests")} error={errors.requests?.message}><textarea id="b-requests" rows={4} className={`${inputClass} py-3`} {...on("requests")} {...register("requests")} /></Field>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className="btn btn-primary">{t("f.sendEnquiry")}</button>
          <p className="mt-3 text-sm text-ink-soft">{t("f.enquiryNote")}</p>
        </div>
      </form>

      <aside aria-label="Booking summary" className="self-start border border-line bg-white p-6 lg:sticky lg:top-24">
        <h2 className="text-xl font-bold text-plum">{t("b.summary")}</h2>
        {selected ? (
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-ink-soft">Tour</dt><dd className="font-semibold">{selected.name}</dd></div>
            <div><dt className="text-ink-soft">{t("l.duration")}</dt><dd className="font-semibold">{selected.durationDays} {t("c.days")}</dd></div>
            <div><dt className="text-ink-soft">{t("b.travellers")}</dt><dd className="font-semibold">{adultCount} {t("f.adults")}, {childCount} {t("f.children")}</dd></div>
            <div className="border-t border-line pt-3"><dt className="text-ink-soft">{t("b.estimate")}</dt><dd className="text-2xl font-extrabold text-plum">{formatInr(selected.startingPriceInr * adultCount)}</dd></div>
            <p className="text-xs text-ink-soft">{t("b.estNote")}</p>
          </dl>
        ) : (
          <p className="mt-4 text-sm text-ink-soft">{t("b.pick")}</p>
        )}
      </aside>
    </div>
  );
}
