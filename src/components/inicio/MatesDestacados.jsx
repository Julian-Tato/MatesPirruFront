import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { obtenerProductos } from '@/services/productosService';
import ProductCard from "@/components/catalogo/ProductCard";
import ProductDetailModal from "@/components/catalogo/ProductDetailModal";
import { agregarAlCarrito } from "@/lib/utils";

export default function MatesDestacados() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  // 1. CHAPTER: Estado para disparar la cascada cuando la sección entra en pantalla
  const [visible, setVisible] = useState(false);
  const seccionRef = useRef(null);

  // 2. LUCENT: Foco en la tarjeta activa y progreso del scroll
  const [hoveredId, setHoveredId] = useState(null);
  const [progreso, setProgreso] = useState(0);

  // 3. DRAG-TO-SCROLL: Referencias para arrastrar con el mouse sin re-renders
  const carruselRef = useRef(null);
  const [arrastrando, setArrastrando] = useState(false);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    async function cargarDestacados() {
      try {
        const todosLosProductos = await obtenerProductos();
        setProductos(todosLosProductos.slice(0, 8));
      } catch (error) {
        console.error("Error cargando destacados:", error);
      } finally {
        setLoading(false);
      }
    }
    cargarDestacados();
  }, []);

  // Observer para activar la entrada escalonada (CHAPTER) una sola vez al scrollear
  useEffect(() => {
    if (loading || !seccionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.12, // Se activa al ver el 12% y se reinicia al salir de pantalla
      }
    );

    observer.observe(seccionRef.current);
    return () => observer.disconnect();
  }, [loading]);

  const handleAgregarCarrito = (producto) => {
    agregarAlCarrito(producto);
  };

  // Calcula el porcentaje de scroll para la barra dorada (LUCENT)
  const handleScroll = () => {
    const el = carruselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgreso(100);
      return;
    }
    setProgreso((el.scrollLeft / maxScroll) * 100);
  };

  // --- Eventos de Drag-to-Scroll ---
  const handleMouseDown = (e) => {
    const el = carruselRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setArrastrando(true);
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown || !carruselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carruselRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4; // Velocidad de arrastre
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    carruselRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const finalizarDrag = () => {
    dragState.current.isDown = false;
    setArrastrando(false);
    // Reseteamos el flag en el próximo tick para bloquear clics accidentales al soltar
    setTimeout(() => {
      dragState.current.moved = false;
    }, 50);
  };

  const scrollIzquierda = () => {
    carruselRef.current?.scrollBy({ left: -340, behavior: 'smooth' });
  };

  const scrollDerecha = () => {
    carruselRef.current?.scrollBy({ left: 340, behavior: 'smooth' });
  };

  if (loading) return null;

  return (
    <section
      ref={seccionRef}
      className="relative z-10 w-full bg-transparent px-6 py-24 md:px-12 border-b border-emerald-900/30 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Cabecera con entrada suave */}
        <div
          className={`mb-14 flex flex-col justify-between items-start md:flex-row md:items-end transition-all duration-700 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <span className="mb-3 block text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
              La Reserva
            </span>
            <h2
              className="text-4xl font-semibold text-white md:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Mates Destacados
            </h2>
          </div>

          <Link
            to="/catalogo"
            className="group mt-6 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-emerald-500 transition-all hover:text-emerald-300 md:mt-0"
          >
            Catálogo completo
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Contenedor principal del Carrusel */}
        <div className="relative group/carrusel">
          
          {/* Botón Izquierda */}
          <button
            onClick={scrollIzquierda}
            className="absolute -left-5 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-emerald-800/50 bg-emerald-950/90 h-12 w-12 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.2)] backdrop-blur-md transition-all hover:scale-110 hover:bg-emerald-900 hover:text-white md:flex opacity-0 group-hover/carrusel:opacity-100 cursor-pointer"
            aria-label="Desplazar a la izquierda"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Carrusel con Drag-to-Scroll */}
          <div
            ref={carruselRef}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={finalizarDrag}
            onMouseLeave={finalizarDrag}
            className={`flex gap-6 sm:gap-8 overflow-x-auto pb-8 pt-2 items-stretch select-none [&::-webkit-scrollbar]:hidden [scrollbar-width:none] ${
              arrastrando
                ? "cursor-grabbing scroll-auto"
                : "cursor-grab snap-x snap-mandatory scroll-smooth"
            }`}
          >
            {productos.map((item, index) => {
              const id = item.id || item.idMate;
              const esFoco = hoveredId === id;
              const hayOtroEnFoco = hoveredId !== null && !esFoco;

              return (
                <div
                  key={id}
                  onMouseEnter={() => setHoveredId(id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    // Delay escalonado solo para la entrada inicial (CHAPTER)
                    transitionDelay: visible ? `${Math.min(index * 220, 880)}ms` : "0ms",
                  }}
                  className={`w-[85%] sm:w-[calc(50%-16px)] lg:w-[calc(25%-24px)] flex-none snap-start transition-all duration-500 ease-out ${
                    visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-14 scale-95"
                  }`}
                >
                  {/* Capa interna para el efecto LUCENT (foco independiente del delay de entrada) */}
                  <div
                    className={`h-full rounded-3xl transition-all duration-400 ease-out ${
                      esFoco
                        ? "scale-[1.02] ring-1 ring-[#d4af37]/40 shadow-[0_20px_50px_rgba(212,175,55,0.12)]"
                        : hayOtroEnFoco
                        ? "opacity-55 scale-[0.98]"
                        : "opacity-100"
                    }`}
                  >
                    <ProductCard
                      producto={item}
                      esAdmin={false}
                      onAgregarCarrito={handleAgregarCarrito}
                      onSeleccionar={(prod) => {
                        // Si el usuario estaba arrastrando el carrusel, no abrimos el modal
                        if (dragState.current.moved) return;
                        setProductoSeleccionado(prod);
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Botón Derecha */}
          <button
            onClick={scrollDerecha}
            className="absolute -right-5 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-emerald-800/50 bg-emerald-950/90 h-12 w-12 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.2)] backdrop-blur-md transition-all hover:scale-110 hover:bg-emerald-900 hover:text-white md:flex opacity-0 group-hover/carrusel:opacity-100 cursor-pointer"
            aria-label="Desplazar a la derecha"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Barra de progreso sutil (LUCENT) + pista de arrastre */}
        <div className="mt-2 flex items-center justify-between gap-6">
          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-emerald-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#d4af37] transition-all duration-300 ease-out"
              style={{ width: `${Math.max(progreso, 14)}%` }}
            />
          </div>
          <span className="hidden text-[11px] uppercase tracking-widest text-emerald-500/70 sm:inline">
            Arrastrá para explorar
          </span>
        </div>

      </div>

      <ProductDetailModal
        producto={productoSeleccionado}
        isOpen={!!productoSeleccionado}
        onClose={() => setProductoSeleccionado(null)}
        onAgregarCarrito={handleAgregarCarrito}
      />
    </section>
  );
}