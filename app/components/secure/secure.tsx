"use client";

import {
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

export default function Secure() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-24 px-6">

      {/* GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-violet-100 blur-3xl rounded-full opacity-60" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-fuchsia-100 blur-3xl rounded-full opacity-60" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">

        {/* ICON CONTAINER */}
        <div className="relative mb-10">

          {/* GLOW */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-fuchsia-400 blur-3xl opacity-30 rounded-full scale-125" />

          {/* ICON */}
          <div className="relative w-28 h-28 rounded-[32px] bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-[0_20px_60px_rgba(139,92,246,0.35)]">

            <ShieldCheck className="w-14 h-14 text-white" />

          </div>

        </div>

        {/* BADGE */}
        <div className="inline-flex items-center gap-3 bg-violet-50 border border-violet-100 px-5 py-3 rounded-full mb-8">

          <LockKeyhole className="w-5 h-5 text-violet-600" />

          <span className="text-violet-700 font-medium">
            Protección avanzada
          </span>

        </div>

        {/* TITLE */}
        <h2 className="text-5xl sm:text-7xl md:text-8xl font-black leading-[1.05] tracking-tight mb-8">

          <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
            100% Seguro
          </span>

        </h2>

        {/* DESCRIPTION */}
        <p className="text-xl sm:text-3xl md:text-4xl text-[#111111] max-w-4xl leading-snug font-medium">

          Tu información está protegida
          con los más altos estándares
          de seguridad y privacidad digital.

        </p>

        {/* FEATURES */}
        <div className="flex flex-wrap items-center justify-center gap-5 mt-14">

          <div className="bg-violet-50 border border-violet-100 px-6 py-4 rounded-2xl text-violet-700 font-semibold">
            🔒 Datos protegidos
          </div>

          <div className="bg-fuchsia-50 border border-fuchsia-100 px-6 py-4 rounded-2xl text-fuchsia-700 font-semibold">
            🛡️ Seguridad avanzada
          </div>

          <div className="bg-pink-50 border border-pink-100 px-6 py-4 rounded-2xl text-pink-700 font-semibold">
            ⚡ Protección 24/7
          </div>

        </div>

      </div>

    </section>
  );
}