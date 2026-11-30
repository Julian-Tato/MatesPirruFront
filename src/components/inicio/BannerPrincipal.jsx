import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import mateHero from '@/assets/img/IMG_9222.jpeg';
// Cuando recortes tus 3 PNG sin fondo, importalos acá:
// import mateImperial from '@/assets/img/mate-imperial.png';
// import mateTorpedo from '@/assets/img/mate-torpedo.png';
// import mateCamionero from '@/assets/img/mate-camionero.png';

const PRODUCTOS_LINEUP = [
  {
    id: 1,
    nombre: 'Imperial Premium',
    detalle: 'Calabaza Brasileña & Alpaca',
    imagen: mateHero, // Cambiar por mateImperial
    rotacionHover: '-rotate-3',
    desplazamiento: 'md:translate-y-4',
    delay: '0s',
    glow: 'from-emerald-500/30 via-emerald-600/10 to-transparent',
  },
  {
    id: 2,
    nombre: 'Torpedo Artesanal',
    detalle: 'Cuero Crudo & Virola Cincelada',
    imagen: mateHero, // Cambiar por mateTorpedo
    rotacionHover: 'rotate-0',
    desplazamiento: 'md:-translate-y-3',
    delay: '1.4s',
    glow: 'from-[#d4af37]/35 via-[#d4af37]/10 to-transparent',
  },
  {
    id: 3,
    nombre: 'Camionero Selva',
    detalle: 'Acero Quirúrgico & Bronce',
    imagen: mateHero, // Cambiar por mateCamionero
    rotacionHover: 'rotate-3',
    desplazamiento: 'md:translate-y-4',
    delay: '2.6s',
    glow: 'from-emerald-400/30 via-[#d4af37]/10 to-transparent',
  },
];

