import React from "react";
import { Car, Globe, CheckCircle, AlertTriangle, Info, Shield, CreditCard, RefreshCw, Calendar, FileText, X, MessageCircle } from "lucide-react";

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

function HeroIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Main focus: Comparison card - large, centered and symmetrical */}
      <g transform="translate(20, 60)">
        {/* Card shadow */}
        <rect x="4" y="4" width="300" height="140" rx="16" fill="#1B2B4B" opacity="0.05" />
        {/* Card */}
        <rect x="0" y="0" width="300" height="140" rx="16" fill="white" stroke="#E2E8F0" strokeWidth="3" />
        <rect x="8" y="8" width="284" height="124" rx="12" fill="#F8FAFC" />

        {/* Title - centered */}
        <text x="150" y="32" textAnchor="middle" fontSize="12" fill="#64748B" fontWeight="700" letterSpacing="0.5">COMPARAȚIE COSTURI RCA</text>

        {/* Romania section - symmetrical layout */}
        <g transform="translate(30, 50)">
          <text x="0" y="0" fontSize="10" fill="#64748B" fontWeight="600">🇷🇴 România</text>
          <rect x="0" y="8" width="240" height="18" rx="9" fill="#FEE2E2" />
          <rect x="0" y="8" width="197" height="18" rx="9" fill="#EF4444" />
          <text x="230" y="20" textAnchor="end" fontSize="11" fill="#1B2B4B" fontWeight="700">~3.400 RON</text>
        </g>

        {/* Czech section - symmetrical layout */}
        <g transform="translate(30, 88)">
          <text x="0" y="0" fontSize="10" fill="#64748B" fontWeight="600">🇨🇿 Cehia</text>
          <rect x="0" y="8" width="240" height="18" rx="9" fill="#D1FAE5" />
          <rect x="0" y="8" width="98" height="18" rx="9" fill="#10B981" />
          <text x="230" y="20" textAnchor="end" fontSize="11" fill="#10B981" fontWeight="700">~390 €</text>
        </g>
      </g>

      {/* Badges - top, arranged horizontally */}
      <g transform="translate(30, 20)">
        {/* RCA badge */}
        <rect x="0" y="0" width="50" height="24" rx="12" fill="white" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="2" y="2" width="46" height="20" rx="10" fill="#EFF6FF" />
        <text x="25" y="16" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">RCA</text>

        {/* Protecție badge */}
        <rect x="58" y="0" width="70" height="24" rx="12" fill="white" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="60" y="2" width="66" height="20" rx="10" fill="#EFF6FF" />
        <text x="93" y="16" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">Protecție</text>

        {/* Asigurare badge */}
        <rect x="136" y="0" width="78" height="24" rx="12" fill="white" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="138" y="2" width="74" height="20" rx="10" fill="#EFF6FF" />
        <text x="175" y="16" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">Asigurare</text>
      </g>

      {/* Badges - bottom right */}
      <g transform="translate(195, 215)">
        {/* CZ badge */}
        <rect x="0" y="0" width="45" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="2" y="2" width="41" height="20" rx="10" fill="#ECFDF5" />
        <text x="22.5" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">CZ</text>

        {/* Verificat badge */}
        <rect x="53" y="0" width="70" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="55" y="2" width="66" height="20" rx="10" fill="#ECFDF5" />
        <text x="88" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">Verificat</text>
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
                ICG – INTERNATIONAL CAPITAL GROUP S.R.O.
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-black text-primary leading-[1.12] mb-5" style={{ fontFamily: "Archivo, sans-serif" }}>
              RCA în Cehia pentru mașini{" "}
              <span className="relative inline-block">
                <span className="relative z-10">înmatriculate CZ</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              RCA-ul este obligatoriu pentru orice vehicul care circulă pe drumurile publice. Pentru mașinile înmatriculate în Cehia, asigurarea se calculează individual, în funcție de vehicul, datele introduse în sistem și oferta asiguratorului.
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

