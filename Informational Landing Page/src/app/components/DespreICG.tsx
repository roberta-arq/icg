import React from "react";
import { Car, Globe, CheckCircle, FileText, Shield, XCircle, AlertTriangle, TrendingUp, Users, Award, MessageCircle, Mail, Bell, Send, Inbox, CreditCard } from "lucide-react";

function HeroIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Central globe/map showing EU and Czech Republic */}
      <g transform="translate(120, 60)">
        <circle cx="50" cy="50" r="45" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="50" cy="50" r="38" fill="#EFF6FF" />

        {/* EU stars circle */}
        <circle cx="50" cy="50" r="32" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 2" opacity="0.4" fill="none" />

        {/* Simplified Europe map outline */}
        <path d="M 35 40 L 40 35 L 48 38 L 55 35 L 62 40 L 65 48 L 62 58 L 55 62 L 45 65 L 38 60 L 32 52 Z"
              fill="#2563EB" opacity="0.2" stroke="#2563EB" strokeWidth="1" />

        {/* Czech Republic pin/marker */}
        <g transform="translate(48, 42)">
          <path d="M 5 0 C 2.2 0 0 2.2 0 5 C 0 8.5 5 15 5 15 C 5 15 10 8.5 10 5 C 10 2.2 7.8 0 5 0 Z"
                fill="#2563EB" />
          <circle cx="5" cy="5" r="2" fill="white" />
        </g>
      </g>

      {/* Handshake icon - top left */}
      <g transform="translate(20, 30)">
        <circle cx="35" cy="35" r="32" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="35" cy="35" r="26" fill="#EFF6FF" />
        {/* Simplified handshake */}
        <rect x="22" y="32" width="26" height="8" rx="2" fill="#2563EB" opacity="0.7" />
        <rect x="20" y="28" width="8" height="12" rx="2" fill="#1B2B4B" />
        <rect x="42" y="28" width="8" height="12" rx="2" fill="#1B2B4B" />
        <circle cx="24" cy="27" r="3" fill="#93C5FD" />
        <circle cx="46" cy="27" r="3" fill="#93C5FD" />
        <text x="35" y="78" textAnchor="middle" fontSize="8" fill="#1B2B4B" fontWeight="600">Partnership</text>
      </g>

      {/* People/Team icon - top right */}
      <g transform="translate(245, 35)">
        <rect x="0" y="0" width="75" height="60" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="5" y="5" width="65" height="50" rx="6" fill="#EFF6FF" />

        {/* Three person icons */}
        <g transform="translate(12, 15)">
          <circle cx="10" cy="8" r="6" fill="#2563EB" opacity="0.6" />
          <rect x="5" y="16" width="10" height="12" rx="2" fill="#2563EB" opacity="0.6" />
        </g>
        <g transform="translate(27, 15)">
          <circle cx="10" cy="8" r="6" fill="#2563EB" opacity="0.8" />
          <rect x="5" y="16" width="10" height="12" rx="2" fill="#2563EB" opacity="0.8" />
        </g>
        <g transform="translate(42, 15)">
          <circle cx="10" cy="8" r="6" fill="#2563EB" opacity="0.6" />
          <rect x="5" y="16" width="10" height="12" rx="2" fill="#2563EB" opacity="0.6" />
        </g>

        <text x="37" y="72" textAnchor="middle" fontSize="8" fill="#1B2B4B" fontWeight="600">Our Team</text>
      </g>

      {/* Timeline/Process - bottom */}
      <g transform="translate(35, 175)">
        <rect x="0" y="0" width="270" height="50" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="5" y="5" width="260" height="40" rx="6" fill="#EFF6FF" />

        {/* Timeline dots and line */}
        <line x1="30" y1="25" x2="240" y2="25" stroke="#2563EB" strokeWidth="2" opacity="0.3" />

        {/* Dot 1 - Founded */}
        <circle cx="30" cy="25" r="6" fill="#2563EB" />
        <circle cx="30" cy="25" r="3" fill="white" />

        {/* Dot 2 - Growth */}
        <circle cx="135" cy="25" r="6" fill="#2563EB" />
        <circle cx="135" cy="25" r="3" fill="white" />

        {/* Dot 3 - Today */}
        <circle cx="240" cy="25" r="6" fill="#10B981" />
        <circle cx="240" cy="25" r="3" fill="white" />
      </g>

      {/* Connector dashes */}
      <line x1="85" y1="70" x2="120" y2="85" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
      <line x1="215" y1="85" x2="245" y2="70" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
      <line x1="170" y1="145" x2="170" y2="175" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 3" opacity="0.3" />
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
              Lucrăm cu dosare clare și{" "}
              <span className="relative inline-block">
                <span className="relative z-10">proceduri conforme</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              O structură administrativă dedicată înmatriculării vehiculelor în Republica Cehă, cu accent pe documente reale, dosare clare și proceduri conforme.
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

