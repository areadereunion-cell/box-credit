"use client";

import React from "react";
import {
  ArrowUpRight,
  Download,
} from "lucide-react";

export default function Header() {
  return (
    <header
      className="relative w-full min-h-screen overflow-hidden bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage: "url('/header.jpg')",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-[#07010f]/75" />

      {/* GLOWS */}
      <div className="absolute top-[-150px] left-[-120px] w-[420px] h-[420px] bg-violet-600/25 blur-3xl rounded-full" />

      <div className="absolute bottom-[-150px] right-[-120px] w-[420px] h-[420px] bg-fuchsia-600/20 blur-3xl rounded-full" />

      {/* GRID */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-20 w-full flex flex-col lg:flex-row items-center justify-between gap-16">

        {/* IZQUIERDA */}
        <div className="flex-1 max-w-2xl">

          {/* BADGE */}
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full mb-8">

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-violet-400" />
              <span className="w-3 h-3 rounded-full bg-fuchsia-400" />
              <span className="w-3 h-3 rounded-full bg-pink-400" />
            </div>

            <span className="text-sm text-white/90">
              +100K usuarios confiando en YupiCash
            </span>

          </div>

          {/* TITULO */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[1.05] text-white tracking-tight">

            Tu préstamo
            <br />

            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              al instante
            </span>

          </h1>

          {/* TEXTO */}
          <p className="text-white/70 text-lg sm:text-xl mt-8 leading-relaxed max-w-xl">
            Obtén hasta $10,000 de manera rápida,
            segura y totalmente digital.
            Sin papeleos y con aprobación inmediata.
          </p>

          {/* BOTONES */}
          <div className="flex flex-col sm:flex-row gap-5 mt-10">

            {/* BOTON PRINCIPAL */}
            <a
              href="/yupicash.apk"
              download="yupicash.apk"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-lg font-semibold px-10 py-5 rounded-2xl transition-all duration-300 hover:scale-105 shadow-[0_20px_80px_rgba(168,85,247,0.45)]"
            >
              Solicitar ahora

              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            {/* BOTON SECUNDARIO */}
            <a
              href="/yupicash.apk"
              download="yupicash.apk"
              className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/10 backdrop-blur-xl hover:bg-white/15 text-white text-lg font-medium px-10 py-5 rounded-2xl transition-all duration-300 hover:scale-105"
            >
              <Download className="w-5 h-5" />
              Descargar App
            </a>

          </div>

          {/* STATS */}
          <div className="flex flex-wrap gap-10 mt-16">

            <div>
              <h3 className="text-4xl font-black text-white">
                24H
              </h3>

              <p className="text-white/60 mt-2">
                Tiempo de aprobación
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-white">
                100%
              </h3>

              <p className="text-white/60 mt-2">
                Proceso digital
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-white">
                Seguro
              </h3>

              <p className="text-white/60 mt-2">
                Protección avanzada
              </p>
            </div>

          </div>

        </div>

        {/* DERECHA */}
        <div className="relative w-full max-w-[430px]">

          {/* GLOW */}
          <div className="absolute inset-0 bg-violet-500/20 blur-3xl rounded-full scale-110" />

          {/* CARD */}
          <div className="relative bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[36px] p-8 sm:p-10 shadow-[0_20px_120px_rgba(0,0,0,0.45)] overflow-hidden">

            {/* DECORACION */}
            <div className="absolute top-[-60px] right-[-60px] w-[180px] h-[180px] bg-fuchsia-500/20 rounded-full blur-3xl" />

            {/* MINI TAG */}
            <div className="inline-flex bg-violet-500/20 border border-violet-400/20 text-violet-200 px-4 py-2 rounded-full text-sm mb-6">
              ✨ Nueva generación financiera
            </div>

            {/* TITULO */}
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Préstamos
              <br />
              inteligentes
            </h2>

            <p className="text-white/65 mt-5 leading-relaxed">
              Solicita tu préstamo desde cualquier lugar
              y recibe respuesta en minutos.
            </p>

            {/* CARD INTERNA */}
            <div className="mt-8 bg-black/20 border border-white/10 rounded-3xl p-6">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-white/50 text-sm">
                    Monto disponible
                  </p>

                  <h3 className="text-4xl font-black text-white mt-2">
                    $10K
                  </h3>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg">
                  <span className="text-3xl">
                    💜
                  </span>
                </div>

              </div>

            </div>

            {/* BOTON */}
            <a
              href="/yupicash.apk"
              download="yupicash.apk"
              className="group mt-8 inline-flex w-full items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 py-4 rounded-2xl text-lg font-semibold text-white transition-all duration-300 hover:scale-[1.02]"
            >
              DESCARGAR APP

              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

          </div>

        </div>

      </div>
    </header>
  );
}