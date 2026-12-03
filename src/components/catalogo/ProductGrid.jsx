import { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";

function SkeletonCard() {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-emerald-900/30 bg-[#0f1711] p-4 animate-pulse">
      {/* Cuadro de imagen */}
      <div className="mb-5 aspect-square w-full rounded-2xl bg-[#1a2e21]/70" />

      {/* Textos */}
      <div className="flex flex-1 flex-col justify-between px-2 pb-2">
        <div className="space-y-2.5">
          <div className="h-5 w-3/4 rounded-lg bg-emerald-950/90" />
          <div className="h-3.5 w-full rounded-lg bg-emerald-950/60" />
          <div className="h-3.5 w-2/3 rounded-lg bg-emerald-950/60" />
        </div>

        {/* Precio y botón */}
        <div className="mt-6 flex items-end justify-between">
          <div className="space-y-1.5">
            <div className="h-2.5 w-10 rounded bg-emerald-950/60" />
            <div className="h-6 w-24 rounded-lg bg-[#d4af37]/20" />
          </div>
          <div className="h-10 w-24 rounded-full bg-[#1a2e21]" />
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid({
  productos = [],
  loading = false,
  esAdmin = false,
  onAgregarCarrito,
  onEditar,
  onEliminar,
  onLimpiarFiltros,
}) {
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  // Cambia cada vez que se filtra, ordena o cambia de página para disparar la animación
  const claveAnimacion = useMemo(
    () => productos.map((p) => p.id ?? p.idMate).join("-"),
    [productos]
  );

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 px-4 pb-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    );
  }

  if (productos.length === 0) {
    return (
      <div className="mx-4 my-6 flex flex-col items-center justify-center rounded-3xl border border-emerald-900/20 bg-[#0f1711] px-6 py-20 text-center sm:mx-8">
        <span className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
          Sin coincidencias
        </span>
        <h3
          className="mb-2 text-2xl font-semibold text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          No encontramos mates con ese filtro
        </h3>
        <p className="max-w-md text-sm font-light text-emerald-200/70">
          Probá con otra categoría o limpiá la búsqueda para volver a ver toda la colección.
        </p>
        {onLimpiarFiltros && (
          <button
            type="button"
            onClick={onLimpiarFiltros}
            className="mt-6 rounded-full bg-[#d4af37] px-6 py-2.5 text-sm font-semibold text-[#0f1711] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(212,175,55,0.35)]"
          >
            Ver todos los mates
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes aparecerCard {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      <div
        key={claveAnimacion}
        className="grid grid-cols-1 gap-6 px-4 pb-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 xl:grid-cols-4"
      >
        {productos.map((producto, index) => (
          <div
            key={producto.id ?? producto.idMate}
            style={{
              animation: "aparecerCard 0.34s cubic-bezier(0.22, 1, 0.36, 1) both",
              animationDelay: `${Math.min(index * 45, 360)}ms`,
            }}
          >
            <ProductCard
              producto={producto}
              esAdmin={esAdmin}
              onAgregarCarrito={onAgregarCarrito}
              onEditar={onEditar}
              onEliminar={onEliminar}
              onSeleccionar={setProductoSeleccionado}
            />
          </div>
        ))}
      </div>

      <ProductDetailModal
        producto={productoSeleccionado}
        isOpen={!!productoSeleccionado}
        onClose={() => setProductoSeleccionado(null)}
        onAgregarCarrito={onAgregarCarrito}
      />
    </>
  );
}