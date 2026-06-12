import React from "react";
import { Car, Globe, CheckCircle, Phone, Mail, MapPin } from "lucide-react";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="h-px w-6 bg-accent" />
      <span className="text-xs font-semibold tracking-widest uppercase text-accent" style={{ fontFamily: "Archivo, sans-serif" }}>
        {children}
      </span>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl md:text-3xl font-bold text-primary leading-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
        {children}
      </h2>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] border border-black/5 ${className}`}>
      {children}
    </div>
  );
}

function HeroIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Main phone device */}
      <rect x="100" y="50" width="140" height="160" rx="20" fill="#1B2B4B" />
      <rect x="110" y="60" width="120" height="140" rx="8" fill="white" />

      {/* Phone notch */}
      <rect x="140" y="50" width="60" height="8" rx="4" fill="#1B2B4B" />

      {/* WhatsApp message bubbles on phone screen */}
      <g transform="translate(120, 75)">
        {/* Incoming message 1 */}
        <rect x="0" y="0" width="70" height="20" rx="10" fill="#E8EDF5" />
        <rect x="8" y="6" width="40" height="3" rx="1.5" fill="#1B2B4B" opacity="0.5" />
        <rect x="8" y="12" width="30" height="3" rx="1.5" fill="#1B2B4B" opacity="0.5" />

        {/* Outgoing message 1 */}
        <rect x="30" y="28" width="70" height="20" rx="10" fill="#25D366" />
        <rect x="38" y="34" width="45" height="3" rx="1.5" fill="white" opacity="0.9" />
        <rect x="38" y="40" width="35" height="3" rx="1.5" fill="white" opacity="0.9" />

        {/* Incoming message 2 */}
        <rect x="0" y="56" width="65" height="20" rx="10" fill="#E8EDF5" />
        <rect x="8" y="62" width="35" height="3" rx="1.5" fill="#1B2B4B" opacity="0.5" />
        <rect x="8" y="68" width="40" height="3" rx="1.5" fill="#1B2B4B" opacity="0.5" />
      </g>

      {/* Phone home button */}
      <circle cx="170" cy="205" r="4" fill="#374151" opacity="0.3" />

      {/* Floating WhatsApp icon - top left */}
      <g transform="translate(30, 40)">
        <circle cx="28" cy="28" r="28" fill="#25D366" />
        <path d="M28 12 C19.2 12 12 19.2 12 28 C12 30.8 12.8 33.4 14.2 35.6 L12 44 L20.6 41.8 C22.8 43.2 25.3 44 28 44 C36.8 44 44 36.8 44 28 C44 19.2 36.8 12 28 12Z" fill="#25D366" />
        <path d="M35.2 31.6 C34.9 31.4 33.4 30.7 33.1 30.6 C32.8 30.5 32.6 30.4 32.4 30.7 C32.2 31 31.7 31.7 31.5 31.9 C31.3 32.1 31.1 32.1 30.8 32 C30.5 31.8 29.6 31.5 28.5 30.5 C27.6 29.7 27 28.8 26.8 28.5 C26.6 28.2 26.8 28 27 27.8 C27.2 27.6 27.4 27.3 27.6 27.1 C27.8 26.9 27.9 26.8 28 26.6 C28.1 26.4 28.1 26.2 28 26.1 C27.9 26 27.3 24.5 27 23.9 C26.7 23.3 26.4 23.4 26.2 23.4 L25.6 23.4 C25.4 23.4 25.1 23.5 24.8 23.8 C24.5 24.1 23.8 24.8 23.8 26.3 C23.8 27.8 24.9 29.2 25.1 29.4 C25.3 29.6 27 32.2 29.6 33.5 C32.2 34.8 32.2 34.4 32.8 34.3 C33.4 34.2 34.6 33.5 34.9 32.8 C35.2 32.1 35.2 31.5 35.1 31.4 C35.3 31.8 35.5 31.8 35.2 31.6Z" fill="white" />
      </g>

      {/* Floating envelope - top right */}
      <g transform="translate(250, 50)">
        <rect x="0" y="0" width="70" height="50" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
        <path d="M5 5 L35 25 L65 5" stroke="#2563EB" strokeWidth="2" fill="none" />
        <rect x="10" y="30" width="50" height="3" rx="1.5" fill="#CBD5E1" />
        <rect x="10" y="37" width="35" height="3" rx="1.5" fill="#CBD5E1" />
      </g>

      {/* Floating message card - bottom left */}
      <g transform="translate(20, 150)">
        <rect x="0" y="0" width="85" height="65" rx="10" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="12" fill="#EFF6FF" />
        <path d="M20 14 C17.2 14 15 16.2 15 19 C15 19.8 15.2 20.6 15.6 21.2 L15 23 L16.8 22.4 C17.4 22.8 18.2 23 19 23 L20 23 C22.8 23 25 20.8 25 18 C25 15.2 22.8 13 20 13Z" fill="#2563EB" opacity="0.7" />
        <rect x="8" y="38" width="65" height="3" rx="1.5" fill="#1B2B4B" opacity="0.2" />
        <rect x="8" y="45" width="50" height="3" rx="1.5" fill="#1B2B4B" opacity="0.2" />
        <rect x="8" y="52" width="55" height="3" rx="1.5" fill="#1B2B4B" opacity="0.2" />
      </g>

      {/* Floating phone icon - bottom right */}
      <g transform="translate(250, 160)">
        <circle cx="25" cy="25" r="25" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M20 16 C18.9 16 18 16.9 18 18 L18 32 C18 33.1 18.9 34 20 34 L30 34 C31.1 34 32 33.1 32 32 L32 18 C32 16.9 31.1 16 30 16 L20 16Z M20 18 L30 18 L30 29 L20 29 L20 18Z M25 30.5 C25.6 30.5 26 30.9 26 31.5 C26 32.1 25.6 32.5 25 32.5 C24.4 32.5 24 32.1 24 31.5 C24 30.9 24.4 30.5 25 30.5Z" fill="#2563EB" />
      </g>

      {/* Connector dashes */}
      <line x1="120" y1="130" x2="60" y2="170" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
      <line x1="220" y1="130" x2="265" y2="175" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
      <line x1="170" y1="70" x2="250" y2="75" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="mb-8">
      {/* Outer light-grey wrapper already provided by bg-background — card sits on top */}
      <div className="bg-white rounded-3xl shadow-[0_4px_32px_rgba(0,0,0,0.08)] border border-black/5 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

          {/* Left — content */}
          <div className="px-8 py-12 md:px-12 md:py-16 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 self-start mb-6">
              <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center shrink-0">
                <Car className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>
                ICG – International Capital Group s.r.o.
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-black text-primary leading-[1.12] mb-5" style={{ fontFamily: "Archivo, sans-serif" }}>
              Contactez-nous pour{" "}
              <span className="relative inline-block">
                <span className="relative z-10">la vérification de votre dossier</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Envoyez-nous les principaux documents du véhicule et nous analyserons si la procédure peut être démarrée légalement et correctement.
            </p>
          </div>

          {/* Right — illustration */}
          <div className="relative hidden lg:flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/40 border-l border-black/5 px-10 py-12 min-h-[380px]">
            {/* Subtle grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #1B2B4B 1px, transparent 0)", backgroundSize: "24px 24px" }}
            />
            <div className="relative w-full max-w-sm">
              <HeroIllustration />
            </div>
            {/* Floating trust chips */}
            <div className="absolute top-8 right-8 flex flex-col gap-2">
              {[
                { icon: <CheckCircle className="w-3 h-3 text-emerald-600" />, label: "100% legal" },
                { icon: <Globe className="w-3 h-3 text-accent" />, label: "EU & Non-EU" },
              ].map((chip) => (
                <div key={chip.label} className="flex items-center gap-1.5 bg-white border border-black/5 shadow-sm rounded-full px-3 py-1.5">
                  {chip.icon}
                  <span className="text-xs font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>{chip.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: "Puis-je faire la procédure si je ne suis pas résident en Tchéquie ?",
      answer: "Oui. L'immatriculation peut fonctionner légalement pour des personnes non-résidentes en Tchéquie, à condition que la procédure soit réalisée correctement, sur des documents authentiques et via une structure administrative conforme.",
    },
    {
      question: "La voiture est-elle mise au nom de la société ?",
      answer: "Non. Le client reste propriétaire du véhicule. ICG peut uniquement avoir un rôle administratif, selon la structure applicable au dossier.",
    },
    {
      question: "La présence du véhicule en Tchéquie est-elle obligatoire ?",
      answer: "Oui. La présence du véhicule en Tchéquie est obligatoire pour la procédure, accompagnée des documents originaux du véhicule.",
    },
    {
      question: "La procédure peut-elle être réalisée avec des copies des documents ?",
      answer: "Non. Les documents originaux complets sont nécessaires pour la procédure. Nous ne travaillons pas avec des photos, des copies ou des documents partiels à la place des originaux.",
    },
    {
      question: "Les droits de douane sont-ils inclus dans le prix ?",
      answer: "Non. Pour les véhicules hors UE, les droits de douane ne sont pas inclus dans les prix indicatifs et sont considérés comme déjà réglés, le cas échéant.",
    },
    {
      question: "Tous les véhicules peuvent-ils être pris en charge ?",
      answer: "Non. Chaque dossier est analysé individuellement. Nous n'acceptons pas les cas incertains, incomplets, peu clairs ou sans documents originaux complets.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Questions fréquentes</SectionLabel>
      <SectionHeading>
        Ce que nos clients demandent le plus souvent
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro text */}
        <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Nous avons rassemblé quelques questions importantes sur la procédure, les documents, la présence du véhicule en Tchéquie et le cadre légal.
        </p>

        {/* Accordion */}
        <div className="space-y-0 divide-y divide-black/5">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={i} className="py-5">
                {/* Question button */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null: i)}
                  className="w-full flex items-start justify-between gap-4 text-left group"
                >
                  <h3 className="text-base font-semibold text-primary leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {faq.question}
                  </h3>

                  {/* Plus/Minus icon */}
                  <div className="shrink-0 w-6 h-6 rounded-full bg-slate-100 group-hover:bg-accent/10 flex items-center justify-center transition-colors">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className={`w-4 h-4 text-accent transition-transform ${isOpen ? "rotate-45": ""}`}
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </button>

                {/* Answer - expandable */}
                {isOpen && (
                  <div className="mt-4 pr-10">
                    <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}

function ContactInfo() {
  const contactCards = [
    {
      icon: <Phone className="w-5 h-5 text-accent" />,
      title: "Téléphone / WhatsApp",
      mainText: "0757 237 562",
      linkText: "Écrivez-nous sur WhatsApp",
      linkHref: "https://wa.me/40757237562",
    },
    {
      icon: <Mail className="w-5 h-5 text-accent" />,
      title: "Email",
      mainText: "contact@icg-capital-group.com",
      linkText: "Envoyer un email",
      linkHref: "mailto:contact@icg-capital-group.com",
    },
    {
      icon: <MapPin className="w-5 h-5 text-accent" />,
      title: "Adresse",
      mainText: "Praha, Tchéquie",
      linkText: "Voir la localisation",
      linkHref: "#",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Contact</SectionLabel>
      <SectionHeading>Coordonnées</SectionHeading>

      <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
        Pour la vérification de votre dossier ou pour des informations supplémentaires, vous pouvez nous contacter directement par téléphone, email ou WhatsApp.
      </p>

      {/* Contact cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {contactCards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] border border-black/5 p-6 flex flex-col"
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
              {card.icon}
            </div>

            {/* Title */}
            <h3 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              {card.title}
            </h3>

            {/* Main text */}
            <p className="text-base text-foreground font-medium mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
              {card.mainText}
            </p>

            {/* Link */}
            <a
              href={card.linkHref}
              className="text-sm text-accent hover:text-accent/80 font-medium transition-colors mt-auto"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {card.linkText} →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function FrContact() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Hero />
        <ContactInfo />
        <FAQ />
      </main>
    </div>
  );
}
