import React from "react";
import { Car, Globe, CheckCircle, FileText, Shield, CreditCard, Truck, AlertTriangle, Info, Clock, MessageCircle } from "lucide-react";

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

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl md:text-3xl font-bold text-primary leading-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
        {children}
      </h2>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* EU Country badges - left side */}
      <g transform="translate(15, 30)">
        {/* Germania badge */}
        <rect x="0" y="0" width="80" height="26" rx="13" fill="white" stroke="#2563EB" strokeWidth="2" />
        <rect x="3" y="3" width="74" height="20" rx="10" fill="#EFF6FF" />
        <text x="40" y="17" textAnchor="middle" fontSize="9" fill="#1B2B4B" fontWeight="700">🇩🇪 Germania</text>

        {/* Francia badge */}
        <rect x="0" y="34" width="72" height="26" rx="13" fill="white" stroke="#2563EB" strokeWidth="2" />
        <rect x="3" y="37" width="66" height="20" rx="10" fill="#EFF6FF" />
        <text x="36" y="51" textAnchor="middle" fontSize="9" fill="#1B2B4B" fontWeight="700">🇫🇷 Franța</text>

        {/* Italia badge */}
        <rect x="0" y="68" width="64" height="26" rx="13" fill="white" stroke="#2563EB" strokeWidth="2" />
        <rect x="3" y="71" width="58" height="20" rx="10" fill="#EFF6FF" />
        <text x="32" y="85" textAnchor="middle" fontSize="9" fill="#1B2B4B" fontWeight="700">🇮🇹 Italia</text>

        {/* Olanda badge */}
        <rect x="0" y="102" width="70" height="26" rx="13" fill="white" stroke="#2563EB" strokeWidth="2" />
        <rect x="3" y="105" width="64" height="20" rx="10" fill="#EFF6FF" />
        <text x="35" y="119" textAnchor="middle" fontSize="9" fill="#1B2B4B" fontWeight="700">🇳🇱 Olanda</text>
      </g>

      {/* VIN Verification document - top right */}
      <g transform="translate(200, 25)">
        {/* Card shadow */}
        <rect x="4" y="4" width="115" height="90" rx="12" fill="#1B2B4B" opacity="0.05" />
        {/* Card */}
        <rect x="0" y="0" width="115" height="90" rx="12" fill="white" stroke="#E2E8F0" strokeWidth="2.5" />
        <rect x="5" y="5" width="105" height="80" rx="10" fill="#DBEAFE" />

        {/* VIN Label */}
        <text x="57.5" y="22" textAnchor="middle" fontSize="9" fill="#1B2B4B" fontWeight="700">VIN VÉRIFIÉ</text>

        {/* VIN Code */}
        <rect x="15" y="30" width="85" height="22" rx="4" fill="white" stroke="#2563EB" strokeWidth="2" />
        <text x="57.5" y="45" textAnchor="middle" fontSize="8" fill="#1B2B4B" fontWeight="600" fontFamily="monospace">WBA1234567890ABCD</text>

        {/* Checkmark */}
        <circle cx="57.5" cy="70" r="10" fill="#10B981" />
        <path d="M53 70 L56 73 L62 67" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Czech registration plate - bottom center */}
      <g transform="translate(90, 140)">
        {/* Card shadow */}
        <rect x="4" y="4" width="160" height="100" rx="12" fill="#1B2B4B" opacity="0.05" />
        {/* Card */}
        <rect x="0" y="0" width="160" height="100" rx="12" fill="white" stroke="#E2E8F0" strokeWidth="2.5" />
        <rect x="6" y="6" width="148" height="88" rx="10" fill="#F0F9FF" />

        {/* Plaques CZ label */}
        <text x="80" y="22" textAnchor="middle" fontSize="9" fill="#64748B" fontWeight="700">PLAQUES CZ</text>

        {/* License plate */}
        <rect x="25" y="32" width="110" height="40" rx="6" fill="white" stroke="#2563EB" strokeWidth="3" />
        {/* Blue EU section */}
        <rect x="28" y="35" width="20" height="34" rx="3" fill="#2563EB" />
        <text x="38" y="55" textAnchor="middle" fontSize="13" fill="white" fontWeight="800">CZ</text>
        {/* Plate number */}
        <text x="85" y="55" textAnchor="middle" fontSize="15" fill="#1B2B4B" fontWeight="800">1AB 2345</text>

        {/* Success indicator */}
        <circle cx="80" cy="84" r="7" fill="#10B981" />
        <path d="M77 84 L79 86 L83 82" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating badges - top */}
      <g transform="translate(15, 5)">
        <rect x="0" y="0" width="38" height="20" rx="10" fill="white" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="2" y="2" width="34" height="16" rx="8" fill="#EFF6FF" />
        <text x="19" y="13" textAnchor="middle" fontSize="8" fill="#2563EB" fontWeight="700">UE</text>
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
              Immatriculation de véhicules de{" "}
              <span className="relative inline-block">
                <span className="relative z-10">l'Union Européenne</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
              {" "}en Tchéquie
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Pour les véhicules provenant d'un pays de l'Union Européenne, la procédure d'immatriculation en Tchéquie commence par la vérification des documents originaux, du numéro VIN et de la situation administrative du véhicule.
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
                { label: "Documents originaux" },
                { label: "VIN vérifié" },
                { label: "Plaques CZ" },
              ].map((chip) => (
                <div key={chip.label} className="flex items-center gap-1.5 bg-white border border-black/5 shadow-sm rounded-full px-3 py-1.5">
                  <CheckCircle className="w-3 h-3 text-accent" />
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

function WhatCountsAsEU() {
  const countries = [
    "Allemagne", "Belgique", "France", "Pays-Bas", "Italie", "Espagne", "Autriche", "Roumanie", "Autres pays de l'Union Européenne"
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Véhicules UE</SectionLabel>
      <SectionHeading>Pour quels véhicules cette procédure s'applique-t-elle ?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Cette page explique simplement comment fonctionne l'immatriculation en Tchéquie pour les véhicules provenant de l'Union Européenne.
        </p>

        <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Il s'agit de véhicules qui ont déjà des documents émis dans un pays UE, par exemple:
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {countries.map((country) => (
            <span
              key={country}
              className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-900 text-sm font-medium px-4 py-2.5 rounded-full"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <Globe className="w-3.5 h-3.5 text-accent" />
              {country}
            </span>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-sm text-blue-900 font-semibold leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Pour chaque véhicule, le dossier doit être vérifié au préalable. Aucun véhicule ne peut être confirmé pour l'immatriculation en Tchéquie sans vérification des documents.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function Pricing() {
  const factors = [
    "le type de véhicule",
    "la valeur du véhicule",
    "les documents disponibles",
    "le pays d'origine",
    "la situation technique",
    "la vérification du numéro VIN",
    "l'organisation nécessaire pour ce dossier",
  ];

  const notIncluded = [
    "l'assurance RCA",
    "le Full Casco, si demandé",
    "le transport du véhicule, si nécessaire",
    "les éventuels coûts supplémentaires apparus lors de la vérification du dossier",
    "les éventuelles taxes spéciales, si la situation du véhicule les impose",
  ];

  return (
    <section className="mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Main pricing card */}
        <Card className="lg:col-span-1 p-7 md:p-8 border-2 border-accent">
          <div className="flex flex-col h-full">
            <h3 className="text-lg font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Véhicules de l'Union Européenne
            </h3>

            <div className="mb-4">
              <p className="text-4xl font-black text-accent mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                890 € – 1.600 €
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-accent" style={{ fontFamily: "Archivo, sans-serif" }}>
                de / jusqu'à environ
              </p>
            </div>

            <div className="mt-auto pt-4 border-t border-black/5">
              <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Le prix exact ne peut être confirmé qu'après vérification des documents du véhicule.
              </p>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Factors card */}
          <Card className="p-6">
            <h4 className="text-sm font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Le prix dépend de:
            </h4>
            <ul className="space-y-3">
              {factors.map((item, i) => (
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
            Le prix final ne peut être confirmé qu'après vérification des documents, du numéro VIN et de la situation administrative du véhicule.
          </p>
        </div>
      </div>
    </section>
  );
}

function ImportantAboutPrice() {
  const vehicles = [
    "voitures premium", "SUV de luxe", "gros moteurs", "V6", "V8", "V10", "W12", "voitures de luxe"
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Important</SectionLabel>
      <SectionHeading>Le prix ne baisse pas simplement parce que le véhicule a une faible valeur</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <Info className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Le prix pour l'immatriculation d'un véhicule en Tchéquie ne baisse pas simplement parce que le véhicule a une faible valeur.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Si un véhicule vaut 2 000 €, 3 000 € ou 5 000 €, les coûts de vérification, d'organisation, de documents et d'immatriculation restent les mêmes.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              C'est pourquoi, pour les véhicules très bon marché, l'immatriculation en Tchéquie n'est pas rentable.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Cette solution est particulièrement adaptée aux véhicules pour lesquels la taxe annuelle en Roumanie est très élevée.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {vehicles.map((vehicle) => (
            <span
              key={vehicle}
              className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 text-sm font-medium px-4 py-2.5 rounded-full"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <Car className="w-3.5 h-3.5 text-amber-600" />
              {vehicle}
            </span>
          ))}
        </div>
      </Card>
    </section>
  );
}

function WhatIsIncluded() {
  const items = [
    "la vérification des documents",
    "l'identification du numéro VIN",
    "la partie administrative",
    "l'immatriculation du véhicule en Tchéquie",
    "la délivrance du certificat d'immatriculation",
    "la délivrance des plaques d'immatriculation",
    "le contrôle technique valable 2 ans, quel que soit l'âge du véhicule",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Inclus dans le coût</SectionLabel>
      <SectionHeading>Que comprend le coût d'immatriculation ?</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-3 border-b border-black/5">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function ITP() {
  const cards = [
    { title: "Contrôle technique inclus initialement", text: "Le contrôle technique est inclus lors de l'immatriculation du véhicule en Tchéquie." },
    { title: "Valable 2 ans", text: "Le contrôle technique est valable 2 ans, quel que soit l'âge du véhicule." },
    { title: "Renouvellement tous les 2 ans", text: "Après l'expiration des 2 ans, le contrôle technique doit être renouvelé." },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Contrôle technique</SectionLabel>
      <SectionHeading>L'inspection technique périodique</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Lors de l'immatriculation du véhicule en Tchéquie, le contrôle technique est inclus dans le coût initial de l'immatriculation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {cards.map((card, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                <CheckCircle className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-sm font-bold text-primary mb-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                {card.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <p className="text-sm text-blue-900 leading-relaxed mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
            Le contrôle technique peut être renouvelé tous les 2 ans en Tchéquie. Par ailleurs, le RAR peut effectuer le contrôle technique en Roumanie pour les véhicules immatriculés dans d'autres pays, sur rendez-vous via le site du RAR.
          </p>
          <a href="https://rarom.ro" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-accent hover:underline" style={{ fontFamily: "Archivo, sans-serif" }}>
            rarom.ro
          </a>
        </div>
      </Card>
    </section>
  );
}

function RequiredDocuments() {
  const general = [
    "le livret du véhicule",
    "le certificat d'immatriculation du véhicule",
    "les documents originaux émis par le pays où le véhicule est immatriculé",
    "pièce d'identité",
    "permis de conduire, si nécessaire",
    "le numéro VIN visible sur le véhicule",
  ];

  const germany = ["grand brief", "petit brief"];

  return (
    <section className="mb-8">
      <SectionLabel>Documents</SectionLabel>
      <SectionHeading>Que faut-il pour l'immatriculation ?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Pour l'immatriculation du véhicule en Tchéquie, le véhicule doit être présent en Tchéquie. De même, les documents du véhicule en original sont nécessaires.
        </p>

        <div className="space-y-8">
          {/* General documents */}
          <div>
            <h3 className="text-base font-bold text-primary mb-5 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <FileText className="w-5 h-5 text-accent" />
              Documents généraux
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {general.map((doc, i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                    {doc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Germany specific */}
          <div>
            <h3 className="text-base font-bold text-primary mb-5 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <FileText className="w-5 h-5 text-accent" />
              Si le véhicule est d'Allemagne
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {germany.map((doc, i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                    {doc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Other EU */}
          <div>
            <h3 className="text-base font-bold text-primary mb-3 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <FileText className="w-5 h-5 text-accent" />
              Si le véhicule est d'un autre pays UE
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Tous les documents originaux émis par le pays concerné sont nécessaires.
            </p>
          </div>
        </div>

        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900 font-semibold leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Sans les documents originaux complets, l'immatriculation ne peut pas être effectuée.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: "Envoyez les documents", text: "Le client envoie des photos claires des documents du véhicule pour la vérification initiale." },
    { title: "Nous vérifions le dossier", text: "Nous confirmons si le véhicule peut être immatriculé en Tchéquie et quel est le coût estimatif." },
    { title: "Rendez-vous et acompte", text: "Si le dossier est accepté, un rendez-vous est fixé et le paiement d'un acompte est demandé." },
    { title: "Le véhicule arrive en Tchéquie", text: "Au rendez-vous, le véhicule doit être présent en Tchéquie avec les documents originaux." },
    { title: "Vérification et administration", text: "La vérification du véhicule, l'identification du numéro VIN et la partie administrative nécessaire à l'immatriculation sont effectuées." },
    { title: "Documents et plaques", text: "Après finalisation, les plaques et le certificat d'immatriculation sont délivrés." },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Processus</SectionLabel>
      <SectionHeading>Comment fonctionne l'immatriculation ?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          La première étape est la vérification des documents. Le client envoie des photos claires des documents du véhicule, et après vérification nous confirmons si le véhicule peut être immatriculé en Tchéquie et quel est le coût estimatif.
        </p>

        <div className="space-y-6 mb-8">
          {steps.map((step, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center shrink-0 font-bold text-sm" style={{ fontFamily: "Archivo, sans-serif" }}>
                {i + 1}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                En règle générale, la présence du véhicule pour la vérification et l'immatriculation dure environ 2 à 4 heures.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              La présence de la personne au nom de laquelle le véhicule est immatriculé n'est pas obligatoire, si le dossier est correctement préparé et que nous disposons des documents nécessaires.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function RCAInsurance() {
  const factors = [
    "L'assurance RCA est calculée séparément",
    "L'assurance RCA dépend du véhicule, de l'année, des kilomètres, de la motorisation, de la puissance, de la valeur et des données saisies dans le système",
    "Nous ne pouvons pas indiquer un prix exact sans vérification des documents",
    "L'assurance RCA peut être souscrite par notre intermédiaire, directement en ligne ou via un autre courtier agréé",
    "Il n'est pas obligatoire de souscrire l'assurance par notre intermédiaire",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>RCA</SectionLabel>
      <SectionHeading>L'assurance RCA</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          L'assurance RCA n'est pas incluse dans le prix de l'immatriculation. L'assurance RCA est payée séparément.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          L'assurance est obligatoire pour tout véhicule circulant sur la voie publique. Peu importe si le véhicule est immatriculé en Roumanie, en Tchéquie ou dans un autre pays. Si le véhicule circule, il doit disposer d'une assurance valide.
        </p>

        <ul className="space-y-3">
          {factors.map((factor, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                {factor}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}

function RCARenewal() {
  const steps = ["RCA actif", "Approche de l'expiration", "Nouvelle offre, si souhaitée", "Renouvellement sans interruption"];

  return (
    <section className="mb-8">
      <SectionLabel>Renouvellement</SectionLabel>
      <SectionHeading>Le renouvellement de l'assurance</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          L'assurance RCA est annuelle.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Avant l'expiration de l'assurance, nous pouvons vous transmettre une nouvelle offre pour l'année suivante. Ainsi, le véhicule peut rester assuré sans interruption.
        </p>

        <div className="flex items-center justify-between gap-4 mb-6">
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-full bg-blue-50 border-2 border-accent flex items-center justify-center">
                  <span className="text-xs font-bold text-accent" style={{ fontFamily: "Archivo, sans-serif" }}>{i + 1}</span>
                </div>
                <p className="text-xs text-center text-muted-foreground leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
                  {step}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="w-8 h-0.5 bg-slate-200 -mt-8" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-4">
          <p className="text-sm text-slate-700 leading-relaxed text-center" style={{ fontFamily: "Inter, sans-serif" }}>
            Cette assistance est optionnelle. Si vous souhaitez gérer vous-même le renouvellement de l'assurance RCA, vous pouvez le faire.
          </p>
        </div>
      </Card>
    </section>
  );
}

function FullCasco() {
  const vehicles = [
    "voitures de valeur élevée",
    "voitures premium",
    "SUV de grande valeur",
    "supercars",
    "véhicules pour lesquels le propriétaire souhaite une protection supplémentaire",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Optionnel</SectionLabel>
      <SectionHeading>Full Casco, sur demande</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Séparément, sur demande, l'option d'assurance Full Casco peut également être analysée. Le Full Casco n'est pas obligatoire.
        </p>

        <ul className="space-y-3 mb-6">
          {vehicles.map((vehicle, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                <Shield className="w-3 h-3 text-emerald-600" />
              </div>
              <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                {vehicle}
              </span>
            </li>
          ))}
        </ul>

        <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-4">
          <p className="text-sm text-slate-700 leading-relaxed text-center" style={{ fontFamily: "Inter, sans-serif" }}>
            Le prix du Full Casco est calculé séparément et dépend du véhicule, de la valeur, des conditions et de l'offre de l'assureur.
          </p>
        </div>
      </Card>
    </section>
  );
}

function AnnualCosts() {
  const noTaxes = [
    "il n'existe pas de taxe automobile annuelle sur la cylindrée",
    "il n'existe pas de taxe annuelle sur le moteur",
    "il n'existe pas d'autres taxes annuelles obligatoires en Tchéquie comme en Roumanie",
  ];

  const adminDetails = [
    "la première année est incluse dans le prix initial de l'immatriculation",
    "à partir de la deuxième année, elle est réglée annuellement",
    "le paiement s'effectue en janvier de chaque année",
    "une facture peut être émise",
  ];

  const separateCosts = [
    "les éventuelles amendes",
    "les éventuelles taxes reçues sur le numéro d'immatriculation",
    "l'assurance RCA annuelle",
    "le Full Casco, si demandé",
    "le transport du véhicule, si nécessaire",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Coûts annuels</SectionLabel>
      <SectionHeading>Coûts annuels après l'immatriculation en Tchéquie</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Après l'immatriculation du véhicule en Tchéquie:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left: No taxes */}
          <div>
            <ul className="space-y-4">
              {noTaxes.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Admin cost */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-base font-bold text-primary mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
              Frais d'administration
            </h3>
            <p className="text-3xl font-black text-accent mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              200 € / année
            </p>
            <ul className="space-y-2">
              {adminDetails.map((detail, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                  <span className="text-sm text-blue-900" style={{ fontFamily: "Inter, sans-serif" }}>
                    {detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Ce coût couvre la partie administrative liée au véhicule et la correspondance officielle.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Si des amendes, notifications ou autres documents liés au numéro d'immatriculation sont reçus, ils sont pris en charge administrativement et retransmis par courrier avec accusé de réception.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Les coûts séparés restent:
            </h3>
            <ul className="space-y-2">
              {separateCosts.map((cost, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-slate-400" />
                  </div>
                  <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {cost}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
}

function VehicleTransport() {
  const factors = [
    "le lieu de récupération du véhicule",
    "le pays où se trouve le véhicule",
    "le type de véhicule",
    "la distance",
    "les conditions de transport",
    "la disponibilité logistique",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Transport</SectionLabel>
      <SectionHeading>Le transport du véhicule</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Le transport du véhicule est à la charge du client. Le client peut amener personnellement le véhicule en Tchéquie pour la vérification et l'immatriculation.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Sur demande, nous pouvons également organiser le transport du véhicule.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Le transport n'est pas inclus dans le coût d'immatriculation.
            </p>
          </div>
        </div>

        <p className="text-sm font-semibold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
          Le transport est facturé séparément, en fonction de:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {factors.map((factor, i) => (
            <div key={i} className="flex items-center gap-3 py-2">
              <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>
              <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                {factor}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Le coût du transport n'est confirmé qu'après avoir obtenu la localisation exacte du véhicule et ses détails.
          </p>
        </div>
      </Card>
    </section>
  );
}

function NotEveryCarWorthIt() {
  const chips = ["voitures premium", "gros moteurs", "taxe annuelle élevée", "coût annuel total"];

  return (
    <section className="mb-8">
      <SectionLabel>Important</SectionLabel>
      <SectionHeading>Tous les véhicules ne méritent pas d'être immatriculés en Tchéquie</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              L'immatriculation en Tchéquie n'est pas recommandée pour tous les véhicules.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Pour les véhicules très bon marché, le coût d'immatriculation peut être trop élevé par rapport à la valeur du véhicule.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Cette solution est plus adaptée aux véhicules pour lesquels le coût annuel en Roumanie est élevé, notamment en raison de la taxe sur la cylindrée.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {chips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 text-sm font-medium px-4 py-2.5 rounded-full"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              {chip}
            </span>
          ))}
        </div>
      </Card>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: "Puis-je effectuer la procédure si je ne suis pas résident en Tchéquie ?",
      answer: "Oui. L'immatriculation peut fonctionner légalement pour des personnes non-résidentes en Tchéquie, si la procédure est réalisée correctement, sur des documents réels et via une structure administrative conforme.",
    },
    {
      question: "Le véhicule est-il mis au nom de la société ?",
      answer: "Non. Le client reste propriétaire du véhicule. ICG peut avoir uniquement un rôle administratif, selon la structure applicable au dossier.",
    },
    {
      question: "La présence du véhicule en Tchéquie est-elle obligatoire ?",
      answer: "Oui. Pour la procédure, la présence du véhicule en Tchéquie est obligatoire, avec les documents originaux du véhicule.",
    },
    {
      question: "La procédure peut-elle être effectuée avec des copies des documents ?",
      answer: "Non. Pour la procédure, les documents originaux complets sont nécessaires. Nous ne travaillons pas avec des photos, copies ou documents partiels en lieu et place des documents originaux.",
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
              Envoyez-nous les documents principaux du véhicule, et nous analysons si la procédure peut être engagée légalement et correctement.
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

export default function FrVehiculeUE() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Hero />
        <Pricing />
        <WhatCountsAsEU />
        <ImportantAboutPrice />
        <WhatIsIncluded />
        <ITP />
        <RequiredDocuments />
        <HowItWorks />
        <RCAInsurance />
        <RCARenewal />
        <FullCasco />
        <AnnualCosts />
        <VehicleTransport />
        <NotEveryCarWorthIt />
        <FAQ />
        <WhatsAppCTA />
      </main>
    </div>
  );
}
