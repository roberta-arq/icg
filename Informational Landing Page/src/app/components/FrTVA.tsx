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
          <text x="30" y="14" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="700">FACTURE</text>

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
          <text x="130" y="16" textAnchor="end" fontSize="10" fill="#92400E" fontWeight="700">Vérifié ✓</text>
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

        {/* Documents badge */}
        <rect x="122" y="0" width="90" height="24" rx="12" fill="white" stroke="#F59E0B" strokeWidth="1.5" />
        <rect x="124" y="2" width="86" height="20" rx="10" fill="#FEF3C7" />
        <text x="167" y="16" textAnchor="middle" fontSize="9" fill="#92400E" fontWeight="700">Documents</text>
      </g>

      {/* Badges - bottom right */}
      <g transform="translate(185, 215)">
        {/* Vérifié badge */}
        <rect x="0" y="0" width="70" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="2" y="2" width="66" height="20" rx="10" fill="#ECFDF5" />
        <text x="35" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">Vérifié</text>

        {/* Conforme badge */}
        <rect x="78" y="0" width="74" height="24" rx="12" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <rect x="80" y="2" width="70" height="20" rx="10" fill="#ECFDF5" />
        <text x="115" y="16" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="700">Conforme</text>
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
              TVA et aspects fiscaux pour{" "}
              <span className="relative inline-block">
                <span className="relative z-10">l'immatriculation</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Pour certains véhicules et situations administratives, la vérification des documents fiscaux et de la TVA représente une étape importante de la procédure. Chaque dossier est analysé individuellement sur la base des documents réels.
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

