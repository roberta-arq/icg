import React from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { CheckCircle, AlertTriangle, XCircle, FileText, Car, Globe, Shield, Phone, ChevronRight, Info, CreditCard, Truck, MessageCircle, Star, Clock, AlertCircle, Menu, X } from "lucide-react";
import icgLogo from "@/imports/WhatsApp_Image_2026-05-13_at_23.49.13_1.png";
import CadruLegal from "./components/CadruLegal";
import NonUE from "./components/NonUE";
import DespreICG from "./components/DespreICG";
import VehiculeUE from "./components/VehiculeUE";
import Servicii from "./components/Servicii";
import RCAPage from "./components/RCA";
import TVA from "./components/TVA";
import ContactPage from "./components/Contact";
import FrDespreICG from "./components/FrDespreICG";
import FrVehiculeUE from "./components/FrVehiculeUE";
import FrNonUE from "./components/FrNonUE";
import FrCadruLegal from "./components/FrCadruLegal";
import FrServicii from "./components/FrServicii";
import FrRCAPage from "./components/FrRCA";
import FrTVA from "./components/FrTVA";
import FrContact from "./components/FrContact";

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
    warning: <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${colors.warning}`} />,
    neutral: <ChevronRight className={`w-4 h-4 shrink-0 mt-0.5 ${colors.neutral}`} />,
  };
  return (
    <li className="flex items-start gap-3 text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
      {icons[variant]}
      <span>{children}</span>
    </li>
  );
}

function WarningBox({ children, title, type = "warning" }: { children: React.ReactNode; title?: string; type?: "warning" | "info" | "danger" }) {
  const styles = {
    warning: { bg: "bg-amber-50 border-amber-200", icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />, title: "text-amber-800", body: "text-amber-700" },
    info: { bg: "bg-blue-50 border-blue-200", icon: <Info className="w-5 h-5 text-blue-500 shrink-0" />, title: "text-blue-800", body: "text-blue-700" },
    danger: { bg: "bg-red-50 border-red-200", icon: <XCircle className="w-5 h-5 text-red-500 shrink-0" />, title: "text-red-800", body: "text-red-700" },
  };
  const s = styles[type];
  return (
    <div className={`rounded-xl border p-4 ${s.bg}`}>
      <div className="flex items-start gap-3">
        {s.icon}
        <div>
          {title && <p className={`font-semibold text-sm mb-1 ${s.title}`} style={{ fontFamily: "Archivo, sans-serif" }}>{title}</p>}
          <div className={`text-sm leading-relaxed ${s.body}`} style={{ fontFamily: "Inter, sans-serif" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

function PriceRow({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-black/5 last:border-0">
      <div>
        <p className="text-sm font-medium text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{label}</p>
        {note && <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>{note}</p>}
      </div>
      <span className="text-sm font-bold text-primary ml-6 shrink-0" style={{ fontFamily: "Archivo, sans-serif" }}>{value}</span>
    </div>
  );
}

function Badge({ children, color = "blue" }: { children: React.ReactNode; color?: "blue" | "green" | "amber" | "red" | "slate" }) {
  const map: Record<string, string> = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
    red: "bg-red-100 text-red-700",
    slate: "bg-slate-100 text-slate-600",
  };
  return (
    <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full ${map[color]}`} style={{ fontFamily: "Archivo, sans-serif" }}>
      {children}
    </span>
  );
}

// ─── Sections ────────────────────────────────────────────────────────────────

function HeroIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Road / ground */}
      <rect x="20" y="210" width="300" height="4" rx="2" fill="#E8EDF5" />

      {/* Car body */}
      <rect x="60" y="158" width="200" height="56" rx="14" fill="#1B2B4B" />
      {/* Car roof */}
      <path d="M105 158 C115 130 205 130 215 158Z" fill="#1B2B4B" />
      {/* Windshield */}
      <path d="M115 158 C122 138 198 138 205 158Z" fill="#2563EB" opacity="0.5" />
      {/* Side windows */}
      <rect x="108" y="148" width="34" height="14" rx="4" fill="#2563EB" opacity="0.4" />
      <rect x="148" y="148" width="50" height="14" rx="4" fill="#2563EB" opacity="0.4" />
      {/* Headlight */}
      <rect x="248" y="172" width="14" height="8" rx="3" fill="#93C5FD" />
      {/* Taillight */}
      <rect x="58" y="172" width="10" height="8" rx="3" fill="#FCA5A5" />
      {/* Wheels */}
      <circle cx="108" cy="214" r="20" fill="#374151" />
      <circle cx="108" cy="214" r="11" fill="#6B7280" />
      <circle cx="108" cy="214" r="5" fill="#D1D5DB" />
      <circle cx="212" cy="214" r="20" fill="#374151" />
      <circle cx="212" cy="214" r="11" fill="#6B7280" />
      <circle cx="212" cy="214" r="5" fill="#D1D5DB" />
      {/* Door line */}
      <line x1="160" y1="158" x2="160" y2="210" stroke="#2563EB" strokeWidth="1.5" opacity="0.3" />
      {/* Door handle */}
      <rect x="174" y="178" width="14" height="4" rx="2" fill="#93C5FD" opacity="0.7" />
      <rect x="118" y="178" width="14" height="4" rx="2" fill="#93C5FD" opacity="0.7" />

      {/* Document card 1 — large, behind */}
      <rect x="192" y="42" width="118" height="90" rx="10" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="204" y="56" width="50" height="6" rx="3" fill="#1B2B4B" opacity="0.8" />
      <rect x="204" y="68" width="94" height="4" rx="2" fill="#CBD5E1" />
      <rect x="204" y="78" width="80" height="4" rx="2" fill="#CBD5E1" />
      <rect x="204" y="88" width="88" height="4" rx="2" fill="#CBD5E1" />
      {/* Stamp circle on doc 1 */}
      <circle cx="277" cy="112" r="12" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.7" />
      <text x="277" y="116" textAnchor="middle" fontSize="8" fill="#2563EB" fontWeight="700" opacity="0.8">✓</text>

      {/* Document card 2 — front */}
      <rect x="30" y="54" width="118" height="90" rx="10" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="44" y="68" width="44" height="6" rx="3" fill="#1B2B4B" opacity="0.8" />
      <rect x="44" y="80" width="90" height="4" rx="2" fill="#CBD5E1" />
      <rect x="44" y="90" width="76" height="4" rx="2" fill="#CBD5E1" />
      <rect x="44" y="100" width="84" height="4" rx="2" fill="#CBD5E1" />
      {/* Green checkmark badge on doc 2 */}
      <circle cx="118" cy="126" r="11" fill="#10B981" />
      <path d="M113 126 L116.5 129.5 L123 122.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Floating badge: CZ plates */}
      <rect x="230" y="152" width="72" height="28" rx="6" fill="white" stroke="#2563EB" strokeWidth="1.5" />
      <rect x="232" y="154" width="12" height="24" rx="4" fill="#2563EB" />
      <text x="238" y="170" textAnchor="middle" fontSize="9" fill="white" fontWeight="800">CZ</text>
      <text x="271" y="170" textAnchor="middle" fontSize="11" fill="#1B2B4B" fontWeight="800">1A2 3456</text>

      {/* Floating shield icon */}
      <g transform="translate(28, 20)">
        <path d="M16 2 L28 7 L28 18 C28 24 22 29 16 31 C10 29 4 24 4 18 L4 7 Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M11 16 L14.5 19.5 L21 13" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Connector dashes */}
      <line x1="148" y1="99" x2="192" y2="87" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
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
              Înmatriculare vehicule în Cehia pentru mașini{" "}
              <span className="relative inline-block">
                <span className="relative z-10">UE și Non-UE</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base text-muted-foreground leading-relaxed mb-6 max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Informații importante despre documente, omologare, costuri, RCA și condițiile obligatorii pentru preluarea dosarului.
            </p>

            {/* Divider */}
            <div className="w-10 h-px bg-border mb-6" />

            {/* Reassurance paragraph */}
            <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4 mb-8 max-w-md">
              <Shield className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Lucrăm doar pe dosare clare, documente originale complete și proceduri legale. Această pagină te ajută să înțelegi dinainte dacă vehiculul tău poate fi analizat pentru procedura de înmatriculare în Cehia.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/40757237562"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] active:scale-[0.98] transition-all text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-emerald-200"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                Contactează-ne pe WhatsApp
              </a>
              <Link
                to="/cadru-legal"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-primary font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                <ChevronRight className="w-4 h-4 text-accent" />
                Vezi condițiile importante
              </Link>
            </div>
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

        {/* Bottom trust bar */}
        <div className="border-t border-black/5 bg-slate-50 px-8 md:px-12 py-4">
          <div className="flex flex-wrap items-center gap-6 md:gap-10">
            {[
              { icon: <FileText className="w-4 h-4 text-accent" />, label: "Doar documente originale" },
              { icon: <Shield className="w-4 h-4 text-emerald-600" />, label: "Proceduri strict legale" },
              { icon: <Clock className="w-4 h-4 text-slate-400" />, label: "Termene și costuri clare" },
              { icon: <Globe className="w-4 h-4 text-accent" />, label: "Vehicule UE și Non-UE" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                {item.icon}
                <span className="text-xs font-medium text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoIsItFor() {
  const groups = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <path d="M2 10h20" />
          <path d="M7 15h4" />
          <path d="M15 15h2" />
        </svg>
      ),
      iconBg: "bg-blue-50 text-blue-500",
      title: "Mașini din România cu impozit anual mare",
      desc: "Serviciul este destinat în principal proprietarilor de vehicule din România pentru care impozitul anual pe capacitatea cilindrică este foarte ridicat.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
      ),
      iconBg: "bg-indigo-50 text-indigo-500",
      title: "Vehicule cu acte originale complete",
      desc: "Pentru orice procedură este obligatoriu ca mașina să fie prezentă în Cehia împreună cu documentele originale ale vehiculului.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
      iconBg: "bg-emerald-50 text-emerald-500",
      title: "Dosare clare și verificabile",
      desc: "Nu preluăm cazuri nesigure, incomplete sau neclare. Lucrăm doar cu documente reale, verificabile și proceduri legale.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Pentru cine</SectionLabel>
      <SectionHeading>
        Pentru cine este acest serviciu?
      </SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {groups.map((g, i) => (
          <Card key={i} className="p-6 flex flex-col gap-4 hover:shadow-[0_4px_24px_rgba(0,0,0,0.09)] transition-shadow">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${g.iconBg}`}>
              {g.icon}
            </div>
            <div>
              <h3 className="font-bold text-primary text-base mb-2 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                {g.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                {g.desc}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Trimiteți documentele",
      description: "Analizăm actele vehiculului, proveniența, VIN-ul și situația administrativă.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
      ),
    },
    {
      number: "2",
      title: "Verificăm dacă dosarul poate fi preluat",
      description: "Nu toate cazurile pot fi procesate. Confirmarea se face doar după verificarea documentelor.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
    },
    {
      number: "3",
      title: "Vehiculul ajunge în Cehia",
      description: "Prezența mașinii și a actelor originale este obligatorie pentru procedură.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13" rx="2" />
          <path d="M16 8h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4" />
          <circle cx="5.5" cy="17.5" r="2.5" />
          <circle cx="18.5" cy="17.5" r="2.5" />
        </svg>
      ),
    },
    {
      number: "4",
      title: "Se realizează procedura administrativă",
      description: "Dosarul este gestionat conform structurii aplicabile și documentelor reale ale vehiculului.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
    },
    {
      number: "5",
      title: "Primiți documentele și continuați administrarea",
      description: "După înmatriculare, comunicările administrative sunt gestionate conform procedurii.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Proces</SectionLabel>
      <SectionHeading>
        Cum funcționează procedura
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro text */}
        <p className="text-base text-foreground leading-relaxed mb-10 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Procedura începe întotdeauna cu verificarea documentelor. Fiecare dosar este analizat individual, în funcție de actele vehiculului, țara de proveniență și situația administrativă.
        </p>

        {/* Steps - Desktop horizontal layout */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connector line */}
            <div className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" style={{ left: "5%", right: "5%" }} />

            {/* Steps grid */}
            <div className="relative grid grid-cols-5 gap-4">
              {steps.map((step, i) => (
                <div key={i} className="relative flex flex-col items-center text-center">
                  {/* Number badge */}
                  <div className="relative z-10 w-10 h-10 rounded-full bg-accent text-white font-black text-sm flex items-center justify-center mb-4 shadow-sm" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-3 text-accent">
                    {step.icon}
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

        {/* Steps - Mobile horizontal layout */}
        <div className="md:hidden space-y-3">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-lg p-3">
                {/* Left side - number + icon */}
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <div className="w-6 h-6 rounded-full bg-accent text-white font-black text-[10px] flex items-center justify-center shadow-sm" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {step.number}
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-accent">
                    <div className="scale-75">
                      {step.icon}
                    </div>
                  </div>
                </div>

                {/* Right side - content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-primary mb-1 leading-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {step.title}
                  </h3>
                  <p className="text-[10px] text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector for mobile */}
              {i < steps.length - 1 && (
                <div className="w-px h-2 bg-slate-200 ml-3 my-0.5" />
              )}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

const NON_EU_COUNTRIES = ["SUA", "Dubai", "Canada", "Japonia", "UK", "Coreea", "China", "Elveția", "Alte state Non-UE"];

function NonEuInfo() {
  return (
    <section className="mb-8">
      <SectionLabel>Informații importante</SectionLabel>
      <SectionHeading>
        Informații importante pentru vehicule Non-UE
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro */}
        <p className="text-base text-foreground leading-relaxed mb-8 max-w-2xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Pentru mașinile provenite inițial din afara Uniunii Europene, procedura este{" "}
          <span className="font-semibold text-primary">diferită față de o mașină fabricată și omologată european</span>.
        </p>

        {/* Country chips */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
            Țări de origine Non-UE
          </p>
          <div className="flex flex-wrap gap-2.5">
            {NON_EU_COUNTRIES.map((country) => {
              const isOther = country.startsWith("Alte");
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
                Faptul că o mașină a fost deja{" "}
                <strong className="font-bold text-amber-800">înmatriculată într-un stat european</strong>{" "}
                nu înseamnă automat că are{" "}
                <strong className="font-bold text-amber-800">omologare europeană completă</strong>.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

const STICKER_LOCATIONS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="4" y1="8" x2="20" y2="8" />
        <line x1="4" y1="14" x2="20" y2="14" />
      </svg>
    ),
    label: "Pe stâlpul mașinii",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
        <rect x="9" y="11" width="14" height="10" rx="2" />
        <line x1="9" y1="16" x2="23" y2="16" />
      </svg>
    ),
    label: "În zona ușii șoferului",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    label: "Pe rama interioară a caroseriei",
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
    label: "În zona unde sunt trecute greutățile și datele tehnice ale vehiculului",
  },
];

function WhatMustBeChecked() {
  const checklistItems = [
    { number: "01", label: "Omologare europeană" },
    { number: "02", label: "Număr de omologare europeană" },
    { number: "03", label: "Mențiunea corespunzătoare în documente" },
    { number: "04", label: "Seria sau numărul de omologare la rubrica potrivită" },
    { number: "05", label: "Sticker sau etichetă de conformitate pe mașină, dacă există" },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Verificare</SectionLabel>
      <SectionHeading>Ce trebuie verificat?</SectionHeading>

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
              Unde se găsește de obicei stickerul de conformitate?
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
      <SectionLabel>Documentație</SectionLabel>
      <SectionHeading>Litera „K" din documente</SectionHeading>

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
              Câmpul K — rubrica de omologare
            </p>
            <p className="text-white text-base md:text-lg leading-relaxed max-w-xl" style={{ fontFamily: "Inter, sans-serif" }}>
              Litera <strong className="font-bold text-blue-200">„K"</strong> din documente este foarte importantă. Dacă la această rubrică apare un{" "}
              <strong className="font-bold text-blue-200">număr de omologare europeană</strong>, mașina poate fi tratată diferit.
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
                Dacă numărul de omologare apare
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Vehiculul poate fi analizat ca având{" "}
              <span className="font-semibold text-foreground">omologare europeană</span>, în funcție de documentele prezentate și de verificările necesare.
            </p>
            <div className="mt-auto pt-4 border-t border-black/5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Dosar analizabil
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
                Dacă numărul nu apare
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Dacă numărul nu apare în documente și nu există nici pe{" "}
              <span className="font-semibold text-foreground">stickerul mașinii</span>, vehiculul{" "}
              <span className="font-semibold text-foreground">nu are omologare europeană completă</span>.
            </p>
            <div className="mt-auto pt-4 border-t border-black/5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 px-3 py-1.5 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                Fără omologare completă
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
              În acest caz, chiar dacă mașina a fost anterior înmatriculată în{" "}
              <strong className="font-semibold text-amber-800">România, Bulgaria, Polonia, Germania</strong>{" "}
              sau alt stat european, procedura poate fi tratată ca pentru un vehicul importat direct din{" "}
              <strong className="font-semibold text-amber-800">SUA, Dubai sau alt stat Non-UE</strong>.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function WhyItMatters() {
  const checklistItems = [
    "Documentele originale complete",
    "Omologarea vehiculului",
    "Verificarea tehnică",
    "Identificarea VIN",
    "Conformitatea vehiculului",
    "Istoricul administrativ",
    "Documentele emise de statul anterior",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Importanță</SectionLabel>
      <SectionHeading>De ce contează acest lucru?</SectionHeading>

      <Card className="p-7 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-start">

          {/* Left — text + checklist */}
          <div>
            {/* Paragraph */}
            <p className="text-base text-foreground leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              Autoritățile din Cehia nu emit documente doar pe baza faptului că mașina a{" "}
              <span className="font-semibold text-primary">circulat undeva în Europa</span>. Procedura se face pe baza{" "}
              <span className="font-semibold text-primary">documentelor, omologării și verificării tehnice</span>.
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
                Autoritate cehă
              </p>
              <p className="text-xs text-muted-foreground/60 mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>
                Verificare oficială
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

const DOC_CATEGORIES = [
  {
    id: "principale",
    label: "Documente principale",
    color: { icon: "bg-blue-50 text-blue-500", tag: "bg-blue-50 text-blue-600", dot: "bg-blue-400" },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="13" y2="17" />
      </svg>
    ),
    items: [
      "Documentele originale complete ale mașinii",
      "Certificatul de înmatriculare original",
      "Cartea vehiculului sau documentul principal original",
      "Dovada provenienței",
    ],
  },
  {
    id: "vamale",
    label: "Documente vamale, dacă este cazul",
    color: { icon: "bg-amber-50 text-amber-500", tag: "bg-amber-50 text-amber-600", dot: "bg-amber-400" },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4" />
        <circle cx="8.5" cy="17.5" r="2.5" /><circle cx="18.5" cy="17.5" r="2.5" />
      </svg>
    ),
    items: [
      "Documentele vamale",
      "Dovada achitării taxelor vamale",
      "Dovada achitării TVA",
    ],
  },
  {
    id: "vizuale",
    label: "Dovezi vizuale",
    color: { icon: "bg-violet-50 text-violet-500", tag: "bg-violet-50 text-violet-600", dot: "bg-violet-400" },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
    items: [
      "Poză VIN",
      "Poză cu stickerul de conformitate de pe mașină",
      "Poze clare cu vehiculul",
    ],
  },
];

function RequiredDocuments() {
  return (
    <section className="mb-8">
      <SectionLabel>Documentație</SectionLabel>
      <SectionHeading>
        Documente obligatorii pentru vehicule Non-UE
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
                  {cat.items.length} {cat.items.length === 1 ? "document": "documente"}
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
              Dacă mașina nu are{" "}
              <strong className="font-bold text-red-800">documente originale complete</strong>,{" "}
              dosarul nu poate fi preluat.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function LearnMore() {
  const infoCards = [
    {
      title: "Vehicule UE",
      description: "Informații despre înmatricularea vehiculelor provenite din Uniunea Europeană, documentele necesare și condițiile principale.",
      link: "/vehicule-ue",
      isRoute: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      title: "Vehicule Non-UE",
      description: "Explicații despre omologare, litera K, stickerul de conformitate, documentele obligatorii și cazurile care pot fi preluate.",
      link: "/vehicule-non-ue",
      isRoute: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      title: "Cadru legal",
      description: "Înmatriculare legală în Cehia pentru non-rezidenți, diferența dintre proprietar și operator administrativ și rolul ICG.",
      link: "/cadru-legal",
      isRoute: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Costuri & RCA",
      description: "Prețuri orientative, RCA în Cehia, costuri anuale și administrarea corespondenței după înmatriculare.",
      link: "/rca",
      isRoute: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      ),
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Informații</SectionLabel>
      <SectionHeading>
        Află mai multe despre procedură
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro text */}
        <p className="text-base text-foreground leading-relaxed mb-8 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Am împărțit informațiile importante pe teme clare, pentru ca fiecare client să poată înțelege rapid condițiile, costurile și cadrul legal al procedurii.
        </p>

        {/* Grid of info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {infoCards.map((card, i) => {
            const CardWrapper = card.isRoute ? Link: "a";
            const linkProps = card.isRoute ? { to: card.link }: { href: card.link };

            return (
              <CardWrapper
                key={i}
                {...linkProps}
                className="group flex flex-col bg-slate-50 border border-slate-200 rounded-xl p-5 hover:bg-white hover:border-accent/30 hover:shadow-md transition-all"
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-primary mb-2 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1" style={{ fontFamily: "Inter, sans-serif" }}>
                  {card.description}
                </p>

                {/* Link */}
                <div className="flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-3 transition-all" style={{ fontFamily: "Archivo, sans-serif" }}>
                  <span>Vezi detalii</span>
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </Card>
    </section>
  );
}

function Pricing() {
  return (
    <section className="mb-8">
      <SectionLabel>Prețuri</SectionLabel>
      <SectionHeading>Prețuri orientative</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">

        {/* EU card */}
        <Card className="flex flex-col overflow-hidden">
          {/* Top accent bar */}
          <div className="h-1.5 bg-accent w-full" />

          <div className="p-8 flex flex-col flex-1">
            {/* Badge + title */}
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <Badge color="blue">UE</Badge>
                <h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Mașini din Uniunea Europeană
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-accent" />
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>
                Interval de preț
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                  890 €
                </span>
                <span className="text-xl font-bold text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>–</span>
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                  1.600 €
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Costurile depind de situația concretă a vehiculului și de documentele disponibile.
            </p>

            {/* Divider */}
            <div className="h-px bg-border mb-5" />

            {/* Required docs */}
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
              Documente necesare
            </p>
            <ul className="space-y-2.5 flex-1">
              {["Cartea mașinii în original", "Talonul în original"].map((doc) => (
                <li key={doc} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-accent" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Non-EU card */}
        <Card className="flex flex-col overflow-hidden border-2 border-amber-200 shadow-[0_4px_24px_rgba(245,158,11,0.10)]">
          {/* Top accent bar */}
          <div className="h-1.5 bg-amber-400 w-full" />

          <div className="p-8 flex flex-col flex-1">
            {/* Badge + title */}
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <Badge color="amber">Non-UE</Badge>
                <h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Vehicule Non-UE
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-amber-500" />
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>
                Interval de preț
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                  3.000 €
                </span>
                <span className="text-xl font-bold text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>–</span>
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                  3.500 €
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Pentru vehicule provenite inițial din afara Uniunii Europene, precum UK, America sau alte state Non-UE.
            </p>

            {/* Customs note */}
            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                <strong className="font-semibold">Taxele vamale nu sunt incluse</strong> în acest preț. Acestea se consideră deja achitate.
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-border mb-5" />

            {/* Origin countries */}
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>
              Țări de origine incluse
            </p>
            <div className="flex flex-wrap gap-2">
              {["UK", "SUA", "Canada", "Dubai", "Japonia", "Alte state Non-UE"].map((c) => (
                <span key={c} className="text-xs font-medium bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Footnote */}
      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-xl px-5 py-4 shadow-sm">
        <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          <strong className="font-semibold text-foreground">Prețurile sunt orientative.</strong>{" "}
          Confirmarea exactă se face după analiza documentelor și a situației vehiculului.
        </p>
      </div>
    </section>
  );
}

function RcaInsurance() {
  const factors = [
    "Valoarea mașinii",
    "Motorizarea",
    "Puterea",
    "Numărul de kilometri",
    "Profilul șoferului",
    "Datele introduse în sistem după înmatriculare",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Asigurare</SectionLabel>
      <SectionHeading>RCA în Cehia</SectionHeading>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/5">

          {/* Left — explanation */}
          <div className="p-7 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-primary text-base" style={{ fontFamily: "Archivo, sans-serif" }}>
                Cum se calculează RCA
              </h3>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              Asigurarea RCA se calculează{" "}
              <span className="font-semibold text-foreground">separat</span> și depinde de mai mulți factori specifici vehiculului și proprietarului:
            </p>

            <ul className="space-y-0 divide-y divide-black/[0.05]">
              {factors.map((f, i) => (
                <li key={i} className="flex items-center gap-3.5 py-3">
                  <span className="text-xs font-bold text-muted-foreground/40 w-5 shrink-0 tabular-nums text-right" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/50 shrink-0" />
                  <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{f}</span>
                </li>
              ))}
            </ul>

            {/* Experience note */}
            <div className="mt-7 flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Din experiența noastră de până acum, pentru{" "}
                <strong className="font-semibold text-slate-700">peste 200 de mașini gestionate</strong>,
                asigurările RCA în Cehia au fost, în general,{" "}
                <strong className="font-semibold text-slate-700">mult mai scăzute decât în România</strong>.
              </p>
            </div>
          </div>

          {/* Right — comparison */}
          <div className="p-7 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6" style={{ fontFamily: "Archivo, sans-serif" }}>
                Exemplu comparativ
              </p>

              {/* Romania row */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇷🇴</span>
                    <span className="text-sm font-semibold text-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>România</span>
                  </div>
                  <span className="text-base font-bold text-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>~3.400 RON / an</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-slate-400 h-2 rounded-full" style={{ width: "82%" }} />
                </div>
              </div>

              {/* Czech row */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇨🇿</span>
                    <span className="text-sm font-semibold text-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>Cehia</span>
                  </div>
                  <span className="text-base font-bold text-emerald-600" style={{ fontFamily: "Archivo, sans-serif" }}>~390 € / an</span>
                </div>
                <div className="w-full bg-emerald-50 rounded-full h-2">
                  <div className="bg-emerald-400 h-2 rounded-full" style={{ width: "38%" }} />
                </div>
              </div>

              {/* Savings callout */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-600" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <p className="text-xs text-emerald-800 leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
                  În general, <strong className="font-semibold">semnificativ mai mic</strong> față de echivalentul din România.
                </p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2.5 pt-4 border-t border-black/5">
              <Info className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Prețul exact se confirmă doar după introducerea datelor reale în sistem.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}


function AnnualCosts() {
  return (
    <section className="mb-8">
      <SectionLabel>Costuri anuale</SectionLabel>
      <SectionHeading>
        Costuri anuale după înmatricularea în Cehia
      </SectionHeading>

      <Card className="p-7 md:p-10">
        {/* Intro */}
        <p className="text-base font-semibold text-foreground mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          După înmatricularea în Cehia:
        </p>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 mb-8">

          {/* Left: No taxes checklist */}
          <div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-base text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  <strong className="font-semibold">nu există</strong> impozit auto anual pe capacitatea cilindrică
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-base text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                  <strong className="font-semibold">nu există</strong> alte taxe anuale obligatorii în Cehia
                </span>
              </li>
            </ul>
          </div>

          {/* Right: Administration cost card */}
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-blue-300 flex items-center justify-center shrink-0 shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-accent" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-primary mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Cost administrare
                </h3>
              </div>
            </div>

            {/* Price */}
            <div className="mb-4">
              <p className="text-3xl font-black text-primary mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                200 € <span className="text-lg font-semibold text-muted-foreground">/ an</span>
              </p>
            </div>

            {/* Details */}
            <ul className="space-y-2 text-sm text-slate-700" style={{ fontFamily: "Inter, sans-serif" }}>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                <span>primul an este inclus în prețul inițial al procedurii</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                <span>din al doilea an, se achită anual</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border mb-6" />

        {/* Explanation */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Acest cost acoperă partea administrativă legată de vehicul și de corespondența oficială.
        </p>

        {/* Note card */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white border border-blue-300 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-accent" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 12H16l-2 3h-4l-2-3H2.5" />
                <path d="M5.5 5.1L2 12v6c0 1.1.9 2 2 2h16a2 2 0 002-2v-6l-3.4-6.9A2 2 0 0016.8 4H7.2a2 2 0 00-1.8 1.1z" />
              </svg>
            </div>
            <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Dacă apar amenzi, notificări sau alte documente legate de numărul de înmatriculare, acestea sunt primite, gestionate administrativ și retransmise către dvs. prin poștă, cu aviz de primire.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function Transport() {
  return (
    <section className="mb-8">
      <SectionLabel>Informații practice</SectionLabel>
      <SectionHeading>Informații practice</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Card 1 — Transport */}
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Transportul vehiculului
              </h3>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Transportul mașinii este{" "}
            <span className="font-semibold text-foreground">în sarcina clientului</span>.
            La cerere, putem organiza și transportul vehiculului.
          </p>

          {/* Mandatory note */}
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mt-auto">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              <strong className="font-semibold">Obligatoriu:</strong> este necesară prezența mașinii în Cehia împreună cu{" "}
              <strong className="font-semibold">actele mașinii în original</strong>.
            </p>
          </div>
        </Card>

        {/* Card 2 — Correspondence */}
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              {/* Envelope icon */}
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-600" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-primary text-base leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                Amenzi, notificări și corespondență
              </h3>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            Dacă apar amenzi, notificări sau alte documente după înmatriculare, acestea sunt{" "}
            <span className="font-semibold text-foreground">gestionate administrativ</span>{" "}
            și retransmise către client prin{" "}
            <span className="font-semibold text-foreground">poștă, cu aviz de primire</span>.
          </p>

          {/* Process indicator */}
          <div className="mt-auto space-y-2.5">
            {[
              { step: "01", label: "Document primit de la autoritate" },
              { step: "02", label: "Procesare administrativă internă" },
              { step: "03", label: "Retransmitere către client prin poștă" },
            ].map((s) => (
              <div key={s.step} className="flex items-center gap-3">
                <span className="text-xs font-bold text-muted-foreground/40 w-5 shrink-0 tabular-nums" style={{ fontFamily: "Archivo, sans-serif" }}>
                  {s.step}
                </span>
                <div className="flex-1 flex items-center gap-2.5 bg-slate-50 rounded-lg px-3 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                  <span className="text-xs text-slate-600" style={{ fontFamily: "Inter, sans-serif" }}>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

function CadruAdministrativ() {
  const euCountries = [
    "Austria", "Belgia", "Bulgaria", "Croația", "Cipru", "Cehia", "Danemarca",
    "Estonia", "Finlanda", "Franța", "Germania", "Grecia", "Irlanda", "Italia",
    "Letonia", "Lituania", "Luxemburg", "Malta", "Olanda", "Polonia", "Portugalia",
    "România", "Slovacia", "Slovenia", "Spania", "Suedia", "Ungaria"
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Cadru administrativ</SectionLabel>
      <SectionHeading>
        Structură legală în Cehia, nu simplă circulație cu numere străine
      </SectionHeading>

      <p className="text-base text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
        În Republica Cehă, înmatricularea unui vehicul poate funcționa legal și pentru persoane care nu sunt rezidente în Cehia, dacă procedura este realizată pe documente reale și printr-o structură administrativă conformă.
      </p>

      <Card className="p-6 md:p-8">

        {/* Legal Basis */}
        <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-5 mb-6">
          <FileText className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
              Baza legală este <strong>Legea cehă nr. 56/2001 Coll.</strong>, privind condițiile de operare a vehiculelor pe drumurile publice.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
              Această lege reglementează registrul vehiculelor, proprietarul și operatorul/utilizatorul vehiculului.
            </p>
          </div>
        </div>

        {/* Important Difference */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
          <h3 className="text-base font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>
            Diferența importantă
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                <strong className="font-semibold">proprietarul</strong> poate fi clientul
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                <strong className="font-semibold">operatorul/utilizatorul administrativ</strong> poate fi o entitate din Cehia
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                <strong className="font-semibold">dreptul de proprietate nu se schimbă</strong>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                <strong className="font-semibold">nu este aceeași situație</strong> ca o persoană care circulă simplu cu numere străine fără structură administrativă clară
              </span>
            </li>
          </ul>
        </div>

        {/* EU Clarification */}
        <div className="bg-slate-50/50 border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
            Această structură este raportată la cadrul administrativ ceh și nu depinde de o procedură informală într-un alt stat UE.
          </p>

          {/* EU Country Chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            {euCountries.map((country) => (
              <span
                key={country}
                className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-600"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {country}
              </span>
            ))}
          </div>

          {/* Link to Cadru Legal */}
          <div className="pt-4 border-t border-slate-200">
            <p className="text-sm text-muted-foreground mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
              Mai multe detalii sunt explicate aici:
            </p>
            <Link
              to="/cadru-legal"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              Cadru legal
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </Card>
    </section>
  );
}

function ReservationFee() {
  return (
    <section className="mb-8">
      <SectionLabel>Transparență și planificare</SectionLabel>
      <SectionHeading>Rezervarea procedurii și analiza dosarului</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">

        {/* Standard card */}
        <Card className="flex flex-col overflow-hidden">
          {/* Top accent bar */}
          <div className="h-1.5 bg-emerald-400 w-full" />

          <div className="p-8 flex flex-col flex-1">
            {/* Badge + title */}
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <Badge color="green">Standard</Badge>
                <h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Dosare standard
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-emerald-600" />
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>
                Taxă rezervare
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                  300 €
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif" }}>
              Pentru dosare cu documente clare, vehicule UE sau non-UE verificabile.
            </p>
          </div>
        </Card>

        {/* Complex card */}
        <Card className="flex flex-col overflow-hidden border-2 border-amber-200 shadow-[0_4px_24px_rgba(245,158,11,0.10)]">
          {/* Top accent bar */}
          <div className="h-1.5 bg-amber-400 w-full" />

          <div className="p-8 flex flex-col flex-1">
            {/* Badge + title */}
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <Badge color="amber">Complex</Badge>
                <h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Dosare complexe
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-amber-500" />
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>
                Taxă rezervare
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>
                  600 €
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif" }}>
              Pentru dosare care necesită verificări suplimentare, clarificări sau analize extinse.
            </p>
          </div>
        </Card>
      </div>

      {/* Footnote */}
      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-xl px-5 py-4 shadow-sm">
        <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          <strong className="font-semibold text-foreground">Această taxă acoperă analiza inițială a dosarului</strong>{" "}
          și rezervarea procedurii pentru procesare. Taxa se deduce din costul final al procedurii.
        </p>
      </div>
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

// ─── French Navigation ────────────────────────────────────────────────────────

function FrNavigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [vehiculesOpen, setVehiculesOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setVehiculesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { label: "À propos", path: "/fr/a-propos" },
    { label: "Services", path: "/fr/services" },
    { label: "Cadre légal", path: "/fr/cadre-legal" },
    { label: "Assurance", path: "/fr/assurance" },
    { label: "TVA", path: "/fr/tva" },
    { label: "Contact", path: "/fr/contact" },
  ];

  const vehiculesItems = [
    { label: "Véhicules UE", path: "/fr/vehicules-ue" },
    { label: "Véhicules hors UE", path: "/fr/vehicules-hors-ue" },
  ];

  const isVehiculesActive = vehiculesItems.some(i => location.pathname === i.path);

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/fr" className="flex items-center gap-2.5 shrink-0">
            <img src={icgLogo} alt="ICG logo" className="w-20 h-20 object-contain" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {/* À propos */}
            <Link
              to="/fr/a-propos"
              className={`text-sm font-medium transition-colors px-3 py-1.5 rounded-lg ${
                location.pathname === "/fr/a-propos"
                  ? "text-primary bg-slate-100"
                 : "text-muted-foreground hover:text-primary hover:bg-slate-100"
              }`}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              À propos
            </Link>

            {/* Véhicules dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setVehiculesOpen(!vehiculesOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors px-3 py-1.5 rounded-lg ${
                  isVehiculesActive || vehiculesOpen
                    ? "text-primary bg-slate-100"
                   : "text-muted-foreground hover:text-primary hover:bg-slate-100"
                }`}
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Véhicules
                <svg
                  viewBox="0 0 24 24" fill="none" className={`w-3.5 h-3.5 transition-transform ${vehiculesOpen ? "rotate-180": ""}`}
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {vehiculesOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-48 bg-white rounded-xl shadow-lg border border-black/5 overflow-hidden z-50">
                  {vehiculesItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setVehiculesOpen(false)}
                      className={`block px-4 py-3 text-sm font-medium transition-colors ${
                        location.pathname === item.path
                          ? "text-primary bg-slate-100"
                         : "text-muted-foreground hover:text-primary hover:bg-slate-50"
                      }`}
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Remaining items */}
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors px-3 py-1.5 rounded-lg ${
                  location.pathname === item.path
                    ? "text-primary bg-slate-100"
                   : "text-muted-foreground hover:text-primary hover:bg-slate-100"
                }`}
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Right — Language Switcher + WhatsApp */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 border border-slate-200 rounded-lg px-2 py-1.5 bg-white">
              <Link
                to="/"
                className="text-xs font-semibold text-muted-foreground hover:text-primary px-2 py-0.5 rounded transition-colors"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                RO
              </Link>
              <span className="text-slate-300 text-xs">|</span>
              <span
                className="text-xs font-bold text-primary bg-slate-100 px-2 py-0.5 rounded"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                FR
              </span>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/40757237562"
              className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white text-sm font-bold px-6 py-3 rounded-xl"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-primary" />
            ): (
              <Menu className="w-5 h-5 text-primary" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="absolute top-[88px] left-0 right-0 bg-white rounded-b-3xl shadow-2xl mx-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {/* Language Switcher Mobile */}
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-black/5">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mr-1" style={{ fontFamily: "Archivo, sans-serif" }}>Langue: </span>
                <Link
                  to="/"
                  className="text-xs font-semibold text-muted-foreground hover:text-primary px-2.5 py-1 rounded-lg border border-slate-200 transition-colors"
                  style={{ fontFamily: "Archivo, sans-serif" }}
                >
                  RO
                </Link>
                <span className="text-slate-300 text-xs">|</span>
                <span
                  className="text-xs font-bold text-primary bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200"
                  style={{ fontFamily: "Archivo, sans-serif" }}
                >
                  FR
                </span>
              </div>

              {/* Menu Items */}
              <nav className="space-y-1 mb-6">
                {[
                  { label: "À propos", path: "/fr/a-propos" },
                  ...vehiculesItems,
                  ...menuItems,
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                      location.pathname === item.path
                        ? "bg-slate-100 text-primary"
                       : "text-muted-foreground hover:bg-slate-50 hover:text-primary"
                    }`}
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/40757237562"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white font-bold px-6 py-4 rounded-xl"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                <MessageCircle className="w-5 h-5" />
                Écrivez-nous sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── French Homepage Sections ─────────────────────────────────────────────────

function FrHero() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-3xl shadow-[0_4px_32px_rgba(0,0,0,0.08)] border border-black/5 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="px-8 py-12 md:px-12 md:py-16 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2.5 self-start mb-6">
              <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center shrink-0">
                <Car className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>
                ICG – International Capital Group s.r.o.
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-primary leading-[1.12] mb-5" style={{ fontFamily: "Archivo, sans-serif" }}>
              Immatriculation de véhicules en Tchéquie pour voitures{" "}
              <span className="relative inline-block">
                <span className="relative z-10">UE et hors UE</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-accent/15 rounded-sm -z-0" />
              </span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed mb-6 max-w-md" style={{ fontFamily: "Inter, sans-serif" }}>
              Informations importantes sur les documents, l'homologation, les coûts, l'assurance et les conditions obligatoires pour la prise en charge du dossier.
            </p>
            <div className="w-10 h-px bg-border mb-6" />
            <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4 mb-8 max-w-md">
              <Shield className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                Nous travaillons uniquement sur des dossiers clairs, avec des documents originaux complets et des procédures légales. Cette page vous aide à comprendre à l'avance si votre véhicule peut être analysé pour la procédure d'immatriculation en Tchéquie.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/40757237562"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] active:scale-[0.98] transition-all text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-emerald-200"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                <MessageCircle className="w-4 h-4" />
                Contactez-nous sur WhatsApp
              </a>
              <Link
                to="/fr/cadre-legal"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-primary font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                <ChevronRight className="w-4 h-4 text-accent" />
                Voir les conditions importantes
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/40 border-l border-black/5 px-10 py-12 min-h-[380px]">
            <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #1B2B4B 1px, transparent 0)", backgroundSize: "24px 24px" }} />
            <div className="relative w-full max-w-sm"><HeroIllustration /></div>
            <div className="absolute top-8 right-8 flex flex-col gap-2">
              {[
                { icon: <CheckCircle className="w-3 h-3 text-emerald-600" />, label: "100% légal" },
                { icon: <Globe className="w-3 h-3 text-accent" />, label: "UE & Hors UE" },
              ].map((chip) => (
                <div key={chip.label} className="flex items-center gap-1.5 bg-white border border-black/5 shadow-sm rounded-full px-3 py-1.5">
                  {chip.icon}
                  <span className="text-xs font-semibold text-primary" style={{ fontFamily: "Archivo, sans-serif" }}>{chip.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-black/5 bg-slate-50 px-8 md:px-12 py-4">
          <div className="flex flex-wrap items-center gap-6 md:gap-10">
            {[
              { icon: <FileText className="w-4 h-4 text-accent" />, label: "Documents originaux uniquement" },
              { icon: <Shield className="w-4 h-4 text-emerald-600" />, label: "Procédures strictement légales" },
              { icon: <Clock className="w-4 h-4 text-slate-400" />, label: "Délais et coûts clairs" },
              { icon: <Globe className="w-4 h-4 text-accent" />, label: "Véhicules UE et hors UE" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                {item.icon}
                <span className="text-xs font-medium text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FrWhoIsItFor() {
  const groups = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20" /><path d="M7 15h4" /><path d="M15 15h2" />
        </svg>
      ),
      iconBg: "bg-blue-50 text-blue-500",
      title: "Voitures de France avec taxe annuelle élevée",
      desc: "Le service est principalement destiné aux propriétaires de véhicules de France pour lesquels la taxe annuelle sur la cylindrée est très élevée.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="13" y2="17" />
        </svg>
      ),
      iconBg: "bg-indigo-50 text-indigo-500",
      title: "Véhicules avec documents originaux complets",
      desc: "Pour toute procédure, il est obligatoire que la voiture soit présente en Tchéquie avec les documents originaux du véhicule.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" />
        </svg>
      ),
      iconBg: "bg-emerald-50 text-emerald-500",
      title: "Dossiers clairs et vérifiables",
      desc: "Nous ne prenons pas en charge des cas incertains, incomplets ou peu clairs. Nous travaillons uniquement avec de vrais documents vérifiables et des procédures légales.",
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Pour qui</SectionLabel>
      <SectionHeading>Pour qui est ce service ?</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {groups.map((g, i) => (
          <Card key={i} className="p-6 flex flex-col gap-4 hover:shadow-[0_4px_24px_rgba(0,0,0,0.09)] transition-shadow">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${g.iconBg}`}>{g.icon}</div>
            <div>
              <h3 className="font-bold text-primary text-base mb-2 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>{g.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{g.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function FrHowItWorks() {
  const steps = [
    {
      number: "1", title: "Envoi des documents",
      description: "Nous analysons les documents du véhicule, la provenance, le VIN et la situation administrative.",
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="13" y2="17" /></svg>),
    },
    {
      number: "2", title: "Vérification de la faisabilité",
      description: "Tous les cas ne peuvent pas être traités. La confirmation se fait uniquement après vérification des documents.",
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>),
    },
    {
      number: "3", title: "Le véhicule arrive en Tchéquie",
      description: "La présence de la voiture et des documents originaux est obligatoire pour la procédure.",
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4" /><circle cx="5.5" cy="17.5" r="2.5" /><circle cx="18.5" cy="17.5" r="2.5" /></svg>),
    },
    {
      number: "4", title: "Réalisation de la procédure administrative",
      description: "Le dossier est géré selon la structure applicable et les documents réels du véhicule.",
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>),
    },
    {
      number: "5", title: "Réception des documents",
      description: "Après l'immatriculation, les communications administratives sont gérées conformément à la procédure.",
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>),
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Processus</SectionLabel>
      <SectionHeading>Comment fonctionne la procédure</SectionHeading>
      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-10 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          La procédure commence toujours par la vérification des documents. Chaque dossier est analysé individuellement, en fonction des documents du véhicule, du pays d'origine et de la situation administrative.
        </p>
        <div className="hidden md:block">
          <div className="relative">
            <div className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" style={{ left: "5%", right: "5%" }} />
            <div className="relative grid grid-cols-5 gap-4">
              {steps.map((step, i) => (
                <div key={i} className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 w-10 h-10 rounded-full bg-accent text-white font-black text-sm flex items-center justify-center mb-4 shadow-sm" style={{ fontFamily: "Archivo, sans-serif" }}>{step.number}</div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-3 text-accent">{step.icon}</div>
                  <h3 className="text-sm font-bold text-primary mb-2 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="md:hidden space-y-3">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <div className="w-6 h-6 rounded-full bg-accent text-white font-black text-[10px] flex items-center justify-center shadow-sm" style={{ fontFamily: "Archivo, sans-serif" }}>{step.number}</div>
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-accent"><div className="scale-75">{step.icon}</div></div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-primary mb-1 leading-tight" style={{ fontFamily: "Archivo, sans-serif" }}>{step.title}</h3>
                  <p className="text-[10px] text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{step.description}</p>
                </div>
              </div>
              {i < steps.length - 1 && <div className="w-px h-2 bg-slate-200 ml-3 my-0.5" />}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function FrLearnMore() {
  const infoCards = [
    {
      title: "Véhicules UE",
      description: "Informations sur l'immatriculation des véhicules provenant de l'Union européenne, les documents nécessaires et les principales conditions.",
      link: "/fr/vehicules-ue", isRoute: true,
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>),
    },
    {
      title: "Véhicules hors UE",
      description: "Explications sur l'homologation, la lettre K, l'autocollant de conformité, les documents obligatoires et les cas pouvant être pris en charge.",
      link: "/fr/vehicules-hors-ue", isRoute: true,
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>),
    },
    {
      title: "Cadre légal",
      description: "Immatriculation légale en Tchéquie pour les non-résidents, la différence entre propriétaire et opérateur administratif et le rôle d'ICG.",
      link: "/fr/cadre-legal", isRoute: true,
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>),
    },
    {
      title: "Coûts & Assurance",
      description: "Prix indicatifs, assurance en Tchéquie, coûts annuels et gestion de la correspondance après immatriculation.",
      link: "/fr/assurance", isRoute: true,
      icon: (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>),
    },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Informations</SectionLabel>
      <SectionHeading>En savoir plus sur la procédure</SectionHeading>
      <Card className="p-7 md:p-10">
        <p className="text-base text-foreground leading-relaxed mb-8 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Nous avons organisé les informations importantes par thèmes clairs, afin que chaque client puisse rapidement comprendre les conditions, les coûts et le cadre légal de la procédure.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {infoCards.map((card, i) => (
            <Link
              key={i}
              to={card.link}
              className="group flex flex-col bg-slate-50 border border-slate-200 rounded-xl p-5 hover:bg-white hover:border-accent/30 hover:shadow-md transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-accent group-hover:bg-accent group-hover:text-white transition-colors">{card.icon}</div>
              <h3 className="text-base font-bold text-primary mb-2 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>{card.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1" style={{ fontFamily: "Inter, sans-serif" }}>{card.description}</p>
              <div className="flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-3 transition-all" style={{ fontFamily: "Archivo, sans-serif" }}>
                <span>Voir les détails</span>
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </section>
  );
}

function FrRcaInsurance() {
  const factors = [
    "Valeur de la voiture", "Motorisation", "Puissance", "Nombre de kilomètres",
    "Profil du conducteur", "Données introduites dans le système après immatriculation",
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Assurance</SectionLabel>
      <SectionHeading>Assurance en Tchéquie</SectionHeading>
      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/5">
          <div className="p-7 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-primary/8 flex items-center justify-center shrink-0"><Shield className="w-5 h-5 text-primary" /></div>
              <h3 className="font-bold text-primary text-base" style={{ fontFamily: "Archivo, sans-serif" }}>Comment se calcule l'assurance</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
              L'assurance est calculée <span className="font-semibold text-foreground">séparément</span> et dépend de plusieurs facteurs spécifiques au véhicule et au propriétaire:
            </p>
            <ul className="space-y-0 divide-y divide-black/[0.05]">
              {factors.map((f, i) => (
                <li key={i} className="flex items-center gap-3.5 py-3">
                  <span className="text-xs font-bold text-muted-foreground/40 w-5 shrink-0 tabular-nums text-right" style={{ fontFamily: "Archivo, sans-serif" }}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/50 shrink-0" />
                  <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
                D'après notre expérience, pour <strong className="font-semibold text-slate-700">plus de 200 voitures gérées</strong>, les assurances en Tchéquie ont été, en général, <strong className="font-semibold text-slate-700">nettement moins élevées qu'en France</strong>.
              </p>
            </div>
          </div>
          <div className="p-7 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6" style={{ fontFamily: "Archivo, sans-serif" }}>Exemple comparatif</p>
              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="text-lg">🇫🇷</span><span className="text-sm font-semibold text-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>France</span></div>
                  <span className="text-base font-bold text-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>~700 € / année</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2"><div className="bg-slate-400 h-2 rounded-full" style={{ width: "82%" }} /></div>
              </div>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="text-lg">🇨🇿</span><span className="text-sm font-semibold text-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>Tchéquie</span></div>
                  <span className="text-base font-bold text-emerald-600" style={{ fontFamily: "Archivo, sans-serif" }}>~390 € / année</span>
                </div>
                <div className="w-full bg-emerald-50 rounded-full h-2"><div className="bg-emerald-400 h-2 rounded-full" style={{ width: "38%" }} /></div>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-600" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
                </div>
                <p className="text-xs text-emerald-800 leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>En général, <strong className="font-semibold">significativement moins élevé</strong> qu'en France.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 pt-4 border-t border-black/5">
              <Info className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>Le prix exact est confirmé uniquement après introduction des données réelles dans le système.</p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}

function FrAnnualCosts() {
  return (
    <section className="mb-8">
      <SectionLabel>Coûts annuels</SectionLabel>
      <SectionHeading>Coûts annuels après l'immatriculation en Tchéquie</SectionHeading>
      <Card className="p-7 md:p-10">
        <p className="text-base font-semibold text-foreground mb-6" style={{ fontFamily: "Inter, sans-serif" }}>Après l'immatriculation en Tchéquie:</p>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 mb-8">
          <div>
            <ul className="space-y-4">
              {[
                "il n'existe <strong>pas</strong> de taxe automobile annuelle sur la cylindrée",
                "il n'existe <strong>pas</strong> d'autres taxes annuelles obligatoires en Tchéquie",
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-emerald-600" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <span className="text-base text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }} dangerouslySetInnerHTML={{ __html: text }} />
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-blue-300 flex items-center justify-center shrink-0 shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-accent" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
              </div>
              <h3 className="text-sm font-bold text-primary mb-1 mt-2" style={{ fontFamily: "Archivo, sans-serif" }}>Coût de gestion</h3>
            </div>
            <p className="text-3xl font-black text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>200 € <span className="text-lg font-semibold text-muted-foreground">/ année</span></p>
            <ul className="space-y-2 text-sm text-slate-700" style={{ fontFamily: "Inter, sans-serif" }}>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" /><span>la première année est incluse dans le prix initial de la procédure</span></li>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" /><span>à partir de la deuxième année, elle est payée annuellement</span></li>
            </ul>
          </div>
        </div>
        <div className="w-full h-px bg-border mb-6" />
        <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>Ce coût couvre la partie administrative liée au véhicule et à la correspondance officielle.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white border border-blue-300 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-accent" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 12H16l-2 3h-4l-2-3H2.5" /><path d="M5.5 5.1L2 12v6c0 1.1.9 2 2 2h16a2 2 0 002-2v-6l-3.4-6.9A2 2 0 0016.8 4H7.2a2 2 0 00-1.8 1.1z" /></svg>
            </div>
            <p className="text-sm text-blue-900 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>Si des amendes, notifications ou autres documents liés au numéro d'immatriculation se présentent, ils sont reçus, gérés administrativement et retransmis vers vous par courrier, avec accusé de réception.</p>
          </div>
        </div>
      </Card>
    </section>
  );
}

function FrPricing() {
  return (
    <section className="mb-8">
      <SectionLabel>Prix</SectionLabel>
      <SectionHeading>Prix indicatifs</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <Card className="flex flex-col overflow-hidden">
          <div className="h-1.5 bg-accent w-full" />
          <div className="p-8 flex flex-col flex-1">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div><Badge color="blue">UE</Badge><h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>Voitures de l'Union européenne</h3></div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0"><Globe className="w-5 h-5 text-accent" /></div>
            </div>
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>Fourchette de prix</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>890 €</span>
                <span className="text-xl font-bold text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>–</span>
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>1 600 €</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>Les coûts dépendent de la situation concrète du véhicule et des documents disponibles.</p>
            <div className="h-px bg-border mb-5" />
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>Documents nécessaires</p>
            <ul className="space-y-2.5 flex-1">
              {["La carte grise originale", "Le certificat d'immatriculation original"].map((doc) => (
                <li key={doc} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-accent" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <span className="text-sm text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="flex flex-col overflow-hidden border-2 border-amber-200 shadow-[0_4px_24px_rgba(245,158,11,0.10)]">
          <div className="h-1.5 bg-amber-400 w-full" />
          <div className="p-8 flex flex-col flex-1">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div><Badge color="amber">Hors UE</Badge><h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>Véhicules hors UE</h3></div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0"><Globe className="w-5 h-5 text-amber-500" /></div>
            </div>
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>Fourchette de prix</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>3 000 €</span>
                <span className="text-xl font-bold text-muted-foreground" style={{ fontFamily: "Archivo, sans-serif" }}>–</span>
                <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>3 500 €</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>Pour les véhicules provenant initialement de l'extérieur de l'Union européenne, tels que le Royaume-Uni, les États-Unis ou d'autres États hors UE.</p>
            <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}><strong className="font-semibold">Les droits de douane ne sont pas inclus</strong> dans ce prix. Ils sont considérés comme déjà acquittés.</p>
            </div>
            <div className="h-px bg-border mb-5" />
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3" style={{ fontFamily: "Archivo, sans-serif" }}>Pays d'origine inclus</p>
            <div className="flex flex-wrap gap-2">
              {["UK", "USA", "Canada", "Dubai", "Japon", "Autres États hors UE"].map((c) => (
                <span key={c} className="text-xs font-medium bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded-full" style={{ fontFamily: "Archivo, sans-serif" }}>{c}</span>
              ))}
            </div>
          </div>
        </Card>
      </div>
      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-xl px-5 py-4 shadow-sm">
        <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          <strong className="font-semibold text-foreground">Les prix sont indicatifs.</strong>{" "}La confirmation exacte se fait après analyse des documents et de la situation du véhicule.
        </p>
      </div>
    </section>
  );
}

function FrTransport() {
  return (
    <section className="mb-8">
      <SectionLabel>Informations pratiques</SectionLabel>
      <SectionHeading>Informations pratiques</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center shrink-0"><Truck className="w-5 h-5 text-slate-600" /></div>
            <h3 className="font-bold text-primary text-base leading-snug mt-2.5" style={{ fontFamily: "Archivo, sans-serif" }}>Transport du véhicule</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>Le transport de la voiture est <span className="font-semibold text-foreground">à la charge du client</span>. Sur demande, nous pouvons également organiser le transport du véhicule.</p>
          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mt-auto">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}><strong className="font-semibold">Obligatoire:</strong> la présence de la voiture en Tchéquie avec les <strong className="font-semibold">documents originaux</strong> est requise.</p>
          </div>
        </Card>
        <Card className="p-7 md:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-600" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
            </div>
            <h3 className="font-bold text-primary text-base leading-snug mt-2.5" style={{ fontFamily: "Archivo, sans-serif" }}>Amendes, notifications et correspondance</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>Si des amendes, notifications ou autres documents apparaissent après l'immatriculation, ils sont <span className="font-semibold text-foreground">gérés administrativement</span> et retransmis au client par <span className="font-semibold text-foreground">courrier, avec accusé de réception</span>.</p>
          <div className="mt-auto space-y-2.5">
            {[
              { step: "01", label: "Document reçu de l'autorité" },
              { step: "02", label: "Traitement administratif interne" },
              { step: "03", label: "Retransmission au client par courrier" },
            ].map((s) => (
              <div key={s.step} className="flex items-center gap-3">
                <span className="text-xs font-bold text-muted-foreground/40 w-5 shrink-0 tabular-nums" style={{ fontFamily: "Archivo, sans-serif" }}>{s.step}</span>
                <div className="flex-1 flex items-center gap-2.5 bg-slate-50 rounded-lg px-3 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                  <span className="text-xs text-slate-600" style={{ fontFamily: "Inter, sans-serif" }}>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

function FrCadreAdministratif() {
  const euCountries = [
    "Autriche", "Belgique", "Bulgarie", "Croatie", "Chypre", "Tchéquie", "Danemark",
    "Estonie", "Finlande", "France", "Allemagne", "Grèce", "Irlande", "Italie",
    "Lettonie", "Lituanie", "Luxembourg", "Malte", "Pays-Bas", "Pologne", "Portugal",
    "Slovaquie", "Slovénie", "Espagne", "Suède", "Hongrie"
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Cadre administratif</SectionLabel>
      <SectionHeading>Structure légale en Tchéquie, pas une simple circulation avec des plaques étrangères</SectionHeading>
      <p className="text-base text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
        En République Tchèque, l'immatriculation d'un véhicule peut fonctionner légalement pour des personnes non résidentes en Tchéquie, si la procédure est réalisée sur de vrais documents et via une structure administrative conforme.
      </p>
      <Card className="p-6 md:p-8">
        <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-5 mb-6">
          <FileText className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>La base légale est la <strong>loi tchèque n° 56/2001 Coll.</strong>, relative aux conditions d'exploitation des véhicules sur les voies publiques.</p>
            <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>Cette loi réglemente le registre des véhicules, le propriétaire et l'opérateur/utilisateur du véhicule.</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
          <h3 className="text-base font-bold text-primary mb-4" style={{ fontFamily: "Archivo, sans-serif" }}>La différence importante</h3>
          <ul className="space-y-3">
            {[
              "le <strong>propriétaire</strong> peut être le client",
              "l'<strong>opérateur/utilisateur administratif</strong> peut être une entité tchèque",
              "le <strong>droit de propriété ne change pas</strong>",
              "ce <strong>n'est pas la même situation</strong> qu'une personne circulant simplement avec des plaques étrangères sans structure administrative claire",
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm text-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }} dangerouslySetInnerHTML={{ __html: text }} />
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-50/50 border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-foreground leading-relaxed mb-4" style={{ fontFamily: "Inter, sans-serif" }}>Cette structure est rapportée au cadre administratif tchèque et ne dépend pas d'une procédure informelle dans un autre État de l'UE.</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {euCountries.map((country) => (
              <span key={country} className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-600" style={{ fontFamily: "Inter, sans-serif" }}>{country}</span>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-200">
            <p className="text-sm text-muted-foreground mb-2" style={{ fontFamily: "Inter, sans-serif" }}>Plus de détails sont expliqués ici:</p>
            <Link to="/fr/cadre-legal" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors" style={{ fontFamily: "Archivo, sans-serif" }}>
              Cadre légal<ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Card>
    </section>
  );
}

function FrReservationFee() {
  return (
    <section className="mb-8">
      <SectionLabel>Transparence et planification</SectionLabel>
      <SectionHeading>Réservation de la procédure et analyse du dossier</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <Card className="flex flex-col overflow-hidden">
          <div className="h-1.5 bg-emerald-400 w-full" />
          <div className="p-8 flex flex-col flex-1">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div><Badge color="green">Standard</Badge><h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>Dossiers standard</h3></div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0"><FileText className="w-5 h-5 text-emerald-600" /></div>
            </div>
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>Frais de réservation</p>
              <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>300 €</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif" }}>Pour les dossiers avec documents clairs, véhicules UE ou hors UE vérifiables.</p>
          </div>
        </Card>
        <Card className="flex flex-col overflow-hidden border-2 border-amber-200 shadow-[0_4px_24px_rgba(245,158,11,0.10)]">
          <div className="h-1.5 bg-amber-400 w-full" />
          <div className="p-8 flex flex-col flex-1">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div><Badge color="amber">Complexe</Badge><h3 className="font-bold text-primary text-xl mt-3 leading-snug" style={{ fontFamily: "Archivo, sans-serif" }}>Dossiers complexes</h3></div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0"><AlertCircle className="w-5 h-5 text-amber-500" /></div>
            </div>
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5" style={{ fontFamily: "Archivo, sans-serif" }}>Frais de réservation</p>
              <span className="text-3xl font-black text-primary tracking-tight" style={{ fontFamily: "Archivo, sans-serif" }}>600 €</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1" style={{ fontFamily: "Inter, sans-serif" }}>Pour les dossiers nécessitant des vérifications supplémentaires, des clarifications ou des analyses étendues.</p>
          </div>
        </Card>
      </div>
      <div className="flex items-start gap-3 bg-white border border-black/5 rounded-xl px-5 py-4 shadow-sm">
        <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          <strong className="font-semibold text-foreground">Ces frais couvrent l'analyse initiale du dossier</strong>{" "}et la réservation de la procédure pour traitement. Les frais sont déduits du coût final de la procédure.
        </p>
      </div>
    </section>
  );
}

function FrFAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const faqs = [
    { question: "Puis-je effectuer la procédure si je ne suis pas résident en Tchéquie ?", answer: "Oui. L'immatriculation peut fonctionner légalement pour des personnes non résidentes en Tchéquie, si la procédure est réalisée correctement, sur de vrais documents et via une structure administrative conforme." },
    { question: "La voiture passe-t-elle au nom de la société ?", answer: "Non. Le client reste propriétaire de la voiture. ICG peut avoir uniquement un rôle administratif, selon la structure applicable au dossier." },
    { question: "La présence de la voiture en Tchéquie est-elle obligatoire ?", answer: "Oui. Pour la procédure, la présence du véhicule en Tchéquie est obligatoire, avec les documents originaux de la voiture." },
    { question: "La procédure peut-elle être effectuée avec des copies des documents ?", answer: "Non. Pour la procédure, les documents originaux complets sont nécessaires. Nous ne travaillons pas avec des photos, copies ou documents partiels à la place des originaux." },
    { question: "Les droits de douane sont-ils inclus dans le prix ?", answer: "Non. Pour les véhicules hors UE, les droits de douane ne sont pas inclus dans les prix indicatifs et sont considérés comme déjà acquittés, le cas échéant." },
    { question: "Toutes les voitures peuvent-elles être prises en charge ?", answer: "Non. Chaque dossier est analysé individuellement. Nous ne prenons pas en charge des cas incertains, incomplets, peu clairs ou sans documents originaux complets." },
  ];

  return (
    <section className="mb-8">
      <SectionLabel>Questions fréquentes</SectionLabel>
      <SectionHeading>Ce que les clients demandent le plus souvent</SectionHeading>
      <Card className="p-7 md:p-10">
        <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-3xl" style={{ fontFamily: "Inter, sans-serif" }}>
          Nous avons rassemblé quelques questions importantes sur la procédure, les documents, la présence de la voiture en Tchéquie et le cadre légal.
        </p>
        <div className="space-y-0 divide-y divide-black/5">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="py-5">
                <button onClick={() => setOpenIndex(isOpen ? null: i)} className="w-full flex items-start justify-between gap-4 text-left group">
                  <h3 className="text-base font-semibold text-primary leading-snug group-hover:text-accent transition-colors" style={{ fontFamily: "Archivo, sans-serif" }}>{faq.question}</h3>
                  <div className="shrink-0 w-6 h-6 rounded-full bg-slate-100 group-hover:bg-accent/10 flex items-center justify-center transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" className={`w-4 h-4 text-accent transition-transform ${isOpen ? "rotate-45": ""}`} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </button>
                {isOpen && <div className="mt-4 pr-10"><p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{faq.answer}</p></div>}
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}

function FrWhatsAppCTA() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-3xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] border border-black/5 overflow-hidden">
        <div className="px-8 py-12 md:px-16 md:py-14">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-primary leading-[1.15] mb-5" style={{ fontFamily: "Archivo, sans-serif" }}>Vous avez un dossier à vérifier ?</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-7 max-w-xl mx-auto" style={{ fontFamily: "Inter, sans-serif" }}>
              Envoyez-nous les documents principaux du véhicule, et nous analyserons si la procédure peut être lancée légalement et correctement.
            </p>
            <a href="https://wa.me/40757237562" className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-sm" style={{ fontFamily: "Archivo, sans-serif" }}>
              <MessageCircle className="w-4 h-4" />
              Vérifier le dossier sur WhatsApp
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 pt-6 border-t border-black/5">
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center"><FileText className="w-4 h-4 text-primary" /></div>
              <span className="text-xs font-medium text-slate-600" style={{ fontFamily: "Inter, sans-serif" }}>Documents</span>
            </div>
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-400" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-blue-300 flex items-center justify-center"><Shield className="w-4 h-4 text-accent" /></div>
              <span className="text-xs font-medium text-blue-700" style={{ fontFamily: "Inter, sans-serif" }}>Analyse</span>
            </div>
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-slate-400" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>
              <span className="text-xs font-medium text-emerald-700" style={{ fontFamily: "Inter, sans-serif" }}>Réponse</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FrHomePageContent() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <FrHero />
      <FrWhoIsItFor />
      <FrHowItWorks />
      <FrLearnMore />
      <FrRcaInsurance />
      <FrAnnualCosts />
      <FrPricing />
      <FrTransport />
      <FrCadreAdministratif />
      <FrReservationFee />
      <FrFAQ />
      <FrWhatsAppCTA />
      <footer className="mt-4 pb-8 text-center">
        <p className="text-xs text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>© 2026 International Capital Group</p>
      </footer>
    </main>
  );
}

// ─── French Layout Wrapper ────────────────────────────────────────────────────

function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FrNavigation />
      {children}
    </>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

function BackToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Înapoi sus"
      className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center transition-all duration-300 hover:bg-primary/90 active:scale-95 ${
        visible ? "opacity-100 translate-y-0": "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const menuItems = [
    { label: "Despre ICG", path: "/despre-icg" },
    { label: "Vehicule non-UE", path: "/vehicule-non-ue" },
    { label: "Vehicule UE", path: "/vehicule-ue" },
    { label: "Servicii", path: "/servicii" },
    { label: "Cadru Legal", path: "/cadru-legal" },
    { label: "RCA", path: "/rca" },
    { label: "TVA", path: "/tva" },
    { label: "Contact", path: "/contact" },
  ];

  // Close mobile menu when route changes
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src={icgLogo} alt="ICG logo" className="w-20 h-20 object-contain" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors px-3 py-1.5 rounded-lg ${
                  location.pathname === item.path
                    ? "text-primary bg-slate-100"
                   : "text-muted-foreground hover:text-primary hover:bg-slate-100"
                }`}
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Right — Language Switcher + WhatsApp */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 border border-slate-200 rounded-lg px-2 py-1.5 bg-white">
              <span
                className="text-xs font-bold text-primary bg-slate-100 px-2 py-0.5 rounded"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                RO
              </span>
              <span className="text-slate-300 text-xs">|</span>
              <Link
                to="/fr"
                className="text-xs font-semibold text-muted-foreground hover:text-primary px-2 py-0.5 rounded transition-colors"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                FR
              </Link>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/40757237562"
              className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white text-sm font-bold px-6 py-3 rounded-xl"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-primary" />
            ): (
              <Menu className="w-5 h-5 text-primary" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="absolute top-[88px] left-0 right-0 bg-white rounded-b-3xl shadow-2xl mx-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Menu Items */}
            <div className="p-6">
              {/* Language Switcher Mobile */}
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-black/5">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mr-1" style={{ fontFamily: "Archivo, sans-serif" }}>Limbă:</span>
                <span
                  className="text-xs font-bold text-primary bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200"
                  style={{ fontFamily: "Archivo, sans-serif" }}
                >
                  RO
                </span>
                <span className="text-slate-300 text-xs">|</span>
                <Link
                  to="/fr"
                  className="text-xs font-semibold text-muted-foreground hover:text-primary px-2.5 py-1 rounded-lg border border-slate-200 transition-colors"
                  style={{ fontFamily: "Archivo, sans-serif" }}
                >
                  FR
                </Link>
              </div>

              <nav className="space-y-1 mb-6">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                      location.pathname === item.path
                        ? "bg-slate-100 text-primary"
                       : "text-muted-foreground hover:bg-slate-50 hover:text-primary"
                    }`}
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/40757237562"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white font-bold px-6 py-4 rounded-xl"
                style={{ fontFamily: "Archivo, sans-serif" }}
              >
                <MessageCircle className="w-5 h-5" />
                Scrie-ne pe WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <Hero />
      <div id="pentru-cine"><WhoIsItFor /></div>
      <HowItWorks />
      <LearnMore />
      <div id="rca"><RcaInsurance /></div>
      <AnnualCosts />
      <div id="preturi"><Pricing /></div>
      <Transport />
      <CadruAdministrativ />
      <ReservationFee />
      <FAQ />
      <div id="contact"><WhatsAppCTA /></div>

      {/* Footer */}
      <footer className="mt-4 pb-8 text-center">
        <p className="text-xs text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
          © 2026 International Capital Group
        </p>
      </footer>
    </main>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────

function AppContent() {
  const location = useLocation();
  const isFr = location.pathname === "/fr" || location.pathname.startsWith("/fr/");

  return (
    <div className="min-h-screen bg-background overflow-x-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
      <BackToTop />
      {!isFr && <Navigation />}
      <Routes>
        <Route path="/fr" element={<FrLayout><FrHomePageContent /></FrLayout>} />
        <Route path="/fr/a-propos" element={<FrLayout><FrDespreICG /></FrLayout>} />
        <Route path="/fr/vehicules-ue" element={<FrLayout><FrVehiculeUE /></FrLayout>} />
        <Route path="/fr/vehicules-hors-ue" element={<FrLayout><FrNonUE /></FrLayout>} />
        <Route path="/fr/services" element={<FrLayout><FrServicii /></FrLayout>} />
        <Route path="/fr/cadre-legal" element={<FrLayout><FrCadruLegal /></FrLayout>} />
        <Route path="/fr/couts-rca" element={<FrLayout><FrRCAPage /></FrLayout>} />
        <Route path="/fr/assurance" element={<FrLayout><FrRCAPage /></FrLayout>} />
        <Route path="/fr/tva" element={<FrLayout><FrTVA /></FrLayout>} />
        <Route path="/fr/contact" element={<FrLayout><FrContact /></FrLayout>} />
        <Route path="/" element={<HomePage />} />
        <Route path="/despre-icg" element={<DespreICG />} />
        <Route path="/vehicule-non-ue" element={<NonUE />} />
        <Route path="/non-ue" element={<NonUE />} />
        <Route path="/vehicule-ue" element={<VehiculeUE />} />
        <Route path="/servicii" element={<Servicii />} />
        <Route path="/cadru-legal" element={<CadruLegal />} />
        <Route path="/rca" element={<RCAPage />} />
        <Route path="/tva" element={<TVA />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
