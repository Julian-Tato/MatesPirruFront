export default function PageHeader({ cantidad }) {
  return (
    <div className="relative z-10 overflow-hidden rounded-b-[3rem] bg-[#0f1711] px-6 pt-24 pb-32 shadow-xl">
      <style>{`
        @keyframes respirarEsmeralda {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.20;
          }
          50% {
            transform: translate(-24px, 18px) scale(1.12);
            opacity: 0.30;
          }
        }
        @keyframes respirarDorado {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.12;
          }
          50% {
            transform: translate(22px, -16px) scale(1.15);
            opacity: 0.22;
          }
        }
        @keyframes entradaHeader {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Brillos abstractos animados */}
      <div
        aria-hidden="true"
        style={{ animation: "respirarEsmeralda 9s ease-in-out infinite" }}
        className="pointer-events-none absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-emerald-700 opacity-20 blur-[100px] mix-blend-screen"
      />
      <div
        aria-hidden="true"
        style={{ animation: "respirarDorado 11s ease-in-out infinite" }}
        className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-[#d4af37] opacity-10 blur-[120px] mix-blend-screen"
      />

      {/* Contenedor centralizado con entrada escalonada */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
        <span
          style={{ animation: "entradaHeader 0.5s ease-out both" }}
          className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]"
        >
          Colección Mates Pirru
        </span>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            animation: "entradaHeader 0.6s ease-out 0.08s both",
          }}
          className="mb-4 text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl"
        >
          Catálogo de Productos
        </h1>
        <p
          style={{ animation: "entradaHeader 0.6s ease-out 0.16s both" }}
          className="max-w-2xl text-base font-light text-emerald-200/80 sm:text-lg"
        >
          Explorá nuestra selección de {cantidad} piezas únicas, donde la tradición del buen mate se encuentra con el diseño contemporáneo.
        </p>
      </div>
    </div>
  );
}