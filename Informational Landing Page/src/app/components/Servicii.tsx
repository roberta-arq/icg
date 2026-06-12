import React from "react";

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

export default function Servicii() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <SectionLabel>Servicii</SectionLabel>
        <SectionHeading>Serviciile noastre</SectionHeading>
        <p className="text-base text-muted-foreground leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          Conținut în curs de dezvoltare.
        </p>
      </main>
    </div>
  );
}
