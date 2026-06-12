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
        <text x="150" y="32" textAnchor="middle" fontSize="12" fill="#64748B" fontWeight="700" letterSpacing="0.5">COMPARAISON COÛTS RCA</text>

        {/* Romania section - symmetrical layout */}
        <g transform="translate(30, 50)">
          <text x="0" y="0" fontSize="10" fill="#64748B" fontWeight="600">🇷🇴 Roumanie</text>
          <rect x="0" y="8" width="240" height="18" rx="9" fill="#FEE2E2" />
          <rect x="0" y="8" width="197" height="18" rx="9" fill="#EF4444" />
          <text x="230" y="20" textAnchor="end" fontSize="11" fill="#1B2B4B" fontWeight="700">~3.400 RON</text>
        </g>

        {/* Czech section - symmetrical layout */}
        <g transform="translate(30, 88)">
          <text x="0" y="0" fontSize="10" fill="#64748B" fontWeight="600">🇨🇿 Tchéquie</text>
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

        {/* Protection badge */}
        <rect x="58" y="0" width="78" height="24" rx="12" fill="white" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="60" y="2" width="74" height="20" rx="10" fill="#EFF6FF" />
        <text x="97" y="16" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">Protection</text>

        {/* Assurance badge */}
        <rect x="144" y="0" width="78" height="24" rx="12" fill="white" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="146" y="2" width="74" height="20" rx="10" fill="#EFF6FF" />
        <text x="183" y="16" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">Assurance</text>
      </g>

      {/* Badges - bottom right */}
      <g transform="translate(195, 215)">
        {/* CZ badge */}
        <rect x="0" y="0" width="45" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="2" y="2" width="41" height="20" rx="10" fill="#ECFDF5" />
        <text x="22.5" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">CZ</text>

        {/* Vérifié badge */}
        <rect x="53" y="0" width="70" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="55" y="2" width="66" height="20" rx="10" fill="#ECFDF5" />
        <text x="88" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">Vérifié</text>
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
              RCA en Tchéquie pour véhicules{" "}
              <span className="relative inline-block">
                <span className="relative z-10">immatriculés CZ</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              L'assurance RCA est obligatoire pour tout véhicule circulant sur la voie publique. Pour les véhicules immatriculés en Tchéquie, l'assurance est calculée individuellement, en fonction du véhicule, des données saisies dans le système et de l'offre de l'assureur.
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
                { icon: <CheckCircle className="w-3 h-3 text-emerald-600" />, label: "100% légal" },
                { icon: <Globe className="w-3 h-3 text-accent" />, label: "UE & Hors-UE" },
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
      title: "Assurance obligatoire",
      text: "Tout véhicule circulant sur la voie publique doit disposer d'un RCA valide.",
    },
    {
      title: "Quel que soit le pays d'immatriculation",
      text: "L'obligation existe que le véhicule soit immatriculé en Roumanie, en Tchéquie ou dans un autre État.",
    },
    {
      title: "Validité permanente",
      text: "Le véhicule doit rester assuré aussi longtemps qu'il circule sur la voie publique.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Obligatoire</SectionLabel>
      <SectionHeading>L'assurance RCA doit toujours être souscrite</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          L'assurance RCA est obligatoire pour tout véhicule circulant sur la voie publique. Peu importe si le véhicule est immatriculé en Roumanie, en Tchéquie ou dans un autre pays. Si le véhicule circule, il doit disposer d'une assurance valide.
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
      <SectionLabel>Clarification</SectionLabel>
      <SectionHeading>Ce n'est pas un service pour éviter l'assurance</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
            <Info className="w-6 h-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Nous n'offrons pas ce service pour vous permettre d'éviter l'assurance. L'assurance RCA doit toujours être souscrite.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              De même, nous ne recommandons pas l'immatriculation du véhicule en Tchéquie uniquement parce que l'assurance peut être moins chère.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Il est vrai que, dans de nombreux cas, le RCA en Tchéquie peut être plus avantageux qu'en Roumanie. Mais ce n'est pas la raison principale.
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="text-sm font-bold text-amber-900" style={{ fontFamily: "Archivo, sans-serif" }}>
                Le RCA ne s'évite pas
              </p>
              <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                La raison principale est qu'en Tchéquie il n'existe pas de taxe automobile annuelle calculée sur la cylindrée, comme c'est le cas en Roumanie.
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
    "voitures premium",
    "SUV coûteux",
    "gros moteurs",
    "V6",
    "V8",
    "V10",
    "W12",
    "véhicules dont la taxe annuelle en Roumanie est très élevée",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Raison principale</SectionLabel>
      <SectionHeading>Pourquoi les clients choisissent-ils l'immatriculation en Tchéquie ?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          En Roumanie, si vous avez un gros moteur, vous pouvez payer annuellement une taxe très élevée uniquement pour la cylindrée. En Tchéquie, cette taxe annuelle sur la cylindrée n'existe pas.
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
            L'objectif principal est de réduire le coût annuel total pour certains véhicules, et non d'éviter le RCA.
          </p>
        </div>
      </Card>
    </section>
  );
}

