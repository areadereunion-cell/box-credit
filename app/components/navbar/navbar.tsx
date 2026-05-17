"use client";

import {
  useState,
  useEffect,
} from "react";

import {
  Menu,
  X,
  Star,
  Download,
  ArrowUpRight,
} from "lucide-react";

export default function Navbar() {
  const [openMobile, setOpenMobile] =
    useState(false);

  const [openRating, setOpenRating] =
    useState(false);

  const [rating, setRating] =
    useState(0);

  const [thanks, setThanks] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  function openRatingModal() {
    setRating(0);
    setThanks(false);
    setOpenRating(true);
  }

  function closeRatingModal() {
    setOpenRating(false);

    setTimeout(() => {
      setRating(0);
      setThanks(false);
    }, 300);
  }

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/50 backdrop-blur-2xl border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
      >

        {/* GLOW */}
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 via-fuchsia-600/5 to-pink-600/5 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-4">

            <div className="relative">

              <div className="absolute inset-0 bg-violet-500/40 blur-2xl rounded-full" />

              <img
                src="/logo.gif"
                className="relative h-11 w-auto object-contain"
                alt="YupiCash"
              />

            </div>

            <div className="flex flex-col">

              <span className="text-white text-2xl font-black tracking-tight">
                YupiCash
              </span>

              <span className="text-white/40 text-xs">
                Fast Digital Loans
              </span>

            </div>

          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-10 text-white font-medium">

            <button
              onClick={openRatingModal}
              className="hover:text-violet-400 transition-all duration-300"
            >
              Califícanos
            </button>

            <a
              href="#beneficios"
              className="hover:text-violet-400 transition-all duration-300"
            >
              Beneficios
            </a>

            <a
              href="#requisitos"
              className="hover:text-violet-400 transition-all duration-300"
            >
              Requisitos
            </a>

            <a
              href="/yupicash.apk"
              download="yupicash.apk"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 px-6 py-3 rounded-2xl text-white font-semibold shadow-[0_15px_50px_rgba(139,92,246,0.35)] transition-all duration-300 hover:scale-105"
            >
              Descargar App

              <Download className="w-4 h-4" />
            </a>

          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden w-12 h-12 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-xl text-white flex items-center justify-center"
            onClick={() =>
              setOpenMobile(!openMobile)
            }
          >
            {openMobile ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

        </div>

        {/* MOBILE MENU */}
        {openMobile && (
          <div className="md:hidden mt-5 px-6">

            <div className="bg-black/60 border border-white/10 backdrop-blur-2xl rounded-[28px] p-6 space-y-5">

              <button
                className="w-full text-left text-white text-lg hover:text-violet-400 transition-all"
                onClick={() => {
                  openRatingModal();
                  setOpenMobile(false);
                }}
              >
                Califícanos ⭐
              </button>

              <a
                href="#beneficios"
                className="block text-white text-lg hover:text-violet-400 transition-all"
                onClick={() =>
                  setOpenMobile(false)
                }
              >
                Beneficios
              </a>

              <a
                href="#requisitos"
                className="block text-white text-lg hover:text-violet-400 transition-all"
                onClick={() =>
                  setOpenMobile(false)
                }
              >
                Requisitos
              </a>

              <a
                href="/yupicash.apk"
                download="yupicash.apk"
                className="group mt-2 inline-flex w-full items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 rounded-2xl text-white font-semibold shadow-[0_15px_50px_rgba(139,92,246,0.35)]"
                onClick={() =>
                  setOpenMobile(false)
                }
              >
                Descargar App

                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

            </div>

          </div>
        )}

      </nav>

      {/* MODAL */}
      {openRating && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[999] px-6">

          <div className="relative bg-[#12051f] border border-white/10 rounded-[36px] w-full max-w-[430px] overflow-hidden shadow-[0_25px_120px_rgba(0,0,0,0.45)]">

            {/* GLOW */}
            <div className="absolute top-[-80px] right-[-80px] w-[220px] h-[220px] bg-fuchsia-500/20 rounded-full blur-3xl" />

            <div className="relative z-10 p-10">

              {!thanks ? (
                <>

                  {/* ICON */}
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-[0_15px_50px_rgba(139,92,246,0.35)] mx-auto mb-8">

                    <Star className="w-10 h-10 text-white fill-white" />

                  </div>

                  {/* TITLE */}
                  <h2 className="text-4xl font-black text-center text-white leading-tight">
                    Califícanos
                  </h2>

                  <p className="text-white/60 text-center mt-4 leading-relaxed">
                    Tu opinión nos ayuda a mejorar
                    la experiencia de YupiCash.
                  </p>

                  {/* STARS */}
                  <div className="flex justify-center gap-4 my-10">

                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        onClick={() =>
                          setRating(s)
                        }
                        className={`transition-all duration-300 hover:scale-125 ${
                          s <= rating
                            ? "text-yellow-400"
                            : "text-white/20"
                        }`}
                      >
                        <Star
                          className={`w-10 h-10 ${
                            s <= rating
                              ? "fill-yellow-400"
                              : ""
                          }`}
                        />
                      </button>
                    ))}

                  </div>

                  {/* BUTTON */}
                  <button
                    disabled={rating === 0}
                    onClick={() =>
                      setThanks(true)
                    }
                    className={`w-full py-4 rounded-2xl text-white font-semibold text-lg transition-all duration-300 ${
                      rating === 0
                        ? "bg-white/10 cursor-not-allowed"
                        : "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:scale-[1.02]"
                    }`}
                  >
                    Continuar
                  </button>

                </>
              ) : (
                <>

                  {/* SUCCESS */}
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-[0_15px_50px_rgba(139,92,246,0.35)] mx-auto mb-8 text-4xl">
                    💜
                  </div>

                  <h2 className="text-4xl font-black text-center text-white">
                    ¡Gracias!
                  </h2>

                  <p className="text-white/60 text-center mt-5 leading-relaxed">
                    Tu calificación nos ayuda a seguir
                    mejorando la experiencia YupiCash.
                  </p>

                  <button
                    onClick={closeRatingModal}
                    className="mt-10 w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-lg hover:scale-[1.02] transition-all duration-300"
                  >
                    Cerrar
                  </button>

                </>
              )}

            </div>

          </div>

        </div>
      )}
    </>
  );
}