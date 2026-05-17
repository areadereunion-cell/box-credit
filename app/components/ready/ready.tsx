"use client";

import { ArrowRight } from "lucide-react";

export default function ReadySection() {
  return (
    <section className="w-full bg-gradient-to-r from-violet-700 via-fuchsia-600 to-purple-700 py-20 px-6 text-center relative overflow-hidden">

      {/* GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[280px] h-[280px] bg-white/10 blur-3xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[280px] h-[280px] bg-black/10 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-3xl mx-auto">

        <h2 className="text-white text-4xl md:text-6xl font-bold mb-4 leading-tight">
          ¿Listo para comenzar?
        </h2>

        <p className="text-white/85 text-lg md:text-xl mb-10 leading-relaxed">
          Obtén tu préstamo hoy mismo y cumple tus objetivos financieros
        </p>

        <a
          href="/yupicash.apk"
          download
          className="group inline-flex items-center gap-3 bg-black text-white px-10 py-4 rounded-full text-lg md:text-xl font-semibold hover:bg-[#111111] transition-all duration-300 hover:scale-105 shadow-[0_15px_50px_rgba(0,0,0,0.35)]"
        >
          SOLICITAR AHORA

          <ArrowRight
            size={26}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-white/90 text-sm md:text-base">

          <div className="bg-white/10 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full">
            ⚡ Sin compromiso
          </div>

          <div className="bg-white/10 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full">
            💜 Respuesta inmediata
          </div>

          <div className="bg-white/10 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full">
            🛡️ Soporte 24/7
          </div>

        </div>

      </div>

    </section>
  );
}