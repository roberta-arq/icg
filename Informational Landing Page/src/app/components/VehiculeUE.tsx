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
        <text x="57.5" y="22" textAnchor="middle" fontSize="9" fill="#1B2B4B" fontWeight="700">VIN VERIFICAT</text>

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

        {/* Plăcuțe CZ label */}
        <text x="80" y="22" textAnchor="middle" fontSize="9" fill="#64748B" fontWeight="700">PLĂCUȚE CZ</text>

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
              Înmatriculare mașini din{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Uniunea Europeană</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
              {" "}în Cehia
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Pentru vehiculele care provin dintr-o țară a Uniunii Europene, procedura de înmatriculare în Cehia începe cu verificarea documentelor originale, a seriei VIN și a situației administrative a mașinii.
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
                { label: "Documente originale" },
                { label: "VIN verificat" },
                { label: "Plăcuțe CZ" },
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
    "Germania", "Belgia", "Franța", "Olanda", "Italia", "Spania", "Austria", "România", "Alte țări din Uniunea Europeană"
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Vehicule UE</SectionLabel>
      <SectionHeading>Pentru ce mașini se aplică această procedură?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Această pagină explică simplu cum funcționează înmatricularea în Cehia pentru mașinile care provin din Uniunea Europeană.
        </p>

        <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Vorbim despre mașini care au deja acte emise într-o țară UE, de exemplu:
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
              Pentru fiecare mașină, dosarul trebuie verificat înainte. Nicio mașină nu poate fi confirmată pentru înmatriculare în Cehia fără verificarea documentelor.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function Pricing() {
  const factors = [
    "tipul mașinii",
    "valoarea mașinii",
    "actele disponibile",
    "țara de proveniență",
    "situația tehnică",
    "verificarea seriei VIN",
    "organizarea necesară pentru dosarul respectiv",
  ];

  const notIncluded = [
    "asigurarea RCA",
    "Full Casco, dacă este solicitat",
    "transportul vehiculului, dacă este necesar",
    "eventuale costuri suplimentare apărute în urma verificării dosarului",
    "eventuale taxe speciale, dacă situația vehiculului le impune",
  ];

  return (
    <section className="mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Main pricing card */}
        <Card className="lg:col-span-1 p-7 md:p-8 border-2 border-accent">
          <div className="flex flex-col h-full">
            <h3 className="text-lg font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Vehicule din Uniunea Europeană
            </h3>

            <div className="mb-4">
              <p className="text-4xl font-black text-accent mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                890 € – 1.600 €
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-accent" style={{ fontFamily: "Archivo, sans-serif" }}>
                de la / până la aproximativ
              </p>
            </div>

            <div className="mt-auto pt-4 border-t border-black/5">
              <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Prețul exact se poate confirma doar după verificarea actelor mașinii.
              </p>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Factors card */}
          <Card className="p-6">
            <h4 className="text-sm font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Prețul depinde de:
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
              Nu este inclus în acest preț:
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
            Prețul final poate fi confirmat doar după verificarea documentelor, a seriei VIN și a situației administrative a vehiculului.
          </p>
        </div>
      </div>
    </section>
  );
}

