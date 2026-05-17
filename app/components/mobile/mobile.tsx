"use client";

import React from "react";
import Image from "next/image";

import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Smartphone,
} from "lucide-react";

export default function MobileSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-24 px-6 lg:px-16">

      {/* GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-violet-100 blur-3xl rounded-full opacity-60" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-fuchsia-100 blur-3xl rounded-full opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">

        {/* IZQUIERDA */}
        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="w-full lg:flex-1 flex items-center justify-center"
        >

          <div className="relative w-full max-w-[620px]">

            {/* GLOW */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-300/30 to-fuchsia-300/30 blur-3xl rounded-full scale-90" />

            {/* IMAGE CONTAINER */}
            <div className="relative bg-gradient-to-br from-violet-50 to-fuchsia-50 border border-violet-100 rounded-[40px] overflow-hidden shadow-[0_25px_80px_rgba(139,92,246,0.12)]">

              <Image
                src="/mobile-placeholder.gif"
                alt="YupiCash App"
                width={900}
                height={1200}
                className="object-contain w-full h-full"
              />

            </div>

          </div>

        </motion.div>

        {/* DERECHA */}
        <motion.div
          initial={{
            opacity: 0,
            x: 60,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="w-full max-w-2xl"
        >

          <div className="bg-white border border-gray-200 rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.06)] p-10 sm:p-14 relative overflow-hidden">

            {/* DECORATION */}
            <div className="absolute top-[-80px] right-[-80px] w-[220px] h-[220px] bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-full blur-3xl opacity-70" />

            {/* ICON */}
            <div className="relative z-10 w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-[0_15px_40px_rgba(139,92,246,0.35)] mb-8">

              <Smartphone className="w-10 h-10 text-white" />

            </div>

            {/* TITLE */}
            <h2 className="relative z-10 text-5xl sm:text-6xl font-black text-[#111111] leading-[1.05] mb-6">

              Todo desde
              <br />

              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                tu celular
              </span>

            </h2>

            {/* TEXT */}
            <p className="relative z-10 text-gray-500 text-xl leading-relaxed max-w-xl">
              Gestiona tus préstamos, pagos y solicitudes
              desde cualquier lugar con la experiencia
              moderna de YupiCash.
            </p>

            {/* FEATURES */}
            <div className="relative z-10 flex flex-wrap gap-4 mt-10">

              <div className="bg-violet-50 border border-violet-100 px-5 py-3 rounded-2xl text-violet-700 font-medium">
                ⚡ Rápido
              </div>

              <div className="bg-fuchsia-50 border border-fuchsia-100 px-5 py-3 rounded-2xl text-fuchsia-700 font-medium">
                🔒 Seguro
              </div>

              <div className="bg-pink-50 border border-pink-100 px-5 py-3 rounded-2xl text-pink-700 font-medium">
                📱 100% móvil
              </div>

            </div>

            {/* BUTTON */}
            <div className="relative z-10 mt-12 flex justify-end">

              <button className="group w-20 h-20 flex items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white rounded-full shadow-[0_20px_50px_rgba(139,92,246,0.35)] hover:scale-110 transition-all duration-300">

                <ArrowUpRight className="w-8 h-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />

              </button>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}