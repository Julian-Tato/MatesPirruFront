export { cn } from "cn"

export function agregarAlCarrito(producto) {
  const carritoActual = JSON.parse(localStorage.getItem("mates_pirru_cart")) || [];
  const prodId = producto.id || producto.idMate;
  const index = carritoActual.findIndex(item => item.id === prodId);

  // Leemos la cantidad que trae el producto. Si viene vacío, asume 1.
  const cantidadAAgregar = producto.quantity || 1;

  // Extracción robusta de la imagen sin importar cómo venga de la base de datos
  const imagenFinal = 
    producto.imageUrl || 
    producto.imagen || 
    producto.img || 
    producto.image || 
    producto.urlImagen ||
    producto.foto ||
    (producto.imagenes?.[0]?.url) || 
    (typeof producto.imagenes?.[0] === 'string' ? producto.imagenes[0] : null) || 
    "https://placehold.co/600x600/131f17/d4af37?text=Mate";

  if (index >= 0) {
    // Si ya existe, sumamos la cantidad y aseguramos que tenga la imagen actualizada
    carritoActual[index].quantity += cantidadAAgregar;
    carritoActual[index].image = carritoActual[index].image || imagenFinal;
    carritoActual[index].imageUrl = carritoActual[index].imageUrl || imagenFinal;
  } else {
    // Si es nuevo, guardamos el objeto completo con su imagen asegurada
    carritoActual.push({
      id: prodId,
      name: producto.nombre || producto.name,
      price: producto.precio || producto.price,
      quantity: cantidadAAgregar,
      image: imagenFinal,
      imageUrl: imagenFinal,
      details: producto.descripcion || producto.details
    });
  }

  localStorage.setItem("mates_pirru_cart", JSON.stringify(carritoActual));

  // Disparamos el evento para que el Navbar y el Drawer se enteren al instante
  window.dispatchEvent(new CustomEvent("cart-updated", { detail: producto }));
}

export function formatearTiempoRelativo(fecha) {
  if (!fecha) return "Reciente";

  const fechaObj = new Date(fecha);
  // Si es una opinión vieja con texto fijo (ej. "Hace 2 días"), la muestra tal cual
  if (isNaN(fechaObj.getTime())) return fecha;

  const segundos = Math.floor((Date.now() - fechaObj.getTime()) / 1000);
  if (segundos < 60) return "Reciente";

  const minutos = Math.floor(segundos / 60);
  if (minutos < 60) return `Hace ${minutos} ${minutos === 1 ? "minuto" : "minutos"}`;

  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `Hace ${horas} ${horas === 1 ? "hora" : "horas"}`;

  const dias = Math.floor(horas / 24);
  if (dias < 7) return `Hace ${dias} ${dias === 1 ? "día" : "días"}`;

  const semanas = Math.floor(dias / 7);
  if (semanas < 4) return `Hace ${semanas} ${semanas === 1 ? "semana" : "semanas"}`;

  const meses = Math.floor(dias / 30);
  if (meses < 12) return `Hace ${meses} ${meses === 1 ? "mes" : "meses"}`;

  const anios = Math.floor(dias / 365);
  return `Hace ${anios} ${anios === 1 ? "año" : "años"}`;
}