function ImportantAboutPrice() {
  const vehicles = [
    "mașini premium", "SUV-uri scumpe", "motoare mari", "V6", "V8", "V10", "W12", "mașini de lux"
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Important</SectionLabel>
      <SectionHeading>Prețul nu scade doar pentru că mașina are valoare mică</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <Info className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Prețul pentru înmatricularea unei mașini în Cehia nu scade doar pentru că mașina are valoare mică.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Dacă o mașină valorează 2.000 €, 3.000 € sau 5.000 €, costurile de verificare, organizare, documente și înmatriculare rămân aceleași.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              De aceea, pentru mașinile foarte ieftine, înmatricularea în Cehia nu este rentabilă.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Această soluție are sens mai ales pentru mașini unde impozitul anual din România este foarte mare.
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
    "verificarea documentelor",
    "identificarea seriei VIN",
    "partea administrativă",
    "înmatricularea mașinii în Cehia",
    "eliberarea certificatului de înmatriculare",
    "eliberarea plăcuțelor de înmatriculare",
    "ITP valabil 2 ani, indiferent de vârsta mașinii",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Inclus în cost</SectionLabel>
      <SectionHeading>Ce include costul de înmatriculare?</SectionHeading>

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
    { title: "ITP inclus inițial", text: "ITP-ul este inclus la înmatricularea mașinii în Cehia." },
    { title: "Valabil 2 ani", text: "ITP-ul este valabil 2 ani, indiferent de vârsta mașinii." },
    { title: "Reînnoire la 2 ani", text: "După expirarea celor 2 ani, ITP-ul trebuie reînnoit." },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>ITP</SectionLabel>
      <SectionHeading>Inspecția tehnică periodică</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          La înmatricularea mașinii în Cehia, ITP-ul este inclus în costul inițial al înmatriculării.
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
            ITP-ul se poate reînnoi la 2 ani în Cehia. De asemenea, RAR poate face ITP în România pentru mașini înmatriculate în alte state, prin programare pe site-ul RAR.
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
    "cartea mașinii",
    "talonul mașinii",
    "documentele originale emise de țara unde este înmatriculată mașina",
    "act de identitate",
    "permis de conducere, dacă este necesar",
    "seria VIN vizibilă pe mașină",
  ];

  const germany = ["brief mare", "brief mic"];

  return (
    <section className="mb-8">
      <SectionLabel>Documente</SectionLabel>
      <SectionHeading>Ce este necesar pentru înmatriculare?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Pentru înmatricularea mașinii în Cehia, mașina trebuie să fie prezentă în Cehia. De asemenea, sunt necesare actele mașinii în original.
        </p>

        <div className="space-y-8">
          {/* General documents */}
          <div>
            <h3 className="text-base font-bold text-primary mb-5 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <FileText className="w-5 h-5 text-accent" />
              Documente generale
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
              Dacă mașina este din Germania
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
              Dacă mașina este din altă țară UE
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Sunt necesare toate documentele originale emise de țara respectivă.
            </p>
          </div>
        </div>

        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900 font-semibold leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Fără actele originale complete, înmatricularea nu se poate face.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: "Trimiteți documentele", text: "Clientul trimite poze clare cu documentele mașinii pentru verificarea inițială." },
    { title: "Verificăm dosarul", text: "Confirmăm dacă mașina se poate înmatricula în Cehia și care este costul estimativ." },
    { title: "Programare și avans", text: "Dacă dosarul este acceptat, se stabilește programarea și se solicită plata unui avans." },
    { title: "Mașina ajunge în Cehia", text: "La programare, mașina trebuie să fie prezentă în Cehia împreună cu actele originale." },
    { title: "Verificare și administrare", text: "Se face verificarea mașinii, identificarea seriei VIN și partea administrativă necesară pentru înmatriculare." },
    { title: "Documente și plăcuțe", text: "După finalizare, se eliberează plăcuțele și certificatul de înmatriculare." },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Proces</SectionLabel>
      <SectionHeading>Cum funcționează înmatricularea?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Prima etapă este verificarea actelor. Clientul trimite poze clare cu documentele mașinii, iar după verificare confirmăm dacă mașina se poate înmatricula în Cehia și care este costul estimativ.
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
                În mod normal, prezența mașinii pentru verificare și înmatriculare durează aproximativ 2-4 ore.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Prezența persoanei pe numele căreia se înmatriculează mașina nu este obligatorie, dacă dosarul este pregătit corect și avem documentele necesare.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function RCAInsurance() {
  const factors = [
    "RCA-ul se calculează separat",
    "RCA-ul depinde de mașină, an, kilometri, motorizare, putere, valoare și datele introduse în sistem",
    "Nu putem spune un preț exact fără verificarea actelor",
    "RCA-ul poate fi făcut prin noi, direct online sau prin alt broker acceptat",
    "Nu este obligatoriu să faceți asigurarea prin noi",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>RCA</SectionLabel>
      <SectionHeading>Asigurarea RCA</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Asigurarea RCA nu este inclusă în prețul înmatriculării. RCA-ul se plătește separat.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Asigurarea este obligatorie pentru orice mașină care circulă pe drumurile publice. Nu contează dacă mașina este înmatriculată în România, Cehia sau în altă țară. Dacă mașina circulă, trebuie să aibă asigurare valabilă.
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
  const steps = ["RCA activ", "Apropierea expirării", "Ofertă nouă, dacă se dorește", "Reînnoire fără întrerupere"];

  return (
    <section className="mb-8">
      <SectionLabel>Reînnoire</SectionLabel>
      <SectionHeading>Reînnoirea asigurării</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          RCA-ul se face anual.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Înainte de expirarea asigurării, vă putem transmite o nouă ofertă pentru anul următor. Astfel, mașina poate rămâne asigurată fără întrerupere.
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
            Această asistență este opțională. Dacă doriți să vă ocupați singur de reînnoirea RCA-ului, puteți face acest lucru.
          </p>
        </div>
      </Card>
    </section>
  );
}

function FullCasco() {
  const vehicles = [
    "mașini scumpe",
    "mașini premium",
    "SUV-uri de valoare mare",
    "supercaruri",
    "mașini unde proprietarul dorește protecție suplimentară",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Opțional</SectionLabel>
      <SectionHeading>Full Casco, la cerere</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Separat, la cerere, se poate analiza și varianta de asigurare Full Casco. Full Casco nu este obligatorie.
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
            Prețul pentru Full Casco se calculează separat și depinde de mașină, valoare, condiții și oferta asiguratorului.
          </p>
        </div>
      </Card>
    </section>
  );
}

function AnnualCosts() {
  const noTaxes = [
    "nu există impozit auto anual pe capacitatea cilindrică",
    "nu există taxă anuală pe motor",
    "nu există alte taxe anuale obligatorii în Cehia ca în România",
  ];

  const adminDetails = [
    "primul an este inclus în prețul inițial al înmatriculării",
    "din al doilea an, se achită anual",
    "plata se face în luna ianuarie a fiecărui an",
    "se poate emite factură",
  ];

  const separateCosts = [
    "eventuale amenzi",
    "eventuale taxe primite pe numărul de înmatriculare",
    "RCA-ul anual",
    "Full Casco, dacă este solicitat",
    "transportul mașinii, dacă este necesar",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Costuri anuale</SectionLabel>
      <SectionHeading>Costuri anuale după înmatricularea în Cehia</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          După înmatricularea mașinii în Cehia:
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
              Cost administrare
            </h3>
            <p className="text-3xl font-black text-accent mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              200 € / an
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
              Acest cost acoperă partea administrativă legată de mașină și corespondența oficială.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Dacă apar amenzi, notificări sau alte documente legate de numărul de înmatriculare, acestea sunt primite, gestionate administrativ și retransmise către dumneavoastră prin poștă, cu aviz de primire.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Costurile separate rămân:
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
    "locația de unde se preia mașina",
    "țara în care se află mașina",
    "tipul mașinii",
    "distanță",
    "condițiile de transport",
    "disponibilitatea logistică",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Transport</SectionLabel>
      <SectionHeading>Transportul mașinii</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Transportul mașinii este în sarcina clientului. Clientul poate aduce personal mașina în Cehia pentru verificare și înmatriculare.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              La cerere, putem organiza și transportul mașinii.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Transportul nu este inclus în costul de înmatriculare.
            </p>
          </div>
        </div>

        <p className="text-sm font-semibold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
          Transportul se facturează separat, în funcție de:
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
            Costul transportului se confirmă doar după ce avem locația exactă a mașinii și detaliile acesteia.
          </p>
        </div>
      </Card>
    </section>
  );
}

function NotEveryCarWorthIt() {
  const chips = ["mașini premium", "motoare mari", "impozit anual ridicat", "cost anual total"];

  return (
    <section className="mb-8">
      <SectionLabel>Important</SectionLabel>
      <SectionHeading>Nu orice mașină merită înmatriculată în Cehia</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Înmatricularea în Cehia nu este recomandată pentru orice mașină.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Pentru mașinile foarte ieftine, costul înmatriculării poate fi prea mare în raport cu valoarea mașinii.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Această soluție este mai potrivită pentru mașini unde costul anual din România este ridicat, mai ales din cauza impozitului pe capacitatea cilindrică.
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
      question: "Pot face procedura dacă nu sunt rezident în Cehia?",
      answer: "Da. Înmatricularea poate funcționa legal și pentru persoane care nu sunt rezidente în Cehia, dacă procedura este realizată corect, pe documente reale și printr-o structură administrativă conformă.",
    },
    {
      question: "Mașina trece pe numele firmei?",
      answer: "Nu. Clientul rămâne proprietarul mașinii. ICG poate avea doar rol administrativ, în funcție de structura aplicabilă dosarului.",
    },
    {
      question: "Este obligatorie prezența mașinii în Cehia?",
      answer: "Da. Pentru procedură este obligatorie prezența vehiculului în Cehia, împreună cu actele originale ale mașinii.",
    },
    {
      question: "Se poate face procedura cu copii ale actelor?",
      answer: "Nu. Pentru procedură sunt necesare documentele originale complete. Nu lucrăm cu poze, copii sau documente parțiale în locul actelor originale.",
    },
    {
      question: "Taxele vamale sunt incluse în preț?",
      answer: "Nu. Pentru vehiculele Non-UE, taxele vamale nu sunt incluse în prețurile orientative și se consideră deja achitate, dacă este cazul.",
    },
    {
      question: "Toate mașinile pot fi preluate?",
      answer: "Nu. Fiecare dosar este analizat individual. Nu preluăm cazuri nesigure, incomplete, neclare sau fără documente originale complete.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Întrebări frecvente</SectionLabel>
      <SectionHeading>
        Ce întreabă cel mai des clienții
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro text */}
        <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Am adunat câteva întrebări importante despre procedură, documente, prezența mașinii în Cehia și cadrul legal.
        </p>

        {/* Accordion */}
        <div className="space-y-0 divide-y divide-black/5">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={i} className="py-5">
                {/* Question button */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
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
                      className={`w-4 h-4 text-accent transition-transform ${isOpen ? "rotate-45" : ""}`}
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
              Ai un dosar care trebuie verificat?
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed mb-7 max-w-xl mx-auto" style={{ fontFamily: "Inter, sans-serif" }}>
              Trimite-ne documentele principale ale vehiculului, iar noi analizăm dacă procedura poate fi începută legal și corect.
            </p>

            <a
              href="https://wa.me/40757237562"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-sm"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <MessageCircle className="w-4 h-4" />
              Verifică dosarul pe WhatsApp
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
                Documente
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
                Analiză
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
                Răspuns
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function VehiculeUE() {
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
