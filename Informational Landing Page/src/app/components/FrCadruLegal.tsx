import React from "react";
import { CheckCircle, AlertTriangle, Info, FileText, Scale, Shield, User, Briefcase, Check, X, XCircle, MessageCircle } from "lucide-react";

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

function CheckItem({ children, variant = "success" }: { children: React.ReactNode; variant?: "success" | "warning" | "neutral" }) {
  const colors = {
    success: "text-emerald-600",
    warning: "text-amber-500",
    neutral: "text-accent",
  };
  const icons = {
    success: <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${colors.success}`} />,
    warning: <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${colors.warning}`} />,
    neutral: <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${colors.neutral}`} />,
  };
  return (
    <li className="flex items-start gap-3 text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
      {icons[variant]}
      <span>{children}</span>
    </li>
  );
}

function WarningBox({ children, title, type = "info" }: { children: React.ReactNode; title?: string; type?: "warning" | "info" | "danger" }) {
  const styles = {
    warning: { bg: "bg-amber-50 border-amber-200", icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />, title: "text-amber-800", body: "text-amber-700" },
    info: { bg: "bg-blue-50 border-blue-200", icon: <Info className="w-5 h-5 text-blue-500 shrink-0" />, title: "text-blue-800", body: "text-blue-700" },
    danger: { bg: "bg-red-50 border-red-200", icon: <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />, title: "text-red-800", body: "text-red-700" },
  };
  const s = styles[type];
  return (
    <div className={`rounded-xl border p-4 ${s.bg}`}>
      <div className="flex items-start gap-3">
        {s.icon}
        <div className="flex-1">
          {title && <p className={`font-semibold text-sm mb-1 ${s.title}`} style={{ fontFamily: "Archivo, sans-serif" }}>{title}</p>}
          <div className={`text-sm leading-relaxed ${s.body}`} style={{ fontFamily: "Inter, sans-serif" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

// ─── Hero Illustration ────────────────────────────────────────────────────────

function LegalHeroIllustration() {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center">
      {/* Floating badges - top right */}
      <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-10">
        <div className="bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-bold text-emerald-700" style={{ fontFamily: "Archivo, sans-serif" }}>
            100% légal
          </span>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-full px-4 py-2 shadow-sm">
          <span className="text-xs font-bold text-blue-700" style={{ fontFamily: "Archivo, sans-serif" }}>
            Non-résidents
          </span>
        </div>
      </div>

      <svg viewBox="0 0 380 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Vehicle - centered */}
        <g transform="translate(90, 200)">
          {/* Car body */}
          <rect x="0" y="40" width="200" height="56" rx="14" fill="#1B2B4B" />
          {/* Car roof */}
          <path d="M45 40 C55 12 165 12 175 40Z" fill="#1B2B4B" />
          {/* Windshield */}
          <path d="M55 40 C62 20 138 20 145 40Z" fill="#2563EB" opacity="0.5" />
          {/* Side windows */}
          <rect x="48" y="30" width="34" height="14" rx="4" fill="#2563EB" opacity="0.4" />
          <rect x="88" y="30" width="50" height="14" rx="4" fill="#2563EB" opacity="0.4" />
          {/* Headlight */}
          <rect x="188" y="54" width="14" height="8" rx="3" fill="#93C5FD" />
          {/* Taillight */}
          <rect x="-2" y="54" width="10" height="8" rx="3" fill="#FCA5A5" />
          {/* Wheels */}
          <circle cx="48" cy="96" r="20" fill="#374151" />
          <circle cx="48" cy="96" r="11" fill="#6B7280" />
          <circle cx="48" cy="96" r="5" fill="#D1D5DB" />
          <circle cx="152" cy="96" r="20" fill="#374151" />
          <circle cx="152" cy="96" r="11" fill="#6B7280" />
          <circle cx="152" cy="96" r="5" fill="#D1D5DB" />
        </g>

        {/* Czech plate under car */}
        <g transform="translate(140, 320)">
          <rect x="0" y="0" width="100" height="32" rx="4" fill="white" stroke="#2563EB" strokeWidth="2" />
          <rect x="2" y="2" width="16" height="28" rx="3" fill="#2563EB" />
          <text x="10" y="21" textAnchor="middle" fontSize="10" fill="white" fontWeight="800">CZ</text>
          <text x="60" y="21" textAnchor="middle" fontSize="13" fill="#1B2B4B" fontWeight="800">1A2 3456</text>
        </g>

        {/* Legal documents stack - left side */}
        <g transform="translate(30, 80)">
          {/* Document 3 - back */}
          <rect x="16" y="16" width="120" height="100" rx="10" fill="white" stroke="#CBD5E1" strokeWidth="2" opacity="0.6" />
          {/* Document 2 - middle */}
          <rect x="8" y="8" width="120" height="100" rx="10" fill="white" stroke="#CBD5E1" strokeWidth="2" opacity="0.8" />
          {/* Document 1 - front */}
          <rect x="0" y="0" width="120" height="100" rx="10" fill="white" stroke="#E2E8F0" strokeWidth="2" />
          <rect x="12" y="14" width="50" height="7" rx="3" fill="#1B2B4B" opacity="0.8" />
          <rect x="12" y="28" width="96" height="4" rx="2" fill="#CBD5E1" />
          <rect x="12" y="38" width="80" height="4" rx="2" fill="#CBD5E1" />
          <rect x="12" y="48" width="88" height="4" rx="2" fill="#CBD5E1" />
          <rect x="12" y="58" width="70" height="4" rx="2" fill="#CBD5E1" />
          {/* Official stamp */}
          <circle cx="90" cy="75" r="14" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
          <path d="M83 75 L87 79 L97 69" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Ownership structure diagram - right side */}
        <g transform="translate(240, 70)">
          {/* Owner box */}
          <rect x="0" y="0" width="110" height="50" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <text x="55" y="20" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">PROPRIÉTAIRE</text>
          <text x="55" y="35" textAnchor="middle" fontSize="9" fill="#2563EB" fontWeight="600">Non-résident</text>

          {/* Arrow down */}
          <line x1="55" y1="50" x2="55" y2="70" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
          <polygon points="55,70 50,62 60,62" fill="#2563EB" />

          {/* Operator box */}
          <rect x="0" y="70" width="110" height="50" rx="8" fill="#F0FDF4" stroke="#10B981" strokeWidth="2" />
          <text x="55" y="90" textAnchor="middle" fontSize="10" fill="#1B2B4B" fontWeight="700">OPÉRATEUR</text>
          <text x="55" y="105" textAnchor="middle" fontSize="9" fill="#10B981" fontWeight="600">Administration CZ</text>
        </g>

        {/* Shield with checkmark - top left */}
        <g transform="translate(35, 15)">
          <path d="M20 4 L36 10 L36 24 C36 32 28 38 20 40 C12 38 4 32 4 24 L4 10 Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <path d="M14 20 L18 24 L26 16" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="20" y="52" textAnchor="middle" fontSize="8" fill="#1B2B4B" fontWeight="700">LÉGAL</text>
        </g>

        {/* Law book icon - bottom left */}
        <g transform="translate(20, 240)">
          <rect x="0" y="0" width="60" height="80" rx="4" fill="#1B2B4B" />
          <rect x="4" y="4" width="52" height="72" rx="2" fill="white" />
          <line x1="30" y1="4" x2="30" y2="76" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="12" y="20" width="36" height="4" rx="2" fill="#CBD5E1" />
          <rect x="12" y="30" width="36" height="3" rx="1.5" fill="#E2E8F0" />
          <rect x="12" y="38" width="30" height="3" rx="1.5" fill="#E2E8F0" />
          <text x="30" y="60" textAnchor="middle" fontSize="16" fill="#2563EB" fontWeight="900">§</text>
        </g>
      </svg>
    </div>
  );
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function CumApareInTalon() {
  return (
    <section className="mb-8">
      <SectionLabel>Structure des documents</SectionLabel>
      <SectionHeading>
        Comment cela apparaît sur la carte grise
      </SectionHeading>

      <Card className="p-8 md:p-10">
        {/* Intro text */}
        <p className="text-base text-foreground mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Dans les documents tchèques, il peut exister deux rubriques distinctes:
        </p>

        {/* Document card simulation */}
        <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 border-2 border-slate-300 rounded-xl p-8 max-w-3xl mx-auto shadow-sm">
          {/* Document header */}
          <div className="flex items-center gap-3 mb-8 pb-4 border-b-2 border-slate-300">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider" style={{ fontFamily: "Archivo, sans-serif" }}>
                Technický průkaz vozidla
              </p>
              <p className="text-xs text-slate-400" style={{ fontFamily: "Inter, sans-serif" }}>
                Vehicle Registration Certificate
              </p>
            </div>
          </div>

          {/* Field 1: Propriétaire */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "Archivo, sans-serif" }}>
                Propriétaire
              </label>
            </div>
            <div className="bg-white border border-slate-300 rounded-lg p-4 mb-2">
              <div className="h-6 w-48 bg-slate-200/60 rounded" />
            </div>
            <p className="text-sm text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              C'est ici qu'apparaît la personne qui détient le droit de propriété sur le véhicule.
            </p>
          </div>

          {/* Field 2: Utilisateur / Opérateur */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "Archivo, sans-serif" }}>
                Utilisateur / Opérateur administratif
              </label>
            </div>
            <div className="bg-white border border-slate-300 rounded-lg p-4 mb-2">
              <div className="h-6 w-56 bg-slate-200/60 rounded" />
            </div>
            <p className="text-sm text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              C'est ici que peut apparaître la personne ou la société qui dispose du droit d'utilisation et d'un rôle administratif.
            </p>
          </div>
        </div>

        {/* Client reassurance section */}
        <div className="mt-12">
          <h3 className="text-xl md:text-2xl font-bold text-primary mb-6" style={{ fontFamily: "Archivo, sans-serif" }}>
            Ce que cela signifie pour le client
          </h3>

          <div className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm">
            {/* Reassurance checklist */}
            <ul className="space-y-3.5 mb-6">
              {[
                "Le client reste le propriétaire du véhicule.",
                "Le droit de propriété ne change pas.",
                "Le véhicule ne passe pas au nom de la société.",
                "Il n'y a pas de vente fictive.",
                "Il n'y a pas de transfert de propriété vers ICG - International Capital Group s.r.o.",
              ].map((statement, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="text-base text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {statement}
                  </span>
                </li>
              ))}
            </ul>

            {/* Additional note */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <div className="space-y-2.5">
                <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  Notre société peut avoir uniquement le rôle d'opérateur/utilisateur administratif, en fonction de la structure applicable au dossier.
                </p>
                <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  Ce rôle ne confère aucun droit de propriété sur le véhicule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function RolulICG() {
  const adminRoleItems = [
    "gestion procédurale",
    "utilisation administrative",
    "assistance à l'immatriculation",
    "gestion des documents",
    "correspondance officielle",
    "assistance pour les notifications et communications administratives",
  ];

  const notOwnershipItems = [
    "droit de propriété",
    "droit de vente sur le véhicule",
    "transfert de propriété",
    "confiscation du contrôle sur le véhicule",
    "changement du propriétaire réel",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Précisions administratives</SectionLabel>
      <SectionHeading>
        Rôle d'ICG - International Capital Group s.r.o.
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro text */}
        <div className="mb-8 pb-8 border-b border-black/5">
          <p className="text-sm text-foreground leading-relaxed mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
            ICG - International Capital Group s.r.o. <strong className="font-semibold">ne devient pas le propriétaire de votre véhicule</strong>.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
            Le rôle de la société est administratif, conformément à la structure légale applicable en Tchéquie.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            La société peut figurer en tant qu'opérateur/utilisateur administratif, là où le dossier le permet.
          </p>
        </div>

        {/* Two-column comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left column: What it means */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-base font-bold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>
                Ce rôle signifie:
              </h3>
            </div>
            <ul className="space-y-0">
              {adminRoleItems.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-3 py-3 ${i < adminRoleItems.length - 1 ? "border-b border-black/5": ""}`}
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-emerald-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-sm text-foreground leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: What it doesn't mean */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                <X className="w-4 h-4 text-amber-600" />
              </div>
              <h3 className="text-base font-bold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>
                Cela ne signifie pas:
              </h3>
            </div>
            <ul className="space-y-0">
              {notOwnershipItems.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-3 py-3 ${i < notOwnershipItems.length - 1 ? "border-b border-black/5": ""}`}
                >
                  <div className="w-5 h-5 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5 text-amber-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="2" y1="2" x2="10" y2="10" />
                      <line x1="10" y1="2" x2="2" y2="10" />
                    </svg>
                  </div>
                  <span className="text-sm text-foreground leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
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

function CeNuFacem() {
  const notAcceptedItems = [
    "faux documents",
    "documents inventés",
    "copies à la place des originaux",
    "véhicules sans documents complets",
    "véhicules avec situation obscure",
    "dossiers incomplets",
    "promesses impossibles",
    "immatriculations fictives",
    'procédures "à l\'aveugle"',
  ];

  const acceptedItems = [
    "documents réels",
    "actes originaux complets",
    "vérification VIN",
    "procédures administratives conformes",
    "dossiers clairs",
    "situations vérifiables",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Politique de travail</SectionLabel>
      <SectionHeading>
        Ce que nous ne faisons pas
      </SectionHeading>

      <Card className="overflow-hidden">
        {/* Red intro band - what we DON'T work with */}
        <div className="flex items-start gap-4 bg-red-50 border-b border-red-100 px-7 md:px-10 py-6">
          <div className="w-9 h-9 rounded-xl bg-white border border-red-200 flex items-center justify-center shrink-0 shadow-sm">
            <XCircle className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-base font-semibold text-red-900 leading-snug pt-1" style={{ fontFamily: "Archivo, sans-serif" }}>
            Nous ne travaillons pas avec des documents faux, incomplets ou des procédures non conformes.
          </p>
        </div>

        <div className="p-7 md:p-10 space-y-10">
          {/* Not accepted chips */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
              Nous ne travaillons pas avec:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {notAcceptedItems.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm font-medium px-4 py-2 rounded-full"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3 shrink-0 text-red-400" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="2" y1="2" x2="10" y2="10" />
                    <line x1="10" y1="2" x2="2" y2="10" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="h-px bg-border" />

          {/* Green box - what we DO work with */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 md:p-6">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Nous travaillons uniquement avec:
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {acceptedItems.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 bg-white border border-emerald-300 text-emerald-800 text-sm font-medium px-4 py-2 rounded-full shadow-sm"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 shrink-0 text-emerald-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      question: "Puis-je effectuer la procédure d'immatriculation en Tchéquie si je n'y suis pas résident ?",
      answer: "Oui, la procédure peut être réalisée légalement pour des personnes qui ne sont pas résidentes en Tchéquie, à condition qu'une structure administrative conforme soit en place. ICG offre un soutien administratif dans le cadre légal applicable.",
    },
    {
      question: "ICG devient-elle propriétaire du véhicule ?",
      answer: "Non. ICG - International Capital Group s.r.o. ne devient pas propriétaire du véhicule. Le rôle de la société est administratif, conformément à la structure légale applicable. Le client reste le propriétaire du véhicule et le droit de propriété n'est pas transféré à la société.",
    },
    {
      question: "Que signifie le rôle d'opérateur administratif ?",
      answer: "L'opérateur administratif a un rôle d'utilisation et de gestion du véhicule dans le cadre de la structure administrative, mais ne dispose d'aucun droit de propriété sur le véhicule. Cette structure permet de séparer la propriété de la gestion procédurale.",
    },
    {
      question: "Travaillez-vous avec des documents faux ou incomplets ?",
      answer: "Non. Nous ne travaillons pas avec des documents faux, incomplets ou des procédures non conformes. Nous travaillons uniquement avec des documents réels, des actes originaux complets et une vérification VIN conforme aux règles légales.",
    },
    {
      question: "Quels types de véhicules peuvent être immatriculés ?",
      answer: "Nous travaillons uniquement avec des véhicules disposant d'une documentation complète et d'une situation claire et vérifiable. Chaque dossier est analysé individuellement afin de déterminer si la procédure peut être engagée légalement et correctement.",
    },
    {
      question: "Comment puis-je vérifier si mon dossier peut être accepté ?",
      answer: "Envoyez-nous les documents principaux du véhicule par WhatsApp. Nous analysons chaque dossier individuellement et vous confirmons si la procédure peut être engagée légalement. La vérification initiale est gratuite.",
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

function CTASection() {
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

function ProprietarSiOperator() {
  return (
    <section className="mb-8">
      <SectionLabel>Structure administrative</SectionLabel>
      <SectionHeading>
        Propriétaire et opérateur administratif
      </SectionHeading>

      <Card className="p-8 md:p-10">
        {/* Intro text */}
        <p className="text-base text-foreground mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Dans le système tchèque, deux qualités distinctes peuvent coexister:
        </p>

        {/* Two-column comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Le propriétaire */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-primary mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Le propriétaire du véhicule
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Le propriétaire est la personne qui détient le droit de propriété sur le véhicule.
            </p>
          </div>

          {/* L'opérateur */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-primary mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                  L'opérateur/utilisateur administratif
                </h3>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              L'opérateur/utilisateur administratif est la personne ou la société qui a un rôle d'utilisation et de gestion du véhicule dans le cadre de la structure administrative.
            </p>
          </div>
        </div>

        {/* Central note */}
        <div className="flex items-center justify-center">
          <div className="inline-flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-5 py-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-sm font-semibold text-amber-800" style={{ fontFamily: "Archivo, sans-serif" }}>
              Ces deux qualités ne sont pas la même chose.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] border border-black/5 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

          {/* Left — content */}
          <div className="px-8 py-12 md:px-12 md:py-16 flex flex-col justify-center border-r border-black/5">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 self-start mb-6">
              <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center shrink-0">
                <Scale className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>
                ICG – International Capital Group s.r.o.
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-black text-primary leading-[1.12] mb-5" style={{ fontFamily: "Archivo, sans-serif" }}>
              Immatriculation légale en Tchéquie pour{" "}
              <span className="relative inline-block">
                <span className="relative z-10">les non-résidents</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Intro text */}
            <p className="text-base text-muted-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              En République Tchèque, l'immatriculation d'un véhicule peut fonctionner légalement pour des personnes qui ne sont pas résidentes en Tchéquie, à condition que la procédure soit réalisée correctement, sur la base de documents réels et via une structure administrative conforme.
            </p>

            {/* Legal basis card */}
            <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <FileText className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-600 mb-2 tracking-wide uppercase" style={{ fontFamily: "Archivo, sans-serif" }}>
                  La base légale est:
                </p>
                <p className="text-sm font-bold text-primary mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Legea nr. 56/2001 Coll.
                </p>
                <p className="text-sm text-slate-600 leading-snug mb-1" style={{ fontFamily: "Inter, sans-serif" }}>
                  Act on the Conditions of Operation of Vehicles on Roads
                </p>
                <p className="text-sm text-slate-600 italic mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
                  Zákon č. 56/2001 Sb.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  Cette loi réglemente les conditions d'exploitation des véhicules sur les voies publiques, le registre des véhicules, ainsi que les droits et obligations des propriétaires et opérateurs de véhicules.
                </p>
              </div>
            </div>
          </div>

          {/* Right — illustration */}
          <div className="relative bg-gradient-to-br from-slate-50/50 to-blue-50/20 px-8 py-12 md:px-12 md:py-16 flex items-center justify-center">
            <LegalHeroIllustration />
          </div>

        </div>
      </div>
    </section>
  );
}

export default function FrCadruLegal() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Hero />
        <ProprietarSiOperator />
        <CumApareInTalon />
        <RolulICG />
        <CeNuFacem />
        <FAQ />
        <CTASection />
      </main>
    </div>
  );
}