function BeforePurchase() {
  const checklistItems = [
    "Confirmation du remboursement de la TVA",
    "Confirmation des documents nécessaires",
    "Confirmation des conditions du concessionnaire",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Vérification</SectionLabel>
      <SectionHeading>Première étape: confirmation de la politique de TVA du concessionnaire</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 md:p-8 mb-8">
          <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
            Avant toute procédure, il faut confirmer directement avec le concessionnaire en Allemagne s'il accepte le remboursement de la TVA dans le cas où le véhicule est acheté par une société et ensuite immatriculé en République Tchèque.
          </p>
          <p className="text-base text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
            En pratique, la majorité des concessionnaires facturent initialement le véhicule TVA incluse. Le remboursement de la TVA peut être possible ultérieurement, après présentation des documents confirmant l'immatriculation dans un autre État membre de l'Union Européenne.
          </p>
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              <strong className="font-bold">Important:</strong> chaque concessionnaire applique ses propres procédures internes. Pour cette raison, la confirmation doit être obtenue avant l'achat.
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
      <SectionLabel>Structure administrative</SectionLabel>
      <SectionHeading>Propriétaire vs Opérateur Administratif</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        {/* Owner card */}
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Propriétaire
              </h3>
            </div>
          </div>

          <ul className="space-y-3 flex-1">
            {[
              "La société acheteuse reste propriétaire du véhicule",
              "Le droit de propriété n'est pas transféré",
              "Le véhicule reste dans le patrimoine de la société",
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
                Opérateur administratif
              </h3>
            </div>
          </div>

          <ul className="space-y-3 flex-1">
            {[
              "L'entité tchèque peut avoir un rôle administratif",
              "Gestion des procédures d'immatriculation",
              "Assistance pour les documents et la correspondance administrative",
              "Sans droit de propriété sur le véhicule",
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
          Cette structure administrative permet de séparer la propriété de la gestion procédurale du véhicule, conformément au cadre légal applicable en République Tchèque.
        </p>
      </div>
    </section>
  );
}

function RequiredDocuments() {
  const docs = [
    { icon: <FileText className="w-5 h-5" />, title: "Extrait actualisé du Registre du Commerce" },
    { icon: <Languages className="w-5 h-5" />, title: "Traduction officielle en langue tchèque" },
    { icon: <Building2 className="w-5 h-5" />, title: "Procuration signée par le gérant de la société" },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Documentation</SectionLabel>
      <SectionHeading>Documents nécessaires pour la procédure</SectionHeading>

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
              Si la société compte plusieurs gérants, il convient de vérifier le mode de représentation de l'entreprise. Dans certains cas, la signature de tous les gérants ayant droit de représentation peut être nécessaire.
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
      <SectionLabel>Coûts</SectionLabel>
      <SectionHeading>Coûts administratifs supplémentaires</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <Card className="p-7 md:p-8 flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
              <Languages className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Traductions officielles
              </h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Les documents de la société doivent être traduits officiellement en langue tchèque avant le dépôt du dossier.
          </p>
        </Card>

        <Card className="p-7 md:p-8 flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Vérification des documents
              </h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            La structure de représentation de la société et les documents de la société sont analysés avant le début de la procédure.
          </p>
        </Card>
      </div>

      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-xl px-5 py-4 shadow-sm">
        <FileText className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          Les coûts des traductions officielles varient en fonction du volume des documents.
        </p>
      </div>
    </section>
  );
}

function NewVehicleRules() {
  return (
    <section className="mb-8">
      <SectionLabel>Attention</SectionLabel>
      <SectionHeading>Règles spéciales pour les véhicules considérés comme neufs</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-6 md:p-8 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <p className="text-base text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Conformément à la législation européenne concernant la TVA, un véhicule est considéré comme <strong className="font-bold">neuf</strong> s'il remplit au moins l'une des conditions suivantes:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white border-2 border-amber-400 rounded-xl p-5 text-center">
              <p className="text-3xl font-black text-amber-600 mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                &lt; 6 mois
              </p>
              <p className="text-sm text-amber-900 font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
                depuis la première immatriculation
              </p>
            </div>

            <div className="bg-white border-2 border-amber-400 rounded-xl p-5 text-center">
              <p className="text-3xl font-black text-amber-600 mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                &lt; 6.000 km
              </p>
              <p className="text-sm text-amber-900 font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
                kilomètres parcourus
              </p>
            </div>
          </div>

          <div className="bg-amber-100 border border-amber-300 rounded-xl p-4">
            <p className="text-sm text-amber-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              <strong className="font-bold">Important:</strong> un véhicule peut avoir quelques années d'ancienneté, mais s'il a moins de 6.000 km, il peut toujours être considéré comme véhicule neuf d'un point de vue fiscal.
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
      <SectionHeading>Où la TVA est-elle payée pour un véhicule neuf ?</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              <Car className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Véhicule d'occasion
              </h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            La TVA est gérée selon les conditions commerciales applicables à la transaction et la politique du concessionnaire.
          </p>
        </Card>

        <Card className="p-7 md:p-8 flex flex-col gap-5 border-2 border-amber-300 bg-amber-50/30">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                Véhicule neuf
              </h3>
            </div>
          </div>
          <p className="text-sm text-foreground leading-relaxed font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
            La TVA doit être acquittée dans l'État où le véhicule sera immatriculé.
          </p>
        </Card>
      </div>

      <div className="bg-amber-50 border-2 border-amber-300 rounded-xl px-6 py-5">
        <p className="text-base text-amber-900 leading-relaxed font-semibold text-center" style={{ fontFamily: "Inter, sans-serif" }}>
          Si le véhicule doit être immatriculé en République Tchèque, la TVA doit être traitée conformément aux règles fiscales applicables en Tchéquie.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: "Puis-je effectuer la procédure d'immatriculation en Tchéquie si je suis non-résident ?",
      answer: "Oui, la procédure peut être réalisée légalement également pour des personnes non-résidentes en Tchéquie, à condition qu'une structure administrative conforme existe. ICG offre un soutien administratif dans le cadre légal applicable.",
    },
    {
      question: "La société ICG devient-elle propriétaire du véhicule ?",
      answer: "Non. ICG - International Capital Group s.r.o. ne devient pas propriétaire du véhicule. Le rôle de la société est administratif, conformément à la structure légale applicable. Le client reste propriétaire du véhicule, et le droit de propriété n'est pas transféré à la société.",
    },
    {
      question: "Que signifie le rôle d'opérateur administratif ?",
      answer: "L'opérateur administratif a un rôle d'utilisation et d'administration du véhicule dans le cadre de la structure administrative, mais n'a pas de droit de propriété sur le véhicule. Cette structure permet de séparer la propriété de la gestion procédurale.",
    },
    {
      question: "Travaillez-vous avec des documents faux ou incomplets ?",
      answer: "Non. Nous ne travaillons pas avec des documents faux, incomplets ou des procédures non conformes. Nous travaillons uniquement avec des documents réels, des actes originaux complets et une vérification VIN selon les règles légales.",
    },
    {
      question: "Quels types de véhicules peuvent être immatriculés ?",
      answer: "Nous travaillons uniquement avec des véhicules disposant d'une documentation complète et d'une situation claire et vérifiable. Chaque dossier est analysé individuellement pour déterminer si la procédure peut être démarrée légalement et correctement.",
    },
    {
      question: "Comment puis-je vérifier si mon dossier peut être accepté ?",
      answer: "Envoyez-nous les documents principaux du véhicule sur WhatsApp. Nous analysons chaque dossier individuellement et vous confirmons si la procédure peut être démarrée légalement. La vérification initiale est gratuite.",
    },
  ];

  return (
    <section className="mb-8">
      <Card className="p-7 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8" style={{ fontFamily: "Archivo, sans-serif" }}>
          Questions fréquentes
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-black/5 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null: index)}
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
                  className={`w-5 h-5 shrink-0 text-accent transition-transform ${openIndex === index ? "rotate-180": ""}`}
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

          <div className="flex items-center justify-center gap-6 pt-6 border-t border-black/5">
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs font-medium text-slate-600" style={{ fontFamily: "Inter, sans-serif" }}>
                Documents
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
                Analyse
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
                Réponse
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function FrTVA() {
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