function RCAObligatoriu() {
  const cards = [
    {
      title: "Asigurare obligatorie",
      text: "Orice vehicul care circulă pe drumurile publice trebuie să aibă RCA valabil.",
    },
    {
      title: "Indiferent de țara înmatriculării",
      text: "Obligația există indiferent dacă vehiculul este înmatriculat în România, Cehia sau alt stat.",
    },
    {
      title: "Valabilitate permanentă",
      text: "Vehiculul trebuie să rămână asigurat atât timp cât circulă pe drumurile publice.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Obligatoriu</SectionLabel>
      <SectionHeading>RCA-ul trebuie făcut întotdeauna</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          RCA-ul este obligatoriu pentru orice mașină care circulă pe drumurile publice. Nu contează dacă mașina este înmatriculată în România, Cehia sau în altă țară. Dacă mașina circulă, trebuie să aibă asigurare valabilă.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                <Shield className="w-5 h-5 text-accent" />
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
      </Card>
    </section>
  );
}

function ImportantDeInteles() {
  return (
    <section className="mb-8">
      <SectionLabel>Clarificare</SectionLabel>
      <SectionHeading>Nu este un serviciu pentru evitarea asigurării</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <Info className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Noi nu oferim acest serviciu ca să evitați asigurarea. RCA-ul trebuie făcut întotdeauna.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              De asemenea, nu recomandăm înmatricularea mașinii în Cehia doar pentru că asigurarea poate fi mai ieftină.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Este adevărat că, în multe cazuri, RCA-ul în Cehia poate fi mai avantajos decât în România. Dar acesta nu este motivul principal.
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="text-sm font-bold text-amber-900" style={{ fontFamily: "Archivo, sans-serif" }}>
                RCA-ul nu se evită
              </p>
              <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Motivul principal este că în Cehia nu există impozit auto anual calculat pe capacitatea cilindrică, așa cum există în România.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function DeceAlegClienti() {
  const items = [
    "mașini premium",
    "SUV-uri scumpe",
    "motoare mari",
    "V6",
    "V8",
    "V10",
    "W12",
    "mașini unde impozitul anual din România este foarte mare",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Motivul principal</SectionLabel>
      <SectionHeading>De ce aleg clienții înmatricularea în Cehia?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          În România, dacă ai motor mare, poți plăti anual un impozit foarte mare doar pentru capacitatea cilindrică. În Cehia, acest impozit anual pe cilindree nu există.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-900 text-sm font-medium px-4 py-2.5 rounded-full"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <Car className="w-3.5 h-3.5 text-accent" />
              {item}
            </span>
          ))}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-4">
          <p className="text-sm text-slate-700 leading-relaxed text-center" style={{ fontFamily: "Inter, sans-serif" }}>
            Scopul principal este reducerea costului anual total pentru anumite vehicule, nu evitarea RCA-ului.
          </p>
        </div>
      </Card>
    </section>
  );
}

