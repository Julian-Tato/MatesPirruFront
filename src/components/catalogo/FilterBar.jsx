import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, X, Check, ArrowUpDown } from "lucide-react";

const OPCIONES_ORDEN = [
  { value: "relevancia", label: "Más relevantes" },
  { value: "precio_asc", label: "Menor precio" },
  { value: "precio_desc", label: "Mayor precio" },
  { value: "nombre", label: "Nombre A-Z" },
];

export default function FilterBar({
  categorias = [],
  categoriaActiva,
  onCategoriaChange,
  busqueda,
  onBusquedaChange,
  orden,
  onOrdenChange,
}) {
  const [dropdownAbierto, setDropdownAbierto] = useState(false);
  const [indicador, setIndicador] = useState({ left: 0, width: 0 });

  const categoriasRef = useRef(null);
  const botonesRef = useRef({});
  const dropdownRef = useRef(null);

  // Calcula la posición de la cápsula dorada deslizante
  useEffect(() => {
    const actualizarIndicador = () => {
      const botonActivo = botonesRef.current[categoriaActiva];
      if (botonActivo) {
        setIndicador({
          left: botonActivo.offsetLeft,
          width: botonActivo.offsetWidth,
        });
      }
    };

    actualizarIndicador();
    window.addEventListener("resize", actualizarIndicador);
    return () => window.removeEventListener("resize", actualizarIndicador);
  }, [categoriaActiva, categorias]);

  // Centra suavemente la categoría elegida si hay scroll horizontal en móvil
  useEffect(() => {
    const botonActivo = botonesRef.current[categoriaActiva];
    if (botonActivo) {
      botonActivo.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [categoriaActiva]);

  // Cierra el dropdown de ordenamiento al hacer clic afuera o presionar Escape
  useEffect(() => {
    const handleClickAfuera = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownAbierto(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setDropdownAbierto(false);
    };

    document.addEventListener("mousedown", handleClickAfuera);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickAfuera);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const opcionActual = OPCIONES_ORDEN.find((op) => op.value === orden);
  const hayFiltrosActivos =
    categoriaActiva !== "Todos" ||
    busqueda.trim() !== "" ||
    orden !== "relevancia";

  const limpiarTodosLosFiltros = () => {
    onCategoriaChange("Todos");
    onBusquedaChange("");
    onOrdenChange("relevancia");
  };

  return (
    <div className="space-y-3 px-4 py-4 sm:px-8">
      {/* Barra principal */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* 1. Cápsulas de Categorías con indicador deslizante */}
        <div
          ref={categoriasRef}
          className="relative flex items-center gap-1 overflow-x-auto rounded-full border border-emerald-900/50 bg-[#0f1711] p-1.5 shadow-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* Indicador dorado animado */}
          <span
            aria-hidden="true"
            style={{
              left: `${indicador.left}px`,
              width: `${indicador.width}px`,
              opacity: indicador.width > 0 ? 1 : 0,
            }}
            className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-full bg-[#d4af37] shadow-[0_2px_12px_rgba(212,175,55,0.35)] transition-all duration-300 ease-out"
          />

          {categorias.map((cat) => {
            const activa = cat === categoriaActiva;
            return (
              <button
                key={cat}
                ref={(el) => (botonesRef.current[cat] = el)}
                type="button"
                onClick={() => onCategoriaChange(cat)}
                className={`relative z-10 shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${
                  activa
                    ? "text-[#0f1711]"
                    : "text-emerald-100/80 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2. Buscador + Dropdown personalizado de Orden */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Input de búsqueda con botón X */}
          <div className="group relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500/60 transition-colors group-focus-within:text-[#d4af37]" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => onBusquedaChange(e.target.value)}
              placeholder="Buscar tu mate ideal..."
              className="w-full rounded-full border border-emerald-900/50 bg-[#0f1711] py-2.5 pl-10 pr-9 text-sm text-white shadow-sm transition-all duration-300 placeholder:text-emerald-600/50 hover:border-emerald-700/50 focus:border-[#d4af37] focus:outline-none focus:ring-4 focus:ring-[#d4af37]/10"
            />
            {busqueda.length > 0 && (
              <button
                type="button"
                onClick={() => onBusquedaChange("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-emerald-400/70 transition-colors hover:bg-emerald-900/60 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Dropdown personalizado de Ordenamiento */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownAbierto((prev) => !prev)}
              aria-expanded={dropdownAbierto}
              className={`flex w-full items-center justify-between gap-2.5 rounded-full border bg-[#0f1711] px-5 py-2.5 text-sm font-medium shadow-sm transition-all duration-300 sm:w-auto ${
                dropdownAbierto || orden !== "relevancia"
                  ? "border-[#d4af37]/70 text-white ring-4 ring-[#d4af37]/10"
                  : "border-emerald-900/50 text-emerald-100 hover:border-emerald-700/50 hover:bg-[#1a2e21] hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <ArrowUpDown className="h-3.5 w-3.5 text-[#d4af37]" />
                <span>
                  {orden === "relevancia" ? "Ordenar por" : opcionActual?.label}
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 text-emerald-500/70 transition-transform duration-300 ${
                  dropdownAbierto ? "rotate-180 text-[#d4af37]" : ""
                }`}
              />
            </button>

            {dropdownAbierto && (
              <div
                role="listbox"
                className="absolute right-0 z-30 mt-2 w-52 origin-top-right overflow-hidden rounded-2xl border border-emerald-800/60 bg-[#0f1711]/95 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
              >
                {OPCIONES_ORDEN.map((op) => {
                  const seleccionado = op.value === orden;
                  return (
                    <button
                      key={op.value}
                      type="button"
                      role="option"
                      aria-selected={seleccionado}
                      onClick={() => {
                        onOrdenChange(op.value);
                        setDropdownAbierto(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm transition-colors ${
                        seleccionado
                          ? "bg-[#1a2e21] font-semibold text-[#d4af37]"
                          : "text-emerald-100/85 hover:bg-[#1a2e21]/60 hover:text-white"
                      }`}
                    >
                      <span>{op.label}</span>
                      {seleccionado && (
                        <Check className="h-4 w-4 text-[#d4af37]" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Barra de chips activos + Limpiar filtros */}
      {hayFiltrosActivos && (
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="font-medium text-[#6b7b71]">Filtros activos:</span>

          {categoriaActiva !== "Todos" && (
            <button
              type="button"
              onClick={() => onCategoriaChange("Todos")}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/20 bg-[#0f1711] px-3 py-1 font-medium text-emerald-100 transition-colors hover:border-[#d4af37]/60 hover:text-[#d4af37]"
            >
              <span>Categoría: {categoriaActiva}</span>
              <X className="h-3 w-3" />
            </button>
          )}

          {busqueda.trim() !== "" && (
            <button
              type="button"
              onClick={() => onBusquedaChange("")}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/20 bg-[#0f1711] px-3 py-1 font-medium text-emerald-100 transition-colors hover:border-[#d4af37]/60 hover:text-[#d4af37]"
            >
              <span>“{busqueda.trim()}”</span>
              <X className="h-3 w-3" />
            </button>
          )}

          {orden !== "relevancia" && (
            <button
              type="button"
              onClick={() => onOrdenChange("relevancia")}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/20 bg-[#0f1711] px-3 py-1 font-medium text-emerald-100 transition-colors hover:border-[#d4af37]/60 hover:text-[#d4af37]"
            >
              <span>{opcionActual?.label}</span>
              <X className="h-3 w-3" />
            </button>
          )}

          <button
            type="button"
            onClick={limpiarTodosLosFiltros}
            className="ml-1 font-semibold text-[#143224] underline decoration-[#d4af37] decoration-2 underline-offset-4 transition-colors hover:text-[#d4af37]"
          >
            Limpiar todo
          </button>
        </div>
      )}
    </div>
  );
}