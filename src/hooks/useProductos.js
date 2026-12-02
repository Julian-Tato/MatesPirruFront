import { useState, useEffect, useMemo } from "react";

export function useProductos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [categoriasBase, setCategoriasBase] = useState([]);

  // Estados de filtros
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [busquedaDebounced, setBusquedaDebounced] = useState("");
  const [orden, setOrden] = useState("relevancia");

  // Estados de paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const limite = 12;

  useEffect(() => {
    const timer = setTimeout(() => {
      setBusquedaDebounced(busqueda);
    }, 500);
    return () => clearTimeout(timer);
  }, [busqueda]);

  // 1. Traemos las categorías reales una sola vez
  useEffect(() => {
    fetch("https://localhost:7045/api/categorias")
      .then((res) => res.json())
      .then((data) => setCategoriasBase(data))
      .catch((err) => console.error("Error al cargar categorías:", err));
  }, []);

  // 2. Array simple de textos para la UI
  const categorias = useMemo(() => {
    return ["Todos", ...categoriasBase.map((c) => c.descripcion || c.Descripcion)];
  }, [categoriasBase]);

  // 3. Calculamos el ID de categoría solo cuando cambia la categoría activa
  const idCategoriaActiva = useMemo(() => {
    if (categoriaActiva === "Todos") return null;
    const cat = categoriasBase.find(
      (c) => (c.descripcion || c.Descripcion) === categoriaActiva
    );
    return cat ? cat.id || cat.Id : null;
  }, [categoriaActiva, categoriasBase]);

  // 4. Reiniciamos a la página 1 si cambia la búsqueda o la categoría
  useEffect(() => {
    setPaginaActual(1);
  }, [busquedaDebounced, categoriaActiva]);

  // 5. Fetch dinámico con AbortController (cancela peticiones viejas)
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    const url = new URL("https://localhost:7045/api/productos/paginados");
    url.searchParams.append("pagina", paginaActual);
    url.searchParams.append("limite", limite);

    if (busquedaDebounced.trim() !== "") {
      url.searchParams.append("buscar", busquedaDebounced);
    }

    if (idCategoriaActiva) {
      url.searchParams.append("idCategoria", idCategoriaActiva);
    }

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar productos");
        return res.json();
      })
      .then((data) => {
        setProductos(data.items);
        setTotalPaginas(data.totalPaginas);
        setError(null);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [paginaActual, busquedaDebounced, idCategoriaActiva]);

  // 6. Ordenamiento local sobre la página actual
  const productosOrdenados = useMemo(() => {
    let resultado = [...productos];
    if (orden === "precio_asc") resultado.sort((a, b) => a.precio - b.precio);
    if (orden === "precio_desc") resultado.sort((a, b) => b.precio - a.precio);
    if (orden === "nombre") resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
    return resultado;
  }, [productos, orden]);

  return {
    productos: productosOrdenados,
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
  };
}