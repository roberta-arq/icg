import React from "react";
import { AlertTriangle, XCircle, Car, Globe, CheckCircle, MessageCircle, FileText, Shield, Info } from "lucide-react";
import sectiuneDoc1 from "../../imports/1_sectiune.jpeg";
import sectiuneDoc2 from "../../imports/1_sectiune_2.jpeg";
import vehiculeUKUSA from "../../imports/vehicule_importate_din_uk_-_sua__n_cehia.jpeg";
import vehiculUSA from "../../imports/vehicul_importat_din_sua.jpeg";

// ─── Shared primitives ────────────────────────────────────────────────────────

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] border border-black/5 ${className}`}>
      {children}
    </div>
  );
}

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

function SectionHeading({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl md:text-3xl font-bold text-primary leading-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
        {children}
      </h2>
      {subtitle && <p className="mt-2 text-muted-foreground text-base leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{subtitle}</p>}
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Country badges - enlarged and centered left */}
      <g transform="translate(20, 40)">
        {/* USA badge */}
        <rect x="0" y="0" width="60" height="28" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="3" y="3" width="54" height="22" rx="11" fill="#EFF6FF" />
        <text x="30" y="18" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">USA</text>

        {/* Dubai badge */}
        <rect x="68" y="0" width="70" height="28" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="71" y="3" width="64" height="22" rx="11" fill="#EFF6FF" />
        <text x="103" y="18" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">Dubai</text>

        {/* UK badge */}
        <rect x="0" y="36" width="52" height="28" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="3" y="39" width="46" height="22" rx="11" fill="#EFF6FF" />
        <text x="26" y="54" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">UK</text>

        {/* China badge */}
        <rect x="60" y="36" width="64" height="28" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="63" y="39" width="58" height="22" rx="11" fill="#EFF6FF" />
        <text x="92" y="54" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">China</text>

        {/* Japan badge */}
        <rect x="24" y="72" width="66" height="28" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="27" y="75" width="60" height="22" rx="11" fill="#EFF6FF" />
        <text x="57" y="90" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">Japan</text>

        {/* Canada badge */}
        <rect x="24" y="108" width="75" height="28" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="27" y="111" width="69" height="22" rx="11" fill="#EFF6FF" />
        <text x="61.5" y="126" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">Canada</text>
      </g>

      {/* Document verification - enlarged top right */}
      <g transform="translate(195, 30)">
        {/* Card shadow */}
        <rect x="4" y="4" width="120" height="95" rx="12" fill="#1B2B4B" opacity="0.05" />
        {/* Card */}
        <rect x="0" y="0" width="120" height="95" rx="12" fill="white" stroke="#E2E8F0" strokeWidth="2.5" />
        <rect x="6" y="6" width="108" height="83" rx="10" fill="#FEF3C7" />

        {/* Document with checkmark */}
        <rect x="25" y="20" width="60" height="50" rx="5" fill="white" stroke="#F59E0B" strokeWidth="2" />
        <rect x="32" y="30" width="30" height="3" rx="1.5" fill="#FCD34D" />
        <rect x="32" y="38" width="42" height="3" rx="1.5" fill="#FCD34D" />
        <rect x="32" y="46" width="36" height="3" rx="1.5" fill="#FCD34D" />
        <rect x="32" y="54" width="38" height="3" rx="1.5" fill="#FCD34D" />

        {/* Checkmark badge */}
        <circle cx="85" cy="62" r="14" fill="#10B981" />
        <path d="M79 62 L83 66 L91 58" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Czech registration - enlarged bottom center */}
      <g transform="translate(95, 135)">
        {/* Card shadow */}
        <rect x="4" y="4" width="150" height="100" rx="12" fill="#1B2B4B" opacity="0.05" />
        {/* Card */}
        <rect x="0" y="0" width="150" height="100" rx="12" fill="white" stroke="#E2E8F0" strokeWidth="2.5" />
        <rect x="6" y="6" width="138" height="88" rx="10" fill="#DBEAFE" />

        {/* License plate */}
        <rect x="20" y="28" width="110" height="42" rx="6" fill="white" stroke="#2563EB" strokeWidth="3" />
        {/* Blue EU section */}
        <rect x="23" y="31" width="22" height="36" rx="3" fill="#2563EB" />
        <text x="34" y="53" textAnchor="middle" fontSize="14" fill="white" fontWeight="800">CZ</text>
        {/* Plate number */}
        <text x="85" y="53" textAnchor="middle" fontSize="16" fill="#1B2B4B" fontWeight="800">1A2 3456</text>

        {/* Success badge */}
        <circle cx="75" cy="82" r="8" fill="#10B981" />
        <path d="M71 82 L73.5 84.5 L79 79" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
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
              Immatriculation de véhicules{" "}
              <span className="relative inline-block">
                <span className="relative z-10">hors UE</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
              {" "}en Tchéquie
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Pour les véhicules provenant de SUA, Dubai, UK, Canada, Japon, Chine ou d'autres pays hors UE, le dossier est analysé individuellement sur la base des documents originaux, de l'homologation, du VIN et de la conformité du véhicule.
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

// ─── Constants ────────────────────────────────────────────────────────────────

const NON_EU_COUNTRIES = ["SUA", "Dubai", "Canada", "Japon", "UK", "Corée", "Chine", "Suisse", "Autres pays hors UE"];

const STICKER_LOCATIONS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="4" y1="8" x2="20" y2="8" />
        <line x1="4" y1="14" x2="20" y2="14" />
      </svg>
    ),
    label: "Sur le montant de la voiture",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
        <rect x="9" y="11" width="14" height="10" rx="2" />
        <line x1="9" y1="16" x2="23" y2="16" />
      </svg>
    ),
    label: "Dans la zone de la portière conducteur",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    label: "Sur le cadre intérieur de la carrosserie",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="12" y2="17" />
      </svg>
    ),
    label: "Dans la zone indiquant les poids et données techniques du véhicule",
  },
];

const DOC_CATEGORIES = [
  {
    id: "principales",
    label: "Documents principaux",
    color: { icon: "bg-blue-50 text-blue-500", tag: "bg-blue-50 text-blue-600", dot: "bg-blue-400" },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="13" y2="17" />
      </svg>
    ),
    items: [
      "Les documents originaux complets du véhicule",
      "Le certificat d'immatriculation original",
      "Le carnet du véhicule ou le document principal original",
      "La preuve de provenance",
    ],
  },
  {
    id: "douaniers",
    label: "Documents douaniers, le cas échéant",
    color: { icon: "bg-amber-50 text-amber-500", tag: "bg-amber-50 text-amber-600", dot: "bg-amber-400" },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4" />
        <circle cx="8.5" cy="17.5" r="2.5" /><circle cx="18.5" cy="17.5" r="2.5" />
      </svg>
    ),
    items: [
      "Les documents douaniers",
      "La preuve du paiement des droits de douane",
      "La preuve du paiement de la TVA",
    ],
  },
  {
    id: "visuels",
    label: "Preuves visuelles",
    color: { icon: "bg-violet-50 text-violet-500", tag: "bg-violet-50 text-violet-600", dot: "bg-violet-400" },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
    items: [
      "Photo du VIN",
      "Photo de l'autocollant de conformité sur le véhicule",
      "Photos claires du véhicule",
    ],
  },
];

// ─── Sections ─────────────────────────────────────────────────────────────────

function NonUEPricing() {
  const priceIncreaseReasons = [
    "le véhicule nécessite une homologation spéciale",
    "il s'agit de supercars ou de voitures très onéreuses",
    "les documents doivent être analysés de manière approfondie",
    "il existe des exigences techniques spéciales",
    "la procédure est plus complexe que la norme",
  ];

  const notIncluded = [
    "les droits de douane",
    "la TVA, le cas échéant",
    "l'assurance RCA",
    "le Full Casco, si demandé",
    "le transport du véhicule",
  ];

  return (
    <section className="mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Main pricing card */}
        <Card className="lg:col-span-1 p-7 md:p-8 border-2 border-accent">
          <div className="flex flex-col h-full">
            <h3 className="text-lg font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Véhicules hors UE
            </h3>

            <div className="mb-4">
              <p className="text-4xl font-black text-accent mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                3.000 – 3.500 €
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-accent" style={{ fontFamily: "Archivo, sans-serif" }}>
                à partir de
              </p>
            </div>

            <div className="mt-auto pt-4 border-t border-black/5">
              <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Le prix peut être plus élevé dans le cas des supercars, des véhicules premium ou des voitures nécessitant des homologations spéciales.
              </p>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price increase card */}
          <Card className="p-6 border border-amber-200 bg-amber-50/30">
            <h4 className="text-sm font-bold text-primary mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Le prix peut augmenter si:
            </h4>
            <ul className="space-y-3">
              {priceIncreaseReasons.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-amber-600" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Not included card */}
          <Card className="p-6">
            <h4 className="text-sm font-bold text-primary mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <Info className="w-4 h-4 text-accent" />
              Non inclus dans ce prix:
            </h4>
            <ul className="space-y-3">
              {notIncluded.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      {/* Bottom note */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl px-6 py-5">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <p className="text-sm text-blue-900 leading-relaxed font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
            Le prix exact ne peut être confirmé qu'après vérification des documents, du numéro VIN, du pays d'origine et du type d'homologation requis.
          </p>
        </div>
      </div>
    </section>
  );
}

function NonEuInfo() {
  return (
    <section className="mb-8">
      <SectionLabel>Informations importantes</SectionLabel>
      <SectionHeading>
        Informations importantes pour les véhicules hors UE
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro */}
        <p className="text-base text-foreground leading-relaxed mb-8 max-w-2xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Pour les voitures provenant initialement de l'extérieur de l'Union européenne, la procédure est{" "}
          <span className="font-semibold text-primary">différente de celle d'une voiture fabriquée et homologuée en Europe</span>.
        </p>

        {/* Country chips */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
            Pays d'origine hors UE
          </p>
          <div className="flex flex-wrap gap-2.5">
            {NON_EU_COUNTRIES.map((country) => {
              const isOther = country.startsWith("Autres");
              return (
                <span
                  key={country}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                    isOther
                      ? "bg-slate-100 text-slate-500 border-slate-200 italic"
                     : "bg-white text-primary border-slate-200 shadow-sm hover:border-accent/40 hover:bg-blue-50/50"
                  }`}
                  style={{ fontFamily: "Archivo, sans-serif" }}
                >
                  {!isOther && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />
                  )}
                  {country}
                </span>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border mb-8" />

        {/* Warning box */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 md:p-6">
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-sm md:text-base text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Le fait qu'une voiture ait déjà été{" "}
                <strong className="font-bold text-amber-800">immatriculée dans un État européen</strong>{" "}
                ne signifie pas automatiquement qu'elle dispose d'une{" "}
                <strong className="font-bold text-amber-800">homologation européenne complète</strong>.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function WhatMustBeChecked() {
  const checklistItems = [
    { number: "01", label: "Homologation européenne" },
    { number: "02", label: "Numéro d'homologation européenne" },
    { number: "03", label: "La mention correspondante dans les documents" },
    { number: "04", label: "Le numéro ou code d'homologation à la rubrique appropriée" },
    { number: "05", label: "Autocollant ou étiquette de conformité sur le véhicule, si existant" },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Vérification</SectionLabel>
      <SectionHeading>Que doit-on vérifier ?</SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Checklist */}
        <ul className="space-y-0 mb-10">
          {checklistItems.map((item, i) => (
            <li
              key={i}
              className={`flex items-center gap-5 py-4 ${i < checklistItems.length - 1 ? "border-b border-black/5": ""}`}
            >
              {/* Number */}
              <span
                className="text-xs font-bold text-muted-foreground/50 w-6 shrink-0 tabular-nums"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                {item.number}
              </span>

              {/* Check circle */}
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5 text-emerald-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>

              {/* Label */}
              <span
                className="text-sm md:text-base font-medium text-foreground leading-snug"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Divider + subsection */}
        <div className="pt-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground shrink-0" style={{ fontFamily: "Archivo, sans-serif" }}>
              Où se trouve généralement l'autocollant de conformité ?
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STICKER_LOCATIONS.map((loc, i) => (
              <div
                key={i}
                className="flex flex-col gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-4 hover:bg-white hover:border-accent/30 hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow-sm">
                  {loc.icon}
                </div>
                <p className="text-xs font-medium text-slate-600 leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
                  {loc.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  );
}

function KField() {
  return (
    <section className="mb-8">
      <SectionLabel>Documentation</SectionLabel>
      <SectionHeading>La lettre « K » dans les documents</SectionHeading>

      <Card className="overflow-hidden">
        {/* Hero band */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 bg-primary px-7 md:px-10 py-8 md:py-10">
          {/* Big K glyph */}
          <div className="relative shrink-0 flex items-center justify-center">
            {/* Document outline behind K */}
            <svg viewBox="0 0 80 96" fill="none" className="w-20 h-24 absolute opacity-20" stroke="white" strokeWidth="2">
              <rect x="4" y="4" width="72" height="88" rx="8" />
              <line x1="16" y1="32" x2="64" y2="32" />
              <line x1="16" y1="46" x2="64" y2="46" />
              <line x1="16" y1="60" x2="48" y2="60" />
            </svg>
            <span
              className="relative z-10 text-7xl font-black text-white leading-none"
              style={{ fontFamily: "Archivo, sans-serif", textShadow: "0 2px 24px rgba(37,99,235,0.4)" }}
            >
              K
            </span>
          </div>

          {/* Explanation */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              Le champ K — rubrique d'homologation
            </p>
            <p className="text-white text-base md:text-lg leading-relaxed max-w-xl" style={{ fontFamily: "Inter, sans-serif" }}>
              La lettre <strong className="font-bold text-blue-200">« K »</strong> dans les documents est très importante. Si à cette rubrique apparaît un{" "}
              <strong className="font-bold text-blue-200">numéro d'homologation européenne</strong>, le véhicule peut être traité différemment.
            </p>
          </div>
        </div>

        {/* Two condition cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-black/5">
          {/* Card 1 — number appears */}
          <div className="p-7 md:p-8 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-bold text-primary text-base leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Si le numéro d'homologation est présent
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Le véhicule peut être analysé comme ayant une{" "}
              <span className="font-semibold text-foreground">homologation européenne</span>, en fonction des documents présentés et des vérifications nécessaires.
            </p>
            <div className="mt-auto pt-4 border-t border-black/5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Dossier analysable
              </span>
            </div>
          </div>

          {/* Card 2 — number missing */}
          <div className="p-7 md:p-8 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-red-500" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </div>
              <h3 className="font-bold text-primary text-base leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Si le numéro est absent
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Si le numéro n'apparaît pas dans les documents et n'est pas non plus sur{" "}
              <span className="font-semibold text-foreground">l'autocollant du véhicule</span>, le véhicule{" "}
              <span className="font-semibold text-foreground">ne dispose pas d'une homologation européenne complète</span>.
            </p>
            <div className="mt-auto pt-4 border-t border-black/5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 px-3 py-1.5 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                Sans homologation complète
              </span>
            </div>
          </div>
        </div>

        {/* Warning note — full width at bottom */}
        <div className="mx-5 mb-5 md:mx-8 md:mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Dans ce cas, même si le véhicule a été précédemment immatriculé en{" "}
              <strong className="font-semibold text-amber-800">Roumanie, Bulgarie, Pologne, Allemagne</strong>{" "}
              ou dans un autre État européen, la procédure peut être traitée comme pour un véhicule importé directement de{" "}
              <strong className="font-semibold text-amber-800">SUA, Dubai ou d'un autre pays hors UE</strong>.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function EuropeanHomologationCheck() {
  const hasHomologation = [
    "la procédure est généralement plus simple",
    "le véhicule est reconnu conforme aux normes UE",
    "dans de nombreux cas, aucune homologation individuelle supplémentaire n'est nécessaire",
  ];

  const noCodeReasons = [
    "le véhicule peut provenir de SUA",
    "le véhicule peut provenir de Dubai ou d'un autre pays hors UE",
    'le véhicule peut être un « back import »',
  ];

  const verificationItems = [
    "les documents",
    "le numéro VIN",
    "les étiquettes du constructeur",
    "l'historique du véhicule",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Homologation</SectionLabel>
      <SectionHeading>Comment vérifier l'homologation européenne</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Pour comprendre si un véhicule peut être immatriculé plus simplement ou s'il nécessite une procédure spéciale, nous vérifions si le véhicule dispose d'une homologation européenne.
        </p>

        <div className="space-y-8">
          {/* Block 1: Where does it appear */}
          <div>
            <h3 className="text-base font-bold text-primary mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <FileText className="w-5 h-5 text-accent" />
              Où apparaît l'homologation européenne ?
            </h3>
            <p className="text-sm text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Cette information apparaît généralement dans les documents du véhicule au champ « K » ou sous la forme d'un code de type{" "}
              <code className="inline-flex items-center bg-slate-100 border border-slate-300 text-accent px-2.5 py-1 rounded text-xs font-mono font-semibold">
                e*XXXX/XX*XXXX
              </code>
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Ce code représente l'homologation européenne du véhicule.
              </p>
            </div>
          </div>

          {/* Block 2: If has homologation */}
          <div>
            <h3 className="text-base font-bold text-primary mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              Si le véhicule dispose d'une homologation européenne
            </h3>
            <ul className="space-y-3">
              {hasHomologation.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Block 3: If code doesn't exist */}
          <div>
            <h3 className="text-base font-bold text-primary mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Si ce code n'existe pas
            </h3>
            <ul className="space-y-3">
              {noCodeReasons.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-amber-600" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Back import explanation */}
      <Card className="p-7 md:p-10 mt-6">
        <h3 className="text-base font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
          Qu'est-ce qu'un « back import » ?
        </h3>
        <p className="text-sm text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Un « back import » est un véhicule qui se trouvait initialement en Europe, puis a été exporté vers un pays hors UE, par exemple Dubai, et ramené ensuite en Europe.
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-6">
          <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Dans ces situations, l'homologation européenne apparaît parfois dans les actes, et parfois seulement sur les étiquettes techniques du véhicule.
          </p>
        </div>

        <h4 className="text-sm font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
          C'est pourquoi nous vérifions:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          {verificationItems.map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-2">
              <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>
              <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Important note */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h4 className="text-sm font-bold text-amber-900 mb-3 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
            <Info className="w-4 h-4" />
            Important à comprendre
          </h4>
          <p className="text-sm text-amber-900 leading-relaxed mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
            Il existe des véhicules qui ont des documents européens mais qui sont d'origine américaine. Dans ces cas, le véhicule peut déjà avoir une approbation individuelle effectuée dans un autre pays, mais la procédure peut rester similaire à celle pour les véhicules provenant de SUA.
          </p>
          <p className="text-sm text-amber-900 leading-relaxed font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
            Cela ne signifie pas automatiquement que le véhicule ne peut pas être immatriculé. Cela signifie simplement qu'il doit être vérifié correctement et analysé individuellement.
          </p>
        </div>
      </Card>
    </section>
  );
}

function WhyItMatters() {
  const checklistItems = [
    "Les documents originaux complets",
    "L'homologation du véhicule",
    "Le contrôle technique",
    "L'identification du VIN",
    "La conformité du véhicule",
    "L'historique administratif",
    "Les documents émis par l'État précédent",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Importance</SectionLabel>
      <SectionHeading>Pourquoi cela est-il important ?</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-start">

          {/* Left — text + checklist */}
          <div>
            {/* Paragraph */}
            <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              Les autorités de Tchéquie n'émettent pas de documents simplement parce que le véhicule a{" "}
              <span className="font-semibold text-primary">circulé quelque part en Europe</span>. La procédure se fait sur la base des{" "}
              <span className="font-semibold text-primary">documents, de l'homologation et du contrôle technique</span>.
            </p>

            {/* Checklist */}
            <ul className="space-y-0">
              {checklistItems.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-4 py-3.5 ${i < checklistItems.length - 1 ? "border-b border-black/[0.06]": ""}`}
                >
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-primary" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — illustration */}
          <div className="hidden lg:flex flex-col items-center gap-4 shrink-0">
            {/* Government building / stamp illustration */}
            <div className="relative w-36 h-36">
              {/* Outer stamp ring */}
              <svg viewBox="0 0 144 144" fill="none" className="absolute inset-0 w-full h-full">
                <circle cx="72" cy="72" r="68" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="6 4" />
                <circle cx="72" cy="72" r="58" stroke="#E2E8F0" strokeWidth="1" />
              </svg>

              {/* Center building icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 64 64" fill="none" className="w-20 h-20">
                  {/* Building base */}
                  <rect x="8" y="28" width="48" height="28" rx="2" fill="#EEF2FF" stroke="#CBD5E1" strokeWidth="1.5" />
                  {/* Roof / pediment */}
                  <path d="M4 30 L32 12 L60 30" stroke="#1B2B4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#DBEAFE" />
                  {/* Columns */}
                  {[16, 24, 32, 40, 48].map((x) => (
                    <rect key={x} x={x - 2} y="30" width="4" height="26" rx="1" fill="#CBD5E1" />
                  ))}
                  {/* Door */}
                  <rect x="27" y="42" width="10" height="14" rx="2" fill="#1B2B4B" opacity="0.6" />
                  {/* Flag pole */}
                  <line x1="32" y1="4" x2="32" y2="14" stroke="#1B2B4B" strokeWidth="1.5" />
                  <path d="M32 4 L40 7 L32 10Z" fill="#2563EB" />
                  {/* Steps */}
                  <rect x="4" y="54" width="56" height="4" rx="1" fill="#CBD5E1" />
                  <rect x="1" y="57" width="62" height="3" rx="1" fill="#E2E8F0" />
                  {/* Checkmark seal */}
                  <circle cx="50" cy="20" r="10" fill="#1B2B4B" />
                  <path d="M45.5 20 L48.5 23 L54.5 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Label under illustration */}
            <div className="text-center">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest" style={{ fontFamily: "Archivo, sans-serif" }}>
                Autorité tchèque
              </p>
              <p className="text-xs text-muted-foreground/60 mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>
                Vérification officielle
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function RequiredDocuments() {
  return (
    <section className="mb-8">
      <SectionLabel>Documentation</SectionLabel>
      <SectionHeading>
        Documents obligatoires pour les véhicules hors UE
      </SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="space-y-0 divide-y divide-black/[0.06]">
          {DOC_CATEGORIES.map((cat, ci) => (
            <div key={cat.id} className={`${ci === 0 ? "pb-8": ci === DOC_CATEGORIES.length - 1 ? "pt-8": "py-8"}`}>
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${cat.color.icon}`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-primary text-sm md:text-base" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {cat.label}
                </h3>
                <span className={`ml-auto text-xs font-semibold px-2.5 py-1 rounded-full ${cat.color.tag}`} style={{ fontFamily: "Archivo, sans-serif" }}>
                  {cat.items.length} {cat.items.length === 1 ? "document": "documents"}
                </span>
              </div>

              {/* Items */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0 pl-2">
                {cat.items.map((item, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-3 py-3 ${
                      i < cat.items.length - (cat.items.length % 2 === 0 ? 2: 1)
                        ? "border-b border-black/[0.05]"
                       : ""
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${cat.color.dot}`} />
                    <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Warning */}
        <div className="mt-2 rounded-2xl border border-red-200 bg-red-50 p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
              <XCircle className="w-4 h-4 text-red-500" />
            </div>
            <p className="text-sm text-red-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Si le véhicule ne dispose pas de{" "}
              <strong className="font-bold text-red-800">documents originaux complets</strong>,{" "}
              le dossier ne peut pas être pris en charge.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function RegistrationVsHomologation() {
  return (
    <section className="mb-8">
      <SectionLabel>Comparaison</SectionLabel>
      <SectionHeading>
        Immatriculation locale vs. homologation européenne complète
      </SectionHeading>

      {/* Cards + divider wrapper */}
      <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-0 items-stretch">

        {/* Left card — local registration */}
        <Card className="p-7 md:p-8 flex flex-col md:rounded-r-none md:border-r-0">
          {/* Header */}
          <div className="flex items-start gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-500" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-slate-400 mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>Type A</span>
              <h3 className="font-bold text-primary text-lg leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Véhicule immatriculé localement dans un État UE
              </h3>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif" }}>
            Un véhicule peut être accepté dans un pays sur la base d'une{" "}
            <span className="font-semibold text-foreground">approbation locale</span>. Cela ne signifie pas que cette même approbation est automatiquement valable dans{" "}
            <span className="font-semibold text-foreground">tous les autres États UE</span>.
          </p>

          {/* Bottom tag */}
          <div className="mt-6 pt-5 border-t border-black/5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              Approbation nationale limitée
            </span>
          </div>
        </Card>

        {/* Center divider — desktop */}
        <div className="hidden md:flex flex-col items-center justify-center bg-white border-y border-black/5 px-0 z-10">
          <div className="flex flex-col items-center gap-3 py-8 px-1">
            <div className="w-px flex-1 bg-slate-200" />
            <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-200 shadow-sm flex items-center justify-center shrink-0">
              <span className="text-base font-black text-slate-400 leading-none select-none" style={{ fontFamily: "Archivo, sans-serif" }}>≠</span>
            </div>
            <div className="w-px flex-1 bg-slate-200" />
          </div>
        </div>

        {/* Center divider — mobile */}
        <div className="flex md:hidden items-center gap-3 py-2">
          <div className="flex-1 h-px bg-slate-200" />
          <div className="w-9 h-9 rounded-full bg-white border-2 border-slate-200 shadow-sm flex items-center justify-center shrink-0">
            <span className="text-sm font-black text-slate-400 leading-none" style={{ fontFamily: "Archivo, sans-serif" }}>≠</span>
          </div>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {/* Right card — full homologation */}
        <Card className="p-7 md:p-8 flex flex-col border-2 border-accent/25 md:rounded-l-none md:border-l-0">
          {/* Header */}
          <div className="flex items-start gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-accent" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
            </div>
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent/70 mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>Type B</span>
              <h3 className="font-bold text-primary text-lg leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Véhicule avec homologation européenne complète
              </h3>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif" }}>
            Pour être traité comme un véhicule avec homologation européenne, le véhicule doit avoir un{" "}
            <span className="font-semibold text-foreground">numéro d'homologation européenne</span>,{" "}
            <span className="font-semibold text-foreground">la mention correspondante dans les documents</span> et, si existant, un autocollant ou une étiquette de conformité sur le véhicule.
          </p>

          {/* Bottom tag */}
          <div className="mt-6 pt-5 border-t border-black/5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent bg-blue-50 px-3 py-1.5 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Valable dans tous les États UE
            </span>
          </div>
        </Card>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: "Puis-je effectuer la procédure si je ne suis pas non-résident en Tchéquie ?",
      answer: "Oui. L'immatriculation peut fonctionner légalement même pour des personnes qui ne sont pas résidentes en Tchéquie, si la procédure est réalisée correctement, sur la base de documents réels et via une structure administrative conforme.",
    },
    {
      question: "Le véhicule est-il mis au nom de la société ?",
      answer: "Non. Le client reste propriétaire du véhicule. ICG peut avoir uniquement un rôle administratif, en fonction de la structure applicable au dossier.",
    },
    {
      question: "La présence du véhicule en Tchéquie est-elle obligatoire ?",
      answer: "Oui. Pour la procédure, la présence du véhicule en Tchéquie est obligatoire, avec les documents originaux du véhicule.",
    },
    {
      question: "La procédure peut-elle être réalisée avec des copies des documents ?",
      answer: "Non. Pour la procédure, les documents originaux complets sont nécessaires. Nous ne travaillons pas avec des photos, des copies ou des documents partiels à la place des documents originaux.",
    },
    {
      question: "Les droits de douane sont-ils inclus dans le prix ?",
      answer: "Non. Pour les véhicules hors UE, les droits de douane ne sont pas inclus dans les prix indicatifs et sont considérés comme déjà réglés, le cas échéant.",
    },
    {
      question: "Tous les véhicules peuvent-ils être pris en charge ?",
      answer: "Non. Chaque dossier est analysé individuellement. Nous ne prenons pas en charge les cas incertains, incomplets, peu clairs ou sans documents originaux complets.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Questions fréquentes</SectionLabel>
      <SectionHeading>
        Ce que les clients demandent le plus souvent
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

function WhatsAppCTA() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] border border-black/5 overflow-hidden">
        <div className="px-8 py-12 md:px-16 md:py-14">
          {/* Centered text block */}
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-primary leading-[1.15] mb-5" style={{ fontFamily: "Archivo, sans-serif" }}>
              Vous avez un dossier à vérifier ?
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed mb-7 max-w-xl mx-auto" style={{ fontFamily: "Inter, sans-serif" }}>
              Envoyez-nous les documents principaux du véhicule et nous analysons si la procédure peut être engagée légalement et correctement.
            </p>

            <a
              href="https://wa.me/40757237562"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-sm"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <MessageCircle className="w-4 h-4" />
              Vérifier le dossier sur WhatsApp
            </a>
          </div>

          {/* Bottom illustration row */}
          <div className="flex items-center justify-center gap-6 pt-6 border-t border-black/5">
            {/* Document icon */}
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs font-medium text-slate-600" style={{ fontFamily: "Inter, sans-serif" }}>
                Documents
              </span>
            </div>

            {/* Arrow */}
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-400" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>

            {/* Analysis icon */}
            <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-blue-300 flex items-center justify-center">
                <Shield className="w-4 h-4 text-accent" />
              </div>
              <span className="text-xs font-medium text-blue-700" style={{ fontFamily: "Inter, sans-serif" }}>
                Analyse
              </span>
            </div>

            {/* Arrow */}
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-400" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>

            {/* Result icon */}
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-medium text-emerald-700" style={{ fontFamily: "Inter, sans-serif" }}>
                Réponse
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PracticalExamples() {
  const example1Checklist = [
    "le champ K",
    "le numéro VIN",
    "l'historique du véhicule",
    "les étiquettes techniques",
    "le type d'homologation",
  ];

  const example4Costs = [
    "transport",
    "droits de douane à l'importation",
    "TVA",
    "vérifications techniques supplémentaires",
    "homologation / approbation individuelle",
    "traductions et procédures administratives",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Exemples pratiques</SectionLabel>
      <SectionHeading>Quand les documents européens ne signifient pas automatiquement une homologation européenne</SectionHeading>

      <p className="text-base text-foreground leading-relaxed mb-8 max-w-4xl" style={{ fontFamily: "Inter, sans-serif" }}>
        En pratique, il existe des situations où un véhicule dispose de documents européens ou a déjà été immatriculé dans un État UE, mais n'a pas d'homologation européenne complète. C'est pourquoi nous vérifions le champ « K », les codes d'homologation, le numéro VIN, les étiquettes techniques et l'historique du véhicule avant de confirmer la procédure.
      </p>

      {/* Example 1 - Featured full width */}
      <Card className="p-7 md:p-10 mb-6 border-2 border-amber-200">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600" style={{ fontFamily: "Archivo, sans-serif" }}>
            Exemple 1
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Images */}
          <div className="space-y-4">
            <div className="flex items-start gap-3 mb-4">
              <h3 className="text-xl font-bold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>
                Dodge Charger SXT AWD
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full mb-4">
              <span className="text-xs font-semibold text-amber-900" style={{ fontFamily: "Archivo, sans-serif" }}>
                Champ K vide + US-ZERTIFIKAT
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="rounded-xl overflow-hidden border-2 border-slate-200">
                <img
                  src={sectiuneDoc1}
                  alt="Document 1 - Dodge Charger SXT AWD"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="rounded-xl overflow-hidden border-2 border-slate-200">
                <img
                  src={sectiuneDoc2}
                  alt="Document 2 - Dodge Charger SXT AWD"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right: Explanation */}
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce qui apparaît dans les documents
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Dans les actes apparaît la mention « US-ZERTIFIKAT », et le champ « K » est vide.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce que cela signifie
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Cela indique que le véhicule est d'origine SUA et ne dispose pas d'homologation européenne standard.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Conséquence pour la procédure
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Dans ce type de cas, une approbation individuelle peut être nécessaire et la procédure doit être analysée séparément.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce que nous vérifions
              </h4>
              <ul className="space-y-2">
                {example1Checklist.map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* Examples 2 and 3 - Side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Example 2 */}
        <Card className="p-7">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600" style={{ fontFamily: "Archivo, sans-serif" }}>
              Exemple 2
            </span>
          </div>

          <h3 className="text-lg font-bold text-primary mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
            Véhicule importé du UK ou de SUA
          </h3>

          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-full mb-5">
            <span className="text-xs font-semibold text-blue-900" style={{ fontFamily: "Archivo, sans-serif" }}>
              Homologation individuelle dans un autre État
            </span>
          </div>

          <div className="rounded-xl overflow-hidden border-2 border-slate-200 mb-6">
            <img
              src={vehiculeUKUSA}
              alt="Véhicule importé du UK ou de SUA"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="space-y-5">
            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce qui apparaît dans l'exemple
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Le véhicule a été importé du UK, a le volant à droite et a déjà été immatriculé en Roumanie via une homologation individuelle RAR.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce qu'il faut comprendre
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Une homologation individuelle effectuée dans un pays n'est pas toujours équivalente à l'homologation européenne de type.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                En Tchéquie
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Les autorités vérifient l'existence de l'homologation européenne de type, généralement à la rubrique « K » ou via un code de la forme e1*2007/46*... / e11*2001/116*...
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-4">
              <p className="text-sm text-amber-900 leading-relaxed font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
                Si l'homologation européenne n'existe pas, la procédure peut devenir plus complexe, plus longue et nécessiter des vérifications ou approbations supplémentaires.
              </p>
            </div>
          </div>
        </Card>

        {/* Example 3 */}
        <Card className="p-7">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600" style={{ fontFamily: "Archivo, sans-serif" }}>
              Exemple 3
            </span>
          </div>

          <h3 className="text-lg font-bold text-primary mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
            Ford Mustang GT importé de SUA
          </h3>

          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full mb-5">
            <span className="text-xs font-semibold text-amber-900" style={{ fontFamily: "Archivo, sans-serif" }}>
              CIV Roumanie + champ K vide
            </span>
          </div>

          <div className="rounded-xl overflow-hidden border-2 border-slate-200 mb-6">
            <img
              src={vehiculUSA}
              alt="Ford Mustang GT - CIV / document RAR"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="space-y-5">
            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce qui apparaît dans les documents
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Le véhicule dispose d'une carte d'identité RAR, d'un numéro national d'immatriculation et peut circuler légalement en Roumanie.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Le détail important
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                À la rubrique « K » – Numéro d'homologation de type – aucun code européen d'homologation n'apparaît.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce que cela signifie
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Le véhicule ne dispose pas d'homologation européenne de type, mais a été approuvé individuellement en Roumanie via la procédure RAR.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-4">
              <p className="text-sm text-amber-900 leading-relaxed font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
                Le fait qu'un véhicule dispose d'un CIV roumain, de plaques roumaines et circule légalement en Roumanie ne signifie pas automatiquement qu'il dispose d'une homologation européenne complète.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Example 4 - Full width */}
      <Card className="p-7 md:p-10 mb-6 border-2 border-amber-200">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600" style={{ fontFamily: "Archivo, sans-serif" }}>
            Exemple 4
          </span>
        </div>

        <h3 className="text-xl font-bold text-primary mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
          Pourquoi de nombreux véhicules du UK ne méritent pas d'être immatriculés en Tchéquie
        </h3>

        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full mb-6">
          <span className="text-xs font-semibold text-amber-900" style={{ fontFamily: "Archivo, sans-serif" }}>
            Coûts supplémentaires après le Brexit
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Explanation */}
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Le problème
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                De nombreuses personnes achètent des véhicules bon marché au UK en pensant que le processus sera simple ou peu coûteux. En réalité, les coûts finaux peuvent devenir élevés avant que le véhicule puisse être immatriculé légalement en Tchéquie.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Pourquoi la procédure se complique
              </h4>
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                De nombreux véhicules du UK n'ont pas d'homologation européenne de type, n'ont pas de code européen complet à la rubrique « K », sont traités comme une importation hors UE après le Brexit et peuvent nécessiter des procédures supplémentaires.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <h4 className="text-sm font-bold text-amber-900 mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Conclusion
              </h4>
              <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Si un code européen valide existe, la procédure peut être plus simple. S'il n'existe pas, les coûts peuvent augmenter significativement. C'est pourquoi tout véhicule du UK n'est pas avantageux pour une immatriculation en Tchéquie.
              </p>
            </div>
          </div>

          {/* Right: Costs checklist */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Coûts qui peuvent s'ajouter
            </h4>
            <ul className="space-y-3">
              {example4Costs.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-amber-600" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Final note */}
      <Card className="p-7 md:p-10 bg-blue-50 border-2 border-blue-200">
        <div className="flex items-start gap-4 max-w-3xl mx-auto">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
            <CheckCircle className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h3 className="text-base font-bold text-primary mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
              Que montrent ces exemples ?
            </h3>
            <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Un véhicule peut avoir des documents européens, un CIV roumain ou une immatriculation dans un État UE, sans pour autant disposer automatiquement d'une homologation européenne complète. C'est pourquoi chaque dossier doit être vérifié individuellement avant la confirmation de la procédure.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function FrNonUE() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Hero />
        <NonUEPricing />
        <NonEuInfo />
        <RegistrationVsHomologation />
        <WhatMustBeChecked />
        <KField />
        <EuropeanHomologationCheck />
        <PracticalExamples />
        <WhyItMatters />
        <RequiredDocuments />
        <FAQ />
        <WhatsAppCTA />
      </main>
    </div>
  );
}
