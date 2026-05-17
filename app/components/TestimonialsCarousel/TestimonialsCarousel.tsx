"use client";

import {
  Star,
  Quote,
} from "lucide-react";

export default function TestimonialsCarousel() {
  const testimonials = [
    {
      name: "María López",
      user: "@marialpz",
      text: [
        "YupiCash me ayudó cuando necesitaba dinero urgente.",
        "El proceso fue súper rápido y sin burocracia.",
        "En minutos ya tenía el préstamo aprobado.",
      ],
      tags: ["rápido", "confianza"],
      time: "10:15 15/08/25",
      dark: false,
    },
    {
      name: "Carlos Méndez",
      user: "@carlosm",
      text: [
        "Nunca pensé que pedir un préstamo fuera tan fácil.",
        "Todo desde el celular, sin papeleo.",
        "Muy transparente y moderno.",
      ],
      tags: ["digital", "simple"],
      time: "18:45 20/08/25",
      dark: true,
    },
    {
      name: "Ana Torres",
      user: "@anatorres",
      text: [
        "Me ayudó muchísimo con un gasto inesperado.",
        "Todo el proceso fue claro y rápido.",
        "Lo recomiendo totalmente.",
      ],
      tags: ["seguro", "recomendado"],
      time: "09:00 25/08/25",
      dark: false,
    },
    {
      name: "Kevin Ortiz",
      user: "@kevortiz",
      text: [
        "Me sorprendió la velocidad del depósito.",
        "La app es súper intuitiva.",
        "Excelente para emergencias.",
      ],
      tags: ["rápido", "efectivo"],
      time: "12:30 02/09/25",
      dark: true,
    },
    {
      name: "Valeria Rojas",
      user: "@valerjrz",
      text: [
        "La atención fue increíble.",
        "Me guiaron en todo momento.",
        "Muy confiable y profesional.",
      ],
      tags: ["atención", "transparente"],
      time: "17:05 10/09/25",
      dark: false,
    },
    {
      name: "Luis Herrera",
      user: "@luisherrera",
      text: [
        "Necesitaba cubrir un pago urgente.",
        "El sistema es claro y rápido.",
        "Definitivamente volveré a usar YupiCash.",
      ],
      tags: ["intuitivo", "rápido"],
      time: "08:20 18/09/25",
      dark: true,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-24">

      {/* GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-violet-100 blur-3xl rounded-full opacity-60" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-fuchsia-100 blur-3xl rounded-full opacity-60" />

      <div className="relative z-10">

        {/* HEADER */}
        <div className="text-center px-6 mb-16">

          <div className="inline-flex items-center gap-3 bg-violet-50 border border-violet-100 px-5 py-3 rounded-full mb-8">

            <Star className="w-5 h-5 text-violet-600 fill-violet-600" />

            <span className="text-violet-700 font-medium">
              Opiniones reales
            </span>

          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#111111] leading-tight">

            Lo que dicen
            <br />

            <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
              nuestros clientes
            </span>

          </h2>

          <p className="text-gray-500 text-lg sm:text-xl max-w-2xl mx-auto mt-8 leading-relaxed">
            Miles de usuarios ya confían en la experiencia
            rápida y segura de YupiCash.
          </p>

        </div>

        {/* CAROUSEL */}
        <div className="relative w-full overflow-hidden">

          <div
            className="flex gap-8 animate-scroll-slow w-max px-6"
          >

            {[...testimonials, ...testimonials].map(
              (t, index) => (
                <div
                  key={index}
                  className={`relative min-w-[360px] max-w-[360px] rounded-[32px] p-8 overflow-hidden border transition-all duration-500 hover:-translate-y-2 ${
                    t.dark
                      ? "bg-[#0f172a] border-white/10 text-white shadow-[0_20px_80px_rgba(15,23,42,0.25)]"
                      : "bg-white border-gray-200 text-[#111111] shadow-[0_20px_80px_rgba(0,0,0,0.06)]"
                  }`}
                >

                  {/* GLOW */}
                  <div className="absolute top-[-80px] right-[-80px] w-[180px] h-[180px] bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 rounded-full blur-3xl" />

                  {/* TOP */}
                  <div className="relative z-10 flex items-center justify-between mb-8">

                    <div className="flex items-center gap-4">

                      {/* AVATAR */}
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center text-white text-xl font-black shadow-[0_15px_40px_rgba(139,92,246,0.35)]">
                        {t.name.charAt(0)}
                      </div>

                      <div>

                        <p className="font-bold text-lg">
                          {t.name}
                        </p>

                        <p className="text-sm text-violet-400">
                          {t.user}
                        </p>

                      </div>

                    </div>

                    <Quote className="w-8 h-8 text-violet-400/40" />

                  </div>

                  {/* TEXT */}
                  <div className="relative z-10 space-y-3 text-[15px] leading-relaxed">

                    {t.text.map((line, i) => (
                      <p
                        key={i}
                        className={
                          t.dark
                            ? "text-white/75"
                            : "text-gray-600"
                        }
                      >
                        {line}
                      </p>
                    ))}

                  </div>

                  {/* TAGS */}
                  <div className="relative z-10 flex flex-wrap gap-3 mt-8 mb-5">

                    {t.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-4 py-2 rounded-full text-xs font-semibold ${
                          t.dark
                            ? "bg-white/10 text-violet-300 border border-white/10"
                            : "bg-violet-50 text-violet-700 border border-violet-100"
                        }`}
                      >
                        #{tag}
                      </span>
                    ))}

                  </div>

                  {/* FOOTER */}
                  <div className="relative z-10 flex items-center justify-between">

                    <div className="flex items-center gap-1">

                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-4 h-4 text-yellow-400 fill-yellow-400"
                        />
                      ))}

                    </div>

                    <p
                      className={`text-[11px] ${
                        t.dark
                          ? "text-white/40"
                          : "text-gray-400"
                      }`}
                    >
                      {t.time}
                    </p>

                  </div>

                </div>
              )
            )}

          </div>

        </div>

      </div>

      {/* CSS */}
      <style jsx>{`
        .animate-scroll-slow {
          animation: scroll 35s linear infinite;
        }

        .animate-scroll-slow:hover {
          animation-play-state: paused;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

    </section>
  );
}