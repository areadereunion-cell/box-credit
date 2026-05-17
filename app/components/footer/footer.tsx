export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-black text-white py-20 px-6">

      {/* GLOW */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-violet-600/20 blur-3xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-fuchsia-600/20 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 pb-14 border-b border-white/10">

          {/* LOGO */}
          <div>

            <div className="flex items-center gap-3 mb-5">

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-[0_10px_40px_rgba(168,85,247,0.45)]">
                <span className="text-white font-black text-xl">
                  Y
                </span>
              </div>

              <h3 className="text-3xl font-black tracking-tight">
                YupiCash
              </h3>

            </div>

            <p className="text-white/60 text-base leading-relaxed max-w-sm">
              Préstamos rápidos, seguros y modernos.
              Una experiencia financiera totalmente digital
              diseñada para ayudarte cuando más lo necesitas.
            </p>

            {/* BADGES */}
            <div className="flex flex-wrap gap-3 mt-7">

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl px-4 py-2 rounded-full text-sm text-white/80">
                ⚡ Rápido
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl px-4 py-2 rounded-full text-sm text-white/80">
                🔒 Seguro
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl px-4 py-2 rounded-full text-sm text-white/80">
                💜 Digital
              </div>

            </div>

          </div>

          {/* LINKS */}
          <div>

            <h4 className="font-bold text-xl mb-6 text-white">
              Navegación
            </h4>

            <div className="flex flex-col gap-4">

              <a
                href="#inicio"
                className="text-white/60 hover:text-violet-400 transition-all duration-300"
              >
                Inicio
              </a>

              <a
                href="#beneficios"
                className="text-white/60 hover:text-violet-400 transition-all duration-300"
              >
                Beneficios
              </a>

              <a
                href="#requisitos"
                className="text-white/60 hover:text-violet-400 transition-all duration-300"
              >
                Requisitos
              </a>

              <a
                href="#solicitar"
                className="text-white/60 hover:text-violet-400 transition-all duration-300"
              >
                Solicitar préstamo
              </a>

            </div>

          </div>

          {/* CONTACTO */}
          <div>

            <h4 className="font-bold text-xl mb-6 text-white">
              Contacto
            </h4>

            <div className="space-y-4">

              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl">
                <p className="text-sm text-violet-300 mb-1">
                  WhatsApp
                </p>

                <p className="text-white font-medium">
                  +593 97 896 25483
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl">
                <p className="text-sm text-violet-300 mb-1">
                  Correo
                </p>

                <p className="text-white font-medium">
                  soporte_system@yopmail.com
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl">
                <p className="text-sm text-violet-300 mb-1">
                  Atención
                </p>

                <p className="text-white font-medium">
                  Disponible 24/7
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-5">

          <p className="text-white/40 text-sm text-center lg:text-left">
            © {new Date().getFullYear()} YupiCash — Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-6 text-sm text-white/40">

            <a
              href="#"
              className="hover:text-violet-400 transition-all"
            >
              Privacidad
            </a>

            <a
              href="#"
              className="hover:text-violet-400 transition-all"
            >
              Términos
            </a>

            <a
              href="#"
              className="hover:text-violet-400 transition-all"
            >
              Seguridad
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}