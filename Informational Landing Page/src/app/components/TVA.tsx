import React from "react";
import { Car, Globe, CheckCircle, AlertTriangle, FileText, Building2, Languages, Shield, MessageCircle } from "lucide-react";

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
      {/* Main focus: Official fiscal document card - center */}
      <g transform="translate(70, 40)">
        {/* Card shadow */}
        <rect x="4" y="4" width="200" height="160" rx="14" fill="#1B2B4B" opacity="0.05" />
        {/* Card */}
        <rect x="0" y="0" width="200" height="160" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="3" />
        <rect x="6" y="6" width="188" height="148" rx="10" fill="#F8FAFC" />

        {/* Document header */}
        <text x="100" y="28" textAnchor="middle" fontSize="11" fill="#64748B" fontWeight="700" letterSpacing="0.5">DOCUMENT FISCAL</text>
        <rect x="30" y="35" width="140" height="1" fill="#E2E8F0" />

        {/* Invoice details */}
        <g transform="translate(30, 50)">
          <rect x="0" y="0" width="60" height="20" rx="6" fill="#EFF6FF" />
          <text x="30" y="14" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">FACTURĂ</text>

          <rect x="70" y="0" width="70" height="20" rx="6" fill="#EFF6FF" />
          <text x="105" y="14" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">Nr. 2024/123</text>
        </g>

        {/* Document lines */}
        <g transform="translate(30, 80)">
          <rect x="0" y="0" width="100" height="3" rx="1.5" fill="#CBD5E1" />
          <rect x="0" y="10" width="80" height="3" rx="1.5" fill="#CBD5E1" />
          <rect x="0" y="20" width="90" height="3" rx="1.5" fill="#CBD5E1" />
          <rect x="0" y="30" width="75" height="3" rx="1.5" fill="#CBD5E1" />
        </g>

        {/* TVA section highlighted */}
        <g transform="translate(30, 120)">
          <rect x="0" y="0" width="140" height="24" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="10" y="16" fontSize="9" fill="#92400E" fontWeight="600">TVA:</text>
          <text x="130" y="16" textAnchor="end" fontSize="10" fill="#92400E" fontWeight="700">Verificat ✓</text>
        </g>
      </g>

      {/* Czech license plate - bottom left */}
      <g transform="translate(20, 170)">
        {/* Card */}
        <rect x="0" y="0" width="110" height="65" rx="10" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="4" y="4" width="102" height="57" rx="8" fill="#DBEAFE" />

        {/* License plate */}
        <rect x="12" y="18" width="86" height="30" rx="4" fill="white" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="14" y="20" width="18" height="26" rx="2" fill="#2563EB" />
        <text x="23" y="36" textAnchor="middle" fontSize="10" fill="white" fontWeight="800">CZ</text>
        <text x="58" y="36" textAnchor="middle" fontSize="12" fill="#1B2B4B" fontWeight="800">1A2 3456</text>
      </g>

      {/* Badges - top, arranged horizontally */}
      <g transform="translate(20, 5)">
        {/* TVA badge */}
        <rect x="0" y="0" width="48" height="24" rx="12" fill="white" stroke="#F59E0B" strokeWidth="1.5" />
        <rect x="2" y="2" width="44" height="20" rx="10" fill="#FEF3C7" />
        <text x="24" y="16" textAnchor="middle" fontSize="9" fill="#92400E" fontWeight="700">TVA</text>

        {/* Fiscal badge */}
        <rect x="56" y="0" width="58" height="24" rx="12" fill="white" stroke="#F59E0B" strokeWidth="1.5" />
        <rect x="58" y="2" width="54" height="20" rx="10" fill="#FEF3C7" />
        <text x="85" y="16" textAnchor="middle" fontSize="9" fill="#92400E" fontWeight="700">Fiscal</text>

        {/* Documente badge */}
        <rect x="122" y="0" width="82" height="24" rx="12" fill="white" stroke="#F59E0B" strokeWidth="1.5" />
        <rect x="124" y="2" width="78" height="20" rx="10" fill="#FEF3C7" />
        <text x="163" y="16" textAnchor="middle" fontSize="9" fill="#92400E" fontWeight="700">Documente</text>
      </g>

      {/* Badges - bottom right */}
      <g transform="translate(185, 215)">
        {/* Verificat badge */}
        <rect x="0" y="0" width="70" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="2" y="2" width="66" height="20" rx="10" fill="#ECFDF5" />
        <text x="35" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">Verificat</text>

        {/* Conform badge */}
        <rect x="78" y="0" width="70" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="80" y="2" width="66" height="20" rx="10" fill="#ECFDF5" />
        <text x="113" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">Conform</text>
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
              TVA și aspecte fiscale pentru{" "}
              <span className="relative inline-block">
                <span className="relative z-10">înmatriculare</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Pentru anumite vehicule și situații administrative, verificarea documentelor fiscale și a TVA-ului reprezintă o etapă importantă a procedurii. Fiecare dosar este analizat individual pe baza documentelor reale.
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

