import { useProductos } from "../hooks/useProductos";
import PageHeader from "../components/catalogo/PageHeader";
import FilterBar from "../components/catalogo/FilterBar";
import ProductGrid from "../components/catalogo/ProductGrid";
import Pagination from "../components/catalogo/Paginacion";
import { agregarAlCarrito } from "@/lib/utils";

export default function CatalogoPage({ esAdmin = false }) {
  const {
    productos,
    categorias,
    loading,
    error,
    categoriaActiva,
    setCategoriaActiva,
    busqueda,
    setBusqueda,
    orden,
    setOrden,
    paginaActual,
    totalPaginas,
    setPaginaActual,
  } = useProductos();

  const handleAgregarCarrito = (producto) => {
    agregarAlCarrito(producto);
  };

  const handleLimpiarFiltros = () => {
    setCategoriaActiva("Todos");
    setBusqueda("");
    setOrden("relevancia");
  };

  return (
    <div className="w-full min-h-screen bg-[#f9f8f4] pb-12 overflow-hidden">
      <PageHeader cantidad={productos.length} />

      <div className="mx-auto mt-8 max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <FilterBar
          categorias={categorias}
          categoriaActiva={categoriaActiva}
          onCategoriaChange={setCategoriaActiva}
          busqueda={busqueda}
          onBusquedaChange={setBusqueda}
          orden={orden}
          onOrdenChange={setOrden}
        />

        {error && (
          <p className="px-8 py-16 text-center text-sm text-red-600">{error}</p>
        )}

        {!error && (
          <>
            <ProductGrid
              productos={productos}
              loading={loading}
              esAdmin={esAdmin}
              onAgregarCarrito={handleAgregarCarrito}
              onEditar={(p) => console.log("Editar:", p.nombre)}
              onEliminar={(p) => console.log("Eliminar:", p.nombre)}
              onLimpiarFiltros={handleLimpiarFiltros}
            />

            {!loading && (
              <Pagination
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                onCambiarPagina={setPaginaActual}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}