export default function BannerPrincipal() {
  const [activo, setActivo] = useState(null);

  return (
    <>
      <section className="relative flex w-full min-h-[88vh] flex-col items-center justify-center overflow-hidden bg-[#0b120d] pt-14 pb-20 z-10">
        
        {/* === FONDO AMBIENTAL + ARCO EDITORIAL === */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Luz cenital suave */}
          <div className="absolute -top-32 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-emerald-800/20 blur-[130px]" />
          {/* Brillo dorado sutil detrás de la fila de productos */}
          <div className="absolute bottom-10 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-[#d4af37]/10 blur-[120px]" />
          {/* Anillo geométrico fino como en la referencia */}
          <div className="absolute left-1/2 top-[58%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/10 sm:h-[620px] sm:w-[620px] md:h-[760px] md:w-[760px]" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center">
          
          {/* Insignia Botánica */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-800/50 bg-emerald-950/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#d4af37] shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#d4af37]" />
            Nueva Colección Botánica
          </div>

          {/* Título Editorial Centrado */}
          <h1
            className="max-w-4xl leading-[1.03] tracking-tight text-white"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6.2vw, 4.75rem)',
              fontWeight: 700,
            }}
          >
            El verde profundo{' '}
            <span className="block font-light italic text-emerald-400">
              de nuestras raíces.
            </span>
          </h1>

          {/* Subtítulo compacto */}
          <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-emerald-200/75 sm:text-base">
            Materiales nobles, detalles en bronce y la pureza del mate artesanal inspirado en la selva misionera.
          </p>

          {/* Botones de Acción */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/catalogo"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-[0_0_25px_rgba(52,211,153,0.35)]"
            >
              Explorar Colección →
            </Link>
            <Link
              to="/registro"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-800/60 bg-emerald-950/40 px-7 py-3.5 text-sm font-medium text-emerald-100 backdrop-blur-md transition-all duration-300 hover:bg-emerald-900/50"
            >
              Unirse al Club
            </Link>
          </div>

          {/* === PRODUCT LINEUP INTERACTIVO === */}
          <div className="relative mt-14 grid w-full max-w-5xl grid-cols-3 items-end gap-3 sm:gap-8 md:mt-16 md:gap-12">
            {PRODUCTOS_LINEUP.map((item) => {
              const esActivo = activo === item.id;
              const hayOtroActivo = activo !== null && !esActivo;

              return (
                <Link
                  key={item.id}
                  to="/catalogo"
                  onMouseEnter={() => setActivo(item.id)}
                  onMouseLeave={() => setActivo(null)}
                  onFocus={() => setActivo(item.id)}
                  onBlur={() => setActivo(null)}
                  className={`group relative flex flex-col items-center outline-none transition-all duration-500 ease-out ${item.desplazamiento} ${
                    esActivo
                      ? 'z-20 -translate-y-5 scale-110 opacity-100'
                      : hayOtroActivo
                      ? 'z-10 scale-95 opacity-45'
                      : 'z-10 opacity-95 hover:opacity-100'
                  }`}
                >
                  {/* Halo de luz detrás del mate al hacer hover */}
                  <div
                    className={`pointer-events-none absolute -inset-4 rounded-full bg-radial ${item.glow} blur-2xl transition-opacity duration-500 ${
                      esActivo ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Contenedor con flotación continua */}
                  <div
                    className={`relative w-full max-w-[240px] transition-transform duration-500 ease-out ${
                      esActivo ? item.rotacionHover : ''
                    }`}
                    style={{
                      animation: 'flotarMate 5.5s ease-in-out infinite',
                      animationDelay: item.delay,
                    }}
                  >
                    {/* NOTA: Cuando pongas tus PNG sin fondo, sacá "rounded-3xl border border-emerald-800/40 object-cover"
                        y dejá "object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.75)]" */}
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      className="mx-auto aspect-[4/5] w-full rounded-3xl border border-emerald-800/40 object-cover shadow-[0_20px_45px_rgba(0,0,0,0.65)] transition-all duration-500"
                    />
                  </div>

                  {/* Sombra de contacto en el piso */}
                  <div
                    className={`mt-4 h-3 w-3/4 rounded-full bg-black/70 blur-md transition-all duration-500 ${
                      esActivo ? 'w-4/5 bg-[#d4af37]/30 blur-lg' : ''
                    }`}
                  />

                  {/* Etiqueta del producto */}
                  <div
                    className={`mt-3 flex flex-col items-center transition-all duration-300 ${
                      esActivo ? 'translate-y-0 opacity-100' : 'opacity-75 sm:opacity-65'
                    }`}
                  >
                    <span className="text-xs font-semibold text-white sm:text-sm">
                      {item.nombre}
                    </span>
                    <span className="hidden text-[11px] font-light text-emerald-300/80 sm:block">
                      {item.detalle}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Estadísticas compactas al pie del Hero */}
          <div className="mt-14 flex items-center justify-center gap-8 border-t border-emerald-900/40 pt-6">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-white">4.9</span>
              <span className="text-[11px] uppercase tracking-wider text-emerald-400">Valoración</span>
            </div>
            <div className="h-5 w-px bg-emerald-900/50" />
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-white">+10k</span>
              <span className="text-[11px] uppercase tracking-wider text-emerald-400">Mates vendidos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cinta Inferior (Features Strip) */}
      <div className="relative z-10 border-y border-emerald-900/30 bg-[#0a100b] py-6 overflow-hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-6 text-xs font-medium uppercase tracking-widest text-emerald-600/80 md:gap-12">
          <span>Hecho a mano</span>
          <span className="hidden text-emerald-800 md:inline">•</span>
          <span>Acero Inoxidable Quirúrgico</span>
          <span className="hidden text-emerald-800 md:inline">•</span>
          <span>Cuero Crudo Legítimo</span>
          <span className="hidden text-emerald-800 md:inline">•</span>
          <span>Envíos a todo el país</span>
        </div>
      </div>
    </>
  );
}