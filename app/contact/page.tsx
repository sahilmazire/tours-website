import type { Metadata } from "next";
import { T } from "@/components/ui/T";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Shivsagar Tours & Travels in Pune for tour enquiries." };

export default function ContactPage() {
  return (
    <>
      <PageHeader title={<T k="p.contact" />} intro={<T k="p.contactIntro" />} crumbs={[{ label: <T k="p.home" />, href: "/" }, { label: <T k="nav.contact" /> }]} />
      <div className="container-site grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr] lg:py-16">
        <ContactForm />
        <aside aria-label="Contact details" className="space-y-6">
          <ul className="space-y-4">
            <li className="flex gap-3"><Phone size={20} aria-hidden className="mt-0.5 text-gold-dark" />{site.phone}</li>
            <li className="flex gap-3"><Mail size={20} aria-hidden className="mt-0.5 text-gold-dark" />{site.email}</li>
            <li className="flex gap-3"><MapPin size={20} aria-hidden className="mt-0.5 text-gold-dark" />{site.address}</li>
          </ul>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">Chat on WhatsApp</a>
          <iframe title="Map of Pune" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full border border-line"
            src="https://maps.google.com/maps?q=Pune%2C%20Maharashtra&output=embed" />
          <p className="text-xs text-ink-soft">Map shows Pune as a placeholder until the office address is confirmed.</p>
        </aside>
      </div>
    </>
  );
}