function BeforePurchase() {
  const checklistItems = [
    "Confirmarea rambursării TVA-ului",
    "Confirmarea documentelor necesare",
    "Confirmarea condițiilor dealerului",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Verificare</SectionLabel>
      <SectionHeading>Primul pas: confirmarea politicii de TVA a dealerului</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 md:p-8 mb-8">
          <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
            Înainte de orice procedură, trebuie confirmat direct cu dealerul din Germania dacă acceptă rambursarea TVA-ului în situația în care vehiculul este cumpărat pe firmă și ulterior este înmatriculat în Republica Cehă.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
            În practică, majoritatea dealerilor facturează inițial vehiculul cu TVA inclus. Rambursarea TVA-ului poate fi posibilă ulterior, după prezentarea documentelor care confirmă înmatricularea într-un alt stat membru al Uniunii Europene.
          </p>
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              <strong className="font-bold">Important:</strong> fiecare dealer aplică propriile proceduri interne. Din acest motiv, confirmarea trebuie obținută înainte de achiziție.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {checklistItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="text-base font-medium text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function OwnerVsOperator() {
  return (
    <section className="mb-8">
      <SectionLabel>Structură administrativă</SectionLabel>
      <SectionHeading>Proprietar vs Operator Administrativ</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        {/* Owner card */}
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Proprietar
              </h3>
            </div>
          </div>

          <ul className="space-y-3 flex-1">
            {[
              "Firma cumpărătoare rămâne proprietarul vehiculului",
              "Dreptul de proprietate nu se transferă",
              "Vehiculul rămâne în patrimoniul companiei",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Operator card */}
        <Card className="p-7 md:p-8 flex flex-col gap-5 border-2 border-blue-200">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Operator administrativ
              </h3>
            </div>
          </div>

          <ul className="space-y-3 flex-1">
            {[
              "Entitatea cehă poate avea rol administrativ",
              "Gestionarea procedurilor de înmatriculare",
              "Suport pentru documente și corespondență administrativă",
              "Fără drept de proprietate asupra vehiculului",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-xl px-5 py-4 shadow-sm">
        <FileText className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          Această structură administrativă permite separarea proprietății de administrarea procedurală a vehiculului, conform cadrului legal aplicabil în Republica Cehă.
        </p>
      </div>
    </section>
  );
}

function RequiredDocuments() {
  const docs = [
    { icon: <FileText className="w-5 h-5" />, title: "Extras actualizat din Registrul Comerțului" },
    { icon: <Languages className="w-5 h-5" />, title: "Traducere autorizată în limba cehă" },
    { icon: <Building2 className="w-5 h-5" />, title: "Procură semnată de administratorul societății" },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Documentație</SectionLabel>
      <SectionHeading>Documente necesare pentru procedură</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {docs.map((doc, i) => (
            <div key={i} className="flex flex-col gap-4 bg-slate-50 border border-slate-200 rounded-xl p-5">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-300 flex items-center justify-center text-accent">
                {doc.icon}
              </div>
              <p className="text-sm font-semibold text-primary leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                {doc.title}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Dacă societatea are mai mulți administratori, trebuie verificat modul de reprezentare al companiei. În anumite situații poate fi necesară semnătura tuturor administratorilor care au drept de reprezentare.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function AdditionalCosts() {
  return (
    <section className="mb-8">
      <SectionLabel>Costuri</SectionLabel>
      <SectionHeading>Costuri administrative suplimentare</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <Card className="p-7 md:p-8 flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
              <Languages className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Traduceri autorizate
              </h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Documentele firmei trebuie traduse oficial în limba cehă înainte de depunerea dosarului.
          </p>
        </Card>

        <Card className="p-7 md:p-8 flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Verificarea documentelor
              </h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Structura de reprezentare a companiei și documentele societății sunt analizate înainte de începerea procedurii.
          </p>
        </Card>
      </div>

      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-xl px-5 py-4 shadow-sm">
        <FileText className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          Costurile pentru traducerile autorizate diferă în funcție de volumul documentelor.
        </p>
      </div>
    </section>
  );
}

function NewVehicleRules() {
  return (
    <section className="mb-8">
      <SectionLabel>Atenție</SectionLabel>
      <SectionHeading>Reguli speciale pentru vehiculele considerate noi</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-6 md:p-8 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <p className="text-base text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Conform legislației europene privind TVA-ul, un vehicul este considerat <strong className="font-bold">nou</strong> dacă îndeplinește cel puțin una dintre condițiile de mai jos:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white border-2 border-amber-400 rounded-xl p-5 text-center">
              <p className="text-3xl font-black text-amber-600 mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                &lt; 6 luni
              </p>
              <p className="text-sm text-amber-900 font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
                de la prima înmatriculare
              </p>
            </div>

            <div className="bg-white border-2 border-amber-400 rounded-xl p-5 text-center">
              <p className="text-3xl font-black text-amber-600 mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                &lt; 6.000 km
              </p>
              <p className="text-sm text-amber-900 font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
                kilometri parcurși
              </p>
            </div>
          </div>

          <div className="bg-amber-100 border border-amber-300 rounded-xl p-4">
            <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              <strong className="font-bold">Important:</strong> Un vehicul poate avea chiar și câțiva ani vechime, însă dacă are sub 6.000 km, poate fi considerat în continuare vehicul nou din punct de vedere fiscal.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function VATPayment() {
  return (
    <section className="mb-8">
      <SectionLabel>TVA</SectionLabel>
      <SectionHeading>Unde se plătește TVA-ul pentru un vehicul nou?</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              <Car className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Vehicul uzat
              </h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            TVA-ul este gestionat conform condițiilor comerciale aplicabile tranzacției și politicii dealerului.
          </p>
        </Card>

        <Card className="p-7 md:p-8 flex flex-col gap-5 border-2 border-amber-300 bg-amber-50/30">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Vehicul nou
              </h3>
            </div>
          </div>
          <p className="text-sm text-foreground leading-relaxed font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
            TVA-ul trebuie achitat în statul unde vehiculul va fi înmatriculat.
          </p>
        </Card>
      </div>

      <div className="bg-amber-50 border-2 border-amber-300 rounded-xl px-6 py-5">
        <p className="text-base text-amber-900 leading-relaxed font-semibold text-center" style={{ fontFamily: "Inter, sans-serif" }}>
          Dacă vehiculul urmează să fie înmatriculat în Republica Cehă, TVA-ul trebuie tratat conform regulilor fiscale aplicabile în Cehia.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: "Pot face procedura de înmatriculare în Cehia dacă nu sunt rezident?",
      answer: "Da, procedura poate fi realizată legal și pentru persoane care nu sunt rezidente în Cehia, atât timp cât există o structură administrativă conformă. ICG oferă suport administrativ în baza cadrului legal aplicabil.",
    },
    {
      question: "Devine firma ICG proprietarul mașinii?",
      answer: "Nu. ICG - International Capital Group s.r.o. nu devine proprietarul vehiculului. Rolul firmei este administrativ, conform structurii legale aplicabile. Clientul rămâne proprietarul mașinii, iar dreptul de proprietate nu se transferă către firmă.",
    },
    {
      question: "Ce înseamnă rolul de operator administrativ?",
      answer: "Operatorul administrativ are rol de utilizare și administrare a vehiculului în cadrul structurii administrative, dar nu are drept de proprietate asupra mașinii. Această structură permite separarea proprietății de administrarea procedurală.",
    },
    {
      question: "Lucrați cu documente false sau incomplete?",
      answer: "Nu. Nu lucrăm cu documente false, incomplete sau proceduri neconforme. Lucrăm doar cu documente reale, acte originale complete și verificare VIN conform regulilor legale.",
    },
    {
      question: "Ce fel de vehicule pot fi înmatriculate?",
      answer: "Lucrăm doar cu vehicule care au documentație completă și o situație clară și verificabilă. Fiecare dosar este analizat individual pentru a stabili dacă procedura poate fi începută legal și corect.",
    },
    {
      question: "Cum pot verifica dacă dosarul meu poate fi acceptat?",
      answer: "Trimite-ne documentele principale ale vehiculului pe WhatsApp. Analizăm fiecare dosar individual și îți confirmăm dacă procedura poate fi începută legal. Verificarea inițială este gratuită.",
    },
  ];

  return (
    <section className="mb-8">
      <Card className="p-7 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8" style={{ fontFamily: "Archivo, sans-serif" }}>
          Întrebări frecvente
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-black/5 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="text-base font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {faq.question}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-5 h-5 shrink-0 text-accent transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 pt-1">
                  <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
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

          <div className="flex items-center justify-center gap-6 pt-6 border-t border-black/5">
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs font-medium text-slate-600" style={{ fontFamily: "Inter, sans-serif" }}>
                Documente
              </span>
            </div>

            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-400" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>

            <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-blue-300 flex items-center justify-center">
                <Shield className="w-4 h-4 text-accent" />
              </div>
              <span className="text-xs font-medium text-blue-700" style={{ fontFamily: "Inter, sans-serif" }}>
                Analiză
              </span>
            </div>

            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-400" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>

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

export default function TVA() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Hero />
        <BeforePurchase />
        <OwnerVsOperator />
        <RequiredDocuments />
        <AdditionalCosts />
        <NewVehicleRules />
        <VATPayment />
        <FAQ />
        <WhatsAppCTA />

        {/* Footer */}
        <footer className="mt-4 pb-8 text-center">
          <p className="text-xs text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
            © 2026 International Capital Group
          </p>
        </footer>
      </main>
    </div>
  );
}