function CumSeCalculeazaRCA() {
  const factors = [
    "marque du véhicule",
    "modèle du véhicule",
    "motorisation",
    "puissance",
    "valeur du véhicule",
    "kilométrage",
    "données saisies dans le système",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Calcul RCA</SectionLabel>
      <SectionHeading>Comment le RCA est-il calculé ?</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Le RCA est calculé séparément pour chaque véhicule. Le prix dépend des données du véhicule et des informations saisies dans le système.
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
              Nous ne pouvons pas indiquer un prix exact sans vérifier les documents du véhicule.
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
      title: "Non inclus dans le prix",
      text: "Le RCA est un coût distinct de la procédure d'immatriculation.",
    },
    {
      title: "L'offre est vérifiée au préalable",
      text: "L'offre d'assurance est confirmée avant la finalisation de la procédure, en fonction des données réelles du véhicule.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Coût séparé</SectionLabel>
      <SectionHeading>Le RCA est payé séparément</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          L'assurance RCA est payée séparément. Le RCA n'est pas inclus dans le prix de l'immatriculation du véhicule en Tchéquie.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Avant l'immatriculation du véhicule en Tchéquie, l'offre d'assurance disponible est vérifiée.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {cards.map((card, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                {i === 0 ? <CreditCard className="w-5 h-5 text-accent" />: <CheckCircle className="w-5 h-5 text-accent" />}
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
            Si vous le souhaitez, nous pouvons vous transmettre l'offre de RCA, et le paiement peut être effectué en ligne, directement sur le site de l'assureur.
          </p>
        </div>
      </Card>
    </section>
  );
}

function RCAPrinICGSauAltBroker() {
  const options = [
    {
      title: "Via ICG",
      text: "Nous pouvons vous aider avec l'offre de RCA, si vous souhaitez un accompagnement direct.",
      icon: <Shield className="w-5 h-5" />,
    },
    {
      title: "Directement en ligne",
      text: "Le client peut souscrire le RCA directement en ligne, via une option valide.",
      icon: <Globe className="w-5 h-5" />,
    },
    {
      title: "Via un autre courtier",
      text: "L'assurance peut également être souscrite via un autre courtier ou assureur accepté.",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      title: "Important",
      text: "Le véhicule doit disposer d'un RCA valide avant la finalisation de l'immatriculation.",
      icon: <AlertTriangle className="w-5 h-5" />,
      isHighlight: true,
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Optionnel</SectionLabel>
      <SectionHeading>Il n'est pas obligatoire de souscrire le RCA via nous</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Il n'y a aucune obligation de souscrire l'assurance RCA par notre intermédiaire.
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
                option.isHighlight ? "bg-amber-100 text-amber-600": "bg-blue-50 text-accent"
              }`}>
                {option.icon}
              </div>
              <h3 className="text-sm font-bold text-primary mb-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                {option.title}
              </h3>
              <p className={`text-sm leading-relaxed ${option.isHighlight ? "text-amber-900": "text-muted-foreground"}`} style={{ fontFamily: "Inter, sans-serif" }}>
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
    "RCA actif",
    "Approche de l'expiration",
    "Nouvelle offre, si souhaité",
    "Renouvellement sans interruption",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Annuel</SectionLabel>
      <SectionHeading>Renouvellement du RCA</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Le RCA se renouvelle chaque année.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Avant l'expiration de l'assurance, nous pouvons vous transmettre une nouvelle offre pour l'année suivante, afin que le véhicule reste assuré sans interruption.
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
            Cette assistance est optionnelle. Si vous souhaitez vous occuper vous-même du renouvellement du RCA, vous pouvez le faire.
          </p>
        </div>
      </Card>
    </section>
  );
}

function FullCasco() {
  const vehicles = [
    "voitures coûteuses",
    "voitures premium",
    "SUV de grande valeur",
    "supercars",
    "véhicules dont le propriétaire souhaite une protection supplémentaire",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Optionnel</SectionLabel>
      <SectionHeading>Full Casco, sur demande</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Séparément, sur demande, la variante d'assurance Full Casco peut également être analysée. Le Full Casco n'est pas obligatoire.
        </p>

        <p className="text-sm font-semibold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
          Peut être utile notamment pour:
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
            Le prix du Full Casco est calculé séparément et dépend du véhicule, de sa valeur, des conditions et de l'offre de l'assureur.
          </p>
        </div>
      </Card>
    </section>
  );
}

function NuPreluamOriceMasina() {
  const potrivit = [
    "voitures premium",
    "gros moteurs",
    "véhicules à taxe annuelle élevée en Roumanie",
  ];

  const nuEste = [
    "voitures bon marché",
    "cas où l'on recherche uniquement le RCA le moins cher",
    "dossiers sans justification réelle liée au coût annuel total",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Sélection des dossiers</SectionLabel>
      <SectionHeading>Tous les véhicules ne méritent pas d'être immatriculés en Tchéquie</SectionHeading>

      <Card className="p-7 md:p-10 border-2 border-amber-200">
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Notre service est destiné principalement aux voitures coûteuses et aux véhicules à gros moteur.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Nous ne recommandons pas l'immatriculation en Tchéquie pour des voitures bon marché, uniquement pour obtenir une assurance moins chère.
        </p>
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Si quelqu'un nous contacte uniquement pour obtenir le RCA le moins cher, sans avoir un véhicule pour lequel la taxe annuelle représente un vrai problème, il est possible que nous ne prenions pas en charge le dossier.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Adapté pour */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <h3 className="text-sm font-bold text-emerald-900 mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <CheckCircle className="w-4 h-4" />
              Adapté pour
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

          {/* Non adapté pour */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h3 className="text-sm font-bold text-amber-900 mb-4 flex items-center gap-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              <X className="w-4 h-4" />
              Non adapté pour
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
              L'objectif principal n'est pas le RCA.
            </p>
            <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              L'objectif principal est que, pour certains véhicules, le coût annuel total soit moins élevé, car en Tchéquie il n'existe pas de taxe annuelle sur la cylindrée.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function PeScurt() {
  const summary = [
    "le RCA reste obligatoire",
    "le RCA est payé séparément",
    "le RCA n'est pas inclus dans le prix de l'immatriculation",
    "il n'est pas obligatoire de souscrire le RCA via nous",
    "nous pouvons vous aider avec l'offre de RCA, si vous le souhaitez",
    "le RCA se renouvelle chaque année",
    "avant l'expiration, nous pouvons vous envoyer une nouvelle offre",
    "la variante Full Casco peut également être analysée séparément",
    "il n'existe pas de taxe annuelle sur la cylindrée",
    "le coût annuel peut être inférieur à celui de la Roumanie",
    "chaque véhicule est vérifié séparément",
    "tous les véhicules ne méritent pas d'être immatriculés en Tchéquie",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Résumé</SectionLabel>
      <SectionHeading>En bref, après l'immatriculation en Tchéquie</SectionHeading>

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
            Pour une estimation correcte, nous devons vérifier les documents du véhicule avant toute confirmation.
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
              Vous avez un dossier à vérifier ?
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed mb-7 max-w-xl mx-auto" style={{ fontFamily: "Inter, sans-serif" }}>
              Envoyez-nous les documents principaux du véhicule, et nous analysons si la procédure peut être démarrée légalement et correctement.
            </p>

            <a
              href="https://wa.me/40757237562"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-sm"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <MessageCircle className="w-4 h-4" />
              Vérifiez votre dossier sur WhatsApp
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

export default function FrRCAPage() {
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
