"use client";

import {
  ShieldCheck,
  Clock3,
} from "lucide-react";

export default function About() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#12051f] via-[#1d0b38] to-[#2b1060] py-24 px-6 lg:px-20">

      {/* GLOW BACKGROUND */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-fuchsia-500/20 blur-3xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-violet-500/20 blur-3xl rounded-full" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-20">

        {/* TEXTOS */}
        <div className="max-w-xl">

          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-xl text-violet-200 px-5 py-2 rounded-full text-sm mb-8">
            ✨ Plataforma confiable
          </span>

          <h2 className="text-5xl lg:text-7xl font-black leading-tight text-white mb-10">
            ¿Por qué elegir <br />
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              YupiCash?
            </span>
          </h2>

          <div className="mb-14">
            <h3 className="text-6xl lg:text-7xl font-black text-white">
              3K+
            </h3>

            <p className="text-violet-200 mt-3 leading-relaxed text-2xl">
              Clientes <br /> satisfechos
            </p>
          </div>

          <p className="text-2xl lg:text-3xl font-medium text-white/90 leading-snug max-w-md">
            La manera más rápida, moderna y segura de obtener préstamos en línea.
          </p>
        </div>

        {/* GIF + CARD */}
        <div className="flex flex-col items-center justify-center">

          {/* GIF */}
          <div className="relative w-[320px] lg:w-[420px]">

            <div className="absolute inset-0 bg-violet-500/20 blur-3xl rounded-full scale-90" />

            <img
              src="/gif-boxcredit.gif"
              alt="Gif animado"
              className="relative w-full object-contain select-none drop-shadow-[0_20px_80px_rgba(168,85,247,0.45)]"
            />
          </div>

          {/* CARD */}
          <div className="mt-12 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[32px] px-10 py-10 shadow-[0_20px_80px_rgba(0,0,0,0.35)] w-full max-w-[420px]">

            <div className="flex items-start gap-5">

              {/* ICON */}
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Clock3 className="text-white w-8 h-8" />
              </div>

              <div>

                <h3 className="text-3xl font-bold text-white">
                  Rápido y Simple
                </h3>

                <p className="text-violet-100/80 mt-4 text-lg leading-relaxed">
                  Obtén tu dinero en menos de 24 horas con un proceso totalmente digital y seguro.
                </p>

              </div>

            </div>

            {/* MINI STATS */}
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">

              <div>
                <p className="text-3xl font-bold text-white">
                  24H
                </p>
                <span className="text-violet-200 text-sm">
                  Aprobación
                </span>
              </div>

              <div>
                <p className="text-3xl font-bold text-white">
                  100%
                </p>
                <span className="text-violet-200 text-sm">
                  Digital
                </span>
              </div>

              <div>
                <p className="text-3xl font-bold text-white">
                  Seguro
                </p>
                <span className="text-violet-200 text-sm">
                  Protegido
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}