function CumSeCalculeazaRCA() {
  const factors = [
    "marca mașinii",
    "modelul mașinii",
    "motorizare",
    "putere",
    "valoarea mașinii",
    "kilometraj",
    "datele introduse în sistem",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Calcul RCA</SectionLabel>
      <SectionHeading>Cum se calculează RCA-ul?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          RCA-ul se calculează separat pentru fiecare mașină. Prețul depinde de datele vehiculului și de informațiile introduse în sistem.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 mb-8">
          {factors.map((factor, i) => (
            <div key={i} className="flex items-center gap-3 py-3 border-b border-black/5">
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
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-sm text-blue-900 font-semibold leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Nu putem spune un preț exact fără să verificăm actele mașinii.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function RCANuEsteInclus() {
  const cards = [
    {
      title: "Nu este inclus în preț",
      text: "RCA-ul este un cost separat față de procedura de înmatriculare.",
    },
    {
      title: "Oferta se verifică înainte",
      text: "Oferta de asigurare se confirmă înainte de finalizarea procedurii, în funcție de datele reale ale mașinii.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Cost separat</SectionLabel>
      <SectionHeading>RCA-ul se plătește separat</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Asigurarea RCA se plătește separat. RCA-ul nu este inclus în prețul înmatriculării mașinii în Cehia.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Înainte de înmatricularea mașinii în Cehia, se verifică oferta de asigurare disponibilă.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {cards.map((card, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                {i === 0 ? <CreditCard className="w-5 h-5 text-accent" /> : <CheckCircle className="w-5 h-5 text-accent" />}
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

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4">
          <p className="text-sm text-emerald-900 leading-relaxed text-center" style={{ fontFamily: "Inter, sans-serif" }}>
            Dacă doriți, vă putem transmite oferta de RCA, iar plata se poate face online, direct pe site-ul asiguratorului.
          </p>
        </div>
      </Card>
    </section>
  );
}

function RCAPrinICGSauAltBroker() {
  const options = [
    {
      title: "Prin ICG",
      text: "Vă putem ajuta cu oferta de RCA, dacă doriți suport direct.",
      icon: <Shield className="w-5 h-5" />,
    },
    {
      title: "Direct online",
      text: "Clientul poate face RCA-ul direct online, printr-o variantă validă.",
      icon: <Globe className="w-5 h-5" />,
    },
    {
      title: "Prin alt broker",
      text: "Asigurarea poate fi făcută și printr-un alt broker sau asigurator acceptat.",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      title: "Important",
      text: "Mașina trebuie să aibă RCA valabil înainte de finalizarea înmatriculării.",
      icon: <AlertTriangle className="w-5 h-5" />,
      isHighlight: true,
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Opțional</SectionLabel>
      <SectionHeading>Nu este obligatoriu să faceți RCA-ul prin noi</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Nu există nicio obligație ca asigurarea RCA să fie făcută prin intermediul nostru.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {options.map((option, i) => (
            <div
              key={i}
              className={`rounded-xl p-6 ${
                option.isHighlight
                  ? "bg-amber-50 border-2 border-amber-200"
                  : "bg-slate-50 border border-slate-200"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                option.isHighlight ? "bg-amber-100 text-amber-600" : "bg-blue-50 text-accent"
              }`}>
                {option.icon}
              </div>
              <h3 className="text-sm font-bold text-primary mb-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                {option.title}
              </h3>
              <p className={`text-sm leading-relaxed ${option.isHighlight ? "text-amber-900" : "text-muted-foreground"}`} style={{ fontFamily: "Inter, sans-serif" }}>
                {option.text}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function ReinoireaRCA() {
  const steps = [
    "RCA activ",
    "Apropierea expirării",
    "Ofertă nouă, dacă se dorește",
    "Reînnoire fără întrerupere",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Anual</SectionLabel>
      <SectionHeading>Reînnoirea RCA-ului</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          RCA-ul se reînnoiește anual.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Înainte de expirarea asigurării, vă putem transmite o nouă ofertă pentru anul următor, astfel încât mașina să rămână asigurată fără întrerupere.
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

        <p className="text-sm font-semibold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
          Poate fi utilă în special pentru:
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

function NuPreluamOriceMasina() {
  const potrivit = [
    "mașini premium",
    "motoare mari",
    "vehicule cu impozit anual ridicat în România",
  ];

  const nuEste = [
    "mașini ieftine",
    "cazuri în care se caută doar cel mai mic RCA",
    "dosare fără o justificare reală legată de costul anual total",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Selecție dosare</SectionLabel>
      <SectionHeading>Nu orice mașină merită înmatriculată în Cehia</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Serviciul nostru este destinat în principal mașinilor scumpe și mașinilor cu motor mare.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Nu recomandăm înmatricularea în Cehia pentru mașini ieftine, doar pentru a căuta o asigurare mai mică.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Dacă cineva ne contactează doar pentru cel mai mic RCA, fără să aibă o mașină pentru care impozitul anual este o problemă reală, este posibil să nu preluăm dosarul.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Potrivit pentru */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <h3 className="text-sm font-bold text-emerald-900 mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <CheckCircle className="w-4 h-4" />
              Potrivit pentru
            </h3>
            <ul className="space-y-2.5">
              {potrivit.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-2" />
                  <span className="text-sm text-emerald-900" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nu este potrivit pentru */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h3 className="text-sm font-bold text-amber-900 mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <X className="w-4 h-4" />
              Nu este potrivit pentru
            </h3>
            <ul className="space-y-2.5">
              {nuEste.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-2" />
                  <span className="text-sm text-amber-900" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4">
          <div className="space-y-2 text-center">
            <p className="text-sm font-semibold text-blue-900" style={{ fontFamily: "Archivo, sans-serif" }}>
              Scopul principal nu este RCA-ul.
            </p>
            <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Scopul principal este ca, pentru anumite mașini, costul anual total să fie mai mic, deoarece în Cehia nu există impozit anual pe capacitatea cilindrică.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function PeScurt() {
  const summary = [
    "RCA-ul rămâne obligatoriu",
    "RCA-ul se plătește separat",
    "RCA-ul nu este inclus în prețul înmatriculării",
    "nu este obligatoriu să faceți RCA-ul prin noi",
    "vă putem ajuta cu oferta de RCA, dacă doriți",
    "RCA-ul se reînnoiește anual",
    "înainte de expirare, vă putem trimite o nouă ofertă",
    "se poate analiza separat și varianta Full Casco",
    "nu există impozit anual pe capacitatea cilindrică",
    "costul anual poate fi mai mic decât în România",
    "fiecare mașină se verifică separat",
    "nu orice mașină merită înmatriculată în Cehia",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Rezumat</SectionLabel>
      <SectionHeading>Pe scurt, după înmatricularea în Cehia</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-8">
          {summary.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                {item}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-5">
          <p className="text-sm text-blue-900 font-semibold leading-relaxed text-center" style={{ fontFamily: "Inter, sans-serif" }}>
            Pentru o estimare corectă, trebuie să verificăm actele mașinii înainte de orice confirmare.
          </p>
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

export default function RCA() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Hero />
        <RCAObligatoriu />
        <ImportantDeInteles />
        <DeceAlegClienti />
        <CumSeCalculeazaRCA />
        <RCANuEsteInclus />
        <RCAPrinICGSauAltBroker />
        <ReinoireaRCA />
        <FullCasco />
        <NuPreluamOriceMasina />
        <PeScurt />
        <WhatsAppCTA />
      </main>
    </div>
  );
}