function AboutICG() {
  const stats = [
    { label: "200+ dosare analizate", icon: <TrendingUp className="w-5 h-5 text-accent" /> },
    { label: "Proceduri UE și Non-UE", icon: <Globe className="w-5 h-5 text-accent" /> },
    { label: "Verificare documente și VIN", icon: <Shield className="w-5 h-5 text-accent" /> },
    { label: "Suport administrativ continuu", icon: <Users className="w-5 h-5 text-accent" /> },
  ];

  const highlights = [
    { icon: <Globe className="w-4 h-4" />, label: "Republica Cehă" },
    { icon: <Car className="w-4 h-4" />, label: "UE & Non-UE" },
    { icon: <Shield className="w-4 h-4" />, label: "Proceduri conforme" },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Despre noi</SectionLabel>
      <SectionHeading>Cine este ICG?</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12">
          {/* Left side - Company presentation */}
          <div>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              ICG – International Capital Group s.r.o. este o structură administrativă din Republica Cehă specializată în gestionarea procedurilor de înmatriculare pentru vehicule provenite din Uniunea Europeană și din afara Uniunii Europene.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              Ne concentrăm pe documente reale, verificări complete și proceduri conforme, oferind clienților o soluție administrativă clară și transparentă.
            </p>

            {/* Highlights badges */}
            <div className="flex flex-wrap gap-3">
              {highlights.map((highlight, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-white border border-emerald-300 flex items-center justify-center text-emerald-600">
                    {highlight.icon}
                  </div>
                  <span className="text-sm font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {highlight.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Statistics card */}
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200 rounded-xl p-6">
            <div className="space-y-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg p-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    {stat.icon}
                  </div>
                  <span className="text-sm font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function ProcessTimeline() {
  const steps = [
    {
      number: "1",
      title: "Transmiterea documentelor",
      description: "Clientul transmite documentele principale și informațiile vehiculului.",
    },
    {
      number: "2",
      title: "Analiza dosarului",
      description: "Verificăm situația administrativă, documentele și eligibilitatea procedurii.",
    },
    {
      number: "3",
      title: "Confirmarea soluției",
      description: "Confirmăm dacă procedura poate fi realizată și ce documente sunt necesare.",
    },
    {
      number: "4",
      title: "Gestionarea procedurii",
      description: "Coordonăm procesul administrativ conform legislației aplicabile.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Cum lucrăm</SectionLabel>
      <SectionHeading>Proces bazat pe verificare și conformitate</SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Desktop horizontal layout */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connector line */}
            <div className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" style={{ left: "8%", right: "8%" }} />

            {/* Steps grid */}
            <div className="relative grid grid-cols-4 gap-4">
              {steps.map((step, i) => (
                <div key={i} className="relative flex flex-col items-center text-center">
                  {/* Number badge */}
                  <div className="relative z-10 w-10 h-10 rounded-full bg-accent text-white font-black text-sm flex items-center justify-center mb-4 shadow-sm" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold text-primary mb-2 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical layout */}
        <div className="md:hidden space-y-3">
          {steps.map((step, i) => (
            <div key={i}>
              <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="w-8 h-8 rounded-full bg-accent text-white font-black text-sm flex items-center justify-center shrink-0" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {step.number}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-primary mb-1 leading-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {step.description}
                  </p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="w-px h-3 bg-slate-200 ml-4 my-0.5" />
              )}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function Values() {
  const values = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Documente reale",
      description: "Lucrăm exclusiv pe baza documentelor originale și a informațiilor verificabile.",
      color: "blue",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Proceduri conforme",
      description: "Respectăm cadrul administrativ și cerințele aplicabile fiecărui dosar.",
      color: "emerald",
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: "Transparență",
      description: "Comunicăm clar condițiile, documentele necesare și limitele fiecărei proceduri.",
      color: "indigo",
    },
  ];

  const colorMap: Record<string, { bg: string; icon: string }> = {
    blue: { bg: "bg-blue-50", icon: "text-blue-500" },
    emerald: { bg: "bg-emerald-50", icon: "text-emerald-500" },
    indigo: { bg: "bg-indigo-50", icon: "text-indigo-500" },
  };

  return (
    <section className="mb-8">
      <SectionLabel>Valorile noastre</SectionLabel>
      <SectionHeading>Principiile după care lucrăm</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {values.map((value, i) => {
          const colors = colorMap[value.color];
          return (
            <Card key={i} className="p-7 flex flex-col gap-4 hover:shadow-[0_4px_24px_rgba(0,0,0,0.09)] transition-shadow">
              <div className={`w-11 h-11 rounded-xl ${colors.bg} flex items-center justify-center shrink-0 ${colors.icon}`}>
                {value.icon}
              </div>
              <div>
                <h3 className="font-bold text-primary text-base mb-2 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  {value.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function WhatWeDontDo() {
  const items = [
    "Acte false",
    "Documente inventate",
    "Copii în loc de originale",
    "Vehicule fără documente complete",
    "Dosare neclare",
    "Înmatriculări fictive",
    "Promisiuni imposibile",
    "Proceduri neconforme",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Ce nu facem</SectionLabel>
      <SectionHeading>Fără promisiuni imposibile</SectionHeading>

      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
          Nu lucrăm cu soluții artificiale sau situații care nu pot fi susținute prin documente reale.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-50 border border-red-200 rounded-lg text-sm font-semibold text-red-700"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <XCircle className="w-4 h-4 shrink-0" />
              {item}
            </span>
          ))}
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </div>
            <p className="text-sm text-red-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              <strong className="font-bold text-red-800">Acceptăm doar dosare care pot fi susținute legal și administrativ.</strong>
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function WhyICG() {
  const benefits = [
    "Verificare individuală a fiecărui dosar",
    "Experiență cu vehicule UE și Non-UE",
    "Proceduri clare și explicate",
    "Comunicare directă",
    "Suport administrativ continuu",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>De ce ICG</SectionLabel>
      <SectionHeading>De ce aleg clienții să lucreze cu noi?</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left column - Benefits */}
          <div>
            <ul className="space-y-4">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-base text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column - Trust card */}
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-blue-300 flex items-center justify-center shrink-0 shadow-sm">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-primary leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Abordare responsabilă
              </h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Nu promitem rezultate înainte de verificarea documentelor. Fiecare dosar este analizat individual, iar confirmarea procedurii se face doar după evaluarea situației reale a vehiculului.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function AdministrativeStructure() {
  const keyPoints = [
    { icon: <FileText className="w-4 h-4" />, label: "Documente verificate" },
    { icon: <Car className="w-4 h-4" />, label: "Istoricul vehiculului" },
    { icon: <Shield className="w-4 h-4" />, label: "Conformitate legală" },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Structură administrativă</SectionLabel>
      <SectionHeading>Un proces construit pe claritate și responsabilitate</SectionHeading>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-0">
          {/* Left - Text content */}
          <div className="p-7 md:p-10">
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Fiecare vehicul și fiecare situație administrativă sunt diferite. Din acest motiv, nu aplicăm soluții standardizate tuturor cazurilor.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Analizăm documentele, istoricul administrativ, proveniența vehiculului și conformitatea acestuia înainte de a confirma orice procedură.
            </p>
            <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              Scopul nostru este să lucrăm exclusiv cu dosare clare, verificabile și compatibile cu cerințele administrative aplicabile.
            </p>

            {/* Key points badges */}
            <div className="flex flex-wrap gap-3">
              {keyPoints.map((point, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-white border border-blue-300 flex items-center justify-center text-accent">
                    {point.icon}
                  </div>
                  <span className="text-sm font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {point.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Illustration */}
          <div className="relative hidden lg:flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/40 border-l border-black/5 px-8 py-10">
            {/* Subtle grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #1B2B4B 1px, transparent 0)", backgroundSize: "24px 24px" }}
            />

            <div className="relative w-full max-w-xs">
              <svg viewBox="0 0 260 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                {/* Central document with checklist */}
                <g transform="translate(50, 50)">
                  {/* Document shadow/depth */}
                  <rect x="8" y="8" width="150" height="190" rx="10" fill="#E2E8F0" opacity="0.3" />
                  <rect x="4" y="4" width="150" height="190" rx="10" fill="#E2E8F0" opacity="0.5" />

                  {/* Main document */}
                  <rect x="0" y="0" width="150" height="190" rx="10" fill="white" stroke="#CBD5E1" strokeWidth="2" />
                  <rect x="8" y="8" width="134" height="174" rx="6" fill="#EFF6FF" />

                  {/* Header */}
                  <rect x="18" y="20" width="70" height="8" rx="4" fill="#1B2B4B" opacity="0.8" />
                  <rect x="18" y="35" width="50" height="4" rx="2" fill="#CBD5E1" />

                  {/* Checklist items */}
                  <g transform="translate(18, 55)">
                    <circle cx="6" cy="6" r="5" fill="#10B981" />
                    <path d="M3 6 L5.5 8.5 L9 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    <rect x="18" y="2" width="80" height="3" rx="1.5" fill="#CBD5E1" />
                    <rect x="18" y="8" width="60" height="3" rx="1.5" fill="#CBD5E1" />
                  </g>

                  <g transform="translate(18, 80)">
                    <circle cx="6" cy="6" r="5" fill="#10B981" />
                    <path d="M3 6 L5.5 8.5 L9 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    <rect x="18" y="2" width="85" height="3" rx="1.5" fill="#CBD5E1" />
                    <rect x="18" y="8" width="70" height="3" rx="1.5" fill="#CBD5E1" />
                  </g>

                  <g transform="translate(18, 105)">
                    <circle cx="6" cy="6" r="5" fill="#10B981" />
                    <path d="M3 6 L5.5 8.5 L9 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    <rect x="18" y="2" width="75" height="3" rx="1.5" fill="#CBD5E1" />
                    <rect x="18" y="8" width="65" height="3" rx="1.5" fill="#CBD5E1" />
                  </g>

                  {/* Bottom stamp */}
                  <g transform="translate(95, 145)">
                    <circle cx="25" cy="25" r="23" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 2" opacity="0.6" />
                    <circle cx="25" cy="25" r="18" fill="none" stroke="#2563EB" strokeWidth="1.5" />
                    <text x="25" y="30" textAnchor="middle" fontSize="11" fill="#2563EB" fontWeight="700">OK</text>
                  </g>
                </g>

                {/* Floating badge - top left */}
                <g transform="translate(10, 20)">
                  <rect x="0" y="0" width="85" height="32" rx="8" fill="white" stroke="#2563EB" strokeWidth="1.5" />
                  <rect x="6" y="6" width="20" height="20" rx="4" fill="#2563EB" />
                  <path d="M12 11 L14 13 L20 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="33" y="21" fontSize="10" fill="#1B2B4B" fontWeight="600">Verificat</text>
                </g>

                {/* Floating badge - bottom right */}
                <g transform="translate(160, 250)">
                  <rect x="0" y="0" width="90" height="32" rx="8" fill="white" stroke="#10B981" strokeWidth="1.5" />
                  <circle cx="16" cy="16" r="10" fill="#10B981" />
                  <path d="M11 16 L14.5 19.5 L21 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="30" y="21" fontSize="10" fill="#1B2B4B" fontWeight="600">Conform</text>
                </g>

                {/* Floating badge - middle right */}
                <g transform="translate(195, 130)">
                  <rect x="0" y="0" width="60" height="28" rx="6" fill="white" stroke="#CBD5E1" strokeWidth="1.5" />
                  <rect x="5" y="5" width="18" height="18" rx="3" fill="#EFF6FF" />
                  <path d="M10 14 L18 14 M14 10 L14 18" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
                  <text x="30" y="18" fontSize="9" fill="#1B2B4B" fontWeight="600">Legal</text>
                </g>
              </svg>
            </div>

            {/* Floating trust chips */}
            <div className="absolute top-8 right-8 flex flex-col gap-2">
              <div className="flex items-center gap-1.5 bg-white border border-black/5 shadow-sm rounded-full px-3 py-1.5">
                <CheckCircle className="w-3 h-3 text-emerald-600" />
                <span className="text-xs font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>Transparent</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white border border-black/5 shadow-sm rounded-full px-3 py-1.5">
                <Shield className="w-3 h-3 text-accent" />
                <span className="text-xs font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>Verificabil</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function OngoingSupport() {
  const services = [
    { icon: <FileText className="w-5 h-5" />, label: "Administrarea dosarului" },
    { icon: <Mail className="w-5 h-5" />, label: "Gestionarea corespondenței oficiale" },
    { icon: <Bell className="w-5 h-5" />, label: "Primirea notificărilor administrative" },
    { icon: <Send className="w-5 h-5" />, label: "Retransmiterea documentelor către client" },
    { icon: <Shield className="w-5 h-5" />, label: "Suport administrativ pentru vehicul" },
  ];

  const pricingDetails = [
    "primul an este inclus în prețul inițial al înmatriculării",
    "din al doilea an, se achită anual",
    "plata se realizează în luna ianuarie",
    "se poate emite factură pentru acest cost",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Suport administrativ</SectionLabel>
      <SectionHeading>Administrare anuală și suport continuu pentru vehicul</SectionHeading>

      <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
        După finalizarea înmatriculării, ICG continuă să gestioneze partea administrativă asociată vehiculului prin intermediul structurii noastre din Republica Cehă.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Left: Pricing Card */}
        <Card className="p-7 md:p-8 flex flex-col">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Cost administrare
              </h3>
            </div>
          </div>

          {/* Price display */}
          <div className="mb-8">
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                200 €
              </span>
              <span className="text-xl font-semibold text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>/ an</span>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3 flex-1">
            {pricingDetails.map((detail, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <span className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  {detail}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Right: Services Card */}
        <Card className="p-7 md:p-8 flex flex-col">
          <h3 className="font-bold text-primary text-base mb-6 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
            Ce include acest serviciu?
          </h3>

          <div className="space-y-4 mb-6 flex-1">
            {services.map((service, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-accent shrink-0">
                  {service.icon}
                </div>
                <span className="text-sm font-medium text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  {service.label}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Inbox className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <p className="text-xs text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Dacă apar amenzi, notificări sau alte documente legate de numărul de înmatriculare, acestea sunt primite, gestionate administrativ și retransmise către client prin poștă, cu aviz de primire.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom benefit card */}
      <Card className="p-7 md:p-8 bg-gradient-to-br from-emerald-50 to-green-50/50 border-2 border-emerald-200">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-11 h-11 rounded-xl bg-white border border-emerald-300 flex items-center justify-center shrink-0 shadow-sm">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="font-bold text-primary text-lg leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
            Fără taxe auto anuale suplimentare
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 bg-white/80 border border-emerald-200 rounded-xl p-4">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Nu există impozit auto anual pe capacitatea cilindrică
            </p>
          </div>

          <div className="flex items-start gap-3 bg-white/80 border border-emerald-200 rounded-xl p-4">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Nu există alte taxe anuale obligatorii în Republica Cehă similare impozitului auto din România
            </p>
          </div>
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

export default function DespreICG() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Hero />
        <AboutICG />
        <ProcessTimeline />
        <Values />
        <WhatWeDontDo />
        <WhyICG />
        <AdministrativeStructure />
        <OngoingSupport />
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
