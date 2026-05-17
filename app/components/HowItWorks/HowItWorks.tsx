"use client";

import {
  motion,
  useAnimation,
  useInView,
} from "framer-motion";

import {
  useRef,
  useEffect,
} from "react";

import {
  UserPlus,
  ShieldCheck,
  Wallet,
  Landmark,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Regístrate",
    text: "Completa el formulario en menos de 2 minutos.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Verifica",
    text: "Confirma tu identidad de manera rápida y segura.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Solicita",
    text: "Selecciona el monto y plazo ideal para ti.",
    icon: Wallet,
  },
  {
    number: "04",
    title: "Recibe",
    text: "Obtén tu dinero directamente en tu cuenta bancaria.",
    icon: Landmark,
  },
];

export default function HowItWorks() {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "-10% 0px",
  });

  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden py-28 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('/images/bg.jpg')",
      }}
    >

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-[#07010f]/75 backdrop-blur-[2px]" />

      {/* GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-violet-600/20 blur-3xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-fuchsia-600/20 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          variants={{
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.7,
              },
            },
          }}
          className="text-center"
        >

          {/* BADGE */}
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full mb-8">

            <span className="w-3 h-3 rounded-full bg-violet-400" />

            <span className="text-sm text-white/90">
              Proceso rápido y seguro
            </span>

          </div>

          {/* TITULO */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight text-white">

            ¿Cómo funciona
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              {" "}YupiCash?
            </span>

          </h2>

          {/* TEXTO */}
          <p className="text-white/65 text-lg sm:text-xl max-w-2xl mx-auto mt-8 leading-relaxed">
            Solicita tu préstamo completamente en línea
            con una experiencia moderna, rápida y segura.
          </p>

        </motion.div>

        {/* LINEA */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={controls}
          variants={{
            visible: {
              scaleX: 1,
              transition: {
                duration: 1.4,
                ease: "easeOut",
              },
            },
          }}
          className="origin-left w-full h-[3px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 rounded-full mt-20 mb-20"
        />

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

          {steps.map((step, i) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                animate={controls}
                variants={{
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.7,
                      delay: 0.2 + i * 0.15,
                      ease: "easeOut",
                    },
                  },
                }}
                className="group relative bg-white/10 border border-white/10 backdrop-blur-2xl rounded-[32px] p-8 overflow-hidden hover:bg-white/15 transition-all duration-500"
              >

                {/* HOVER GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10" />

                {/* TOP */}
                <div className="relative z-10 flex items-center justify-between">

                  <span className="text-6xl font-black text-white/10">
                    {step.number}
                  </span>

                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-[0_15px_40px_rgba(168,85,247,0.35)]">

                    <Icon className="w-8 h-8 text-white" />

                  </div>

                </div>

                {/* TITULO */}
                <h3 className="relative z-10 text-3xl font-bold text-white mt-10">
                  {step.title}
                </h3>

                {/* TEXTO */}
                <p className="relative z-10 mt-5 text-white/65 leading-relaxed text-base">
                  {step.text}
                </p>

                {/* LINE */}
                <div className="relative z-10 mt-8 w-16 h-1 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}