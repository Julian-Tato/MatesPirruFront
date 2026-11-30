import { useState, useEffect } from "react";
import { ShoppingBag, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import logoPirru from '@/assets/img/Logo-Matespirru.png';
import CartDrawer from "@/components/carrito/CartDrawer";

export default function Navbar() {
  const [totalItems, setTotalItems] = useState(0);
  const [usuario, setUsuario] = useState(null);
  const [rolUsuario, setRolUsuario] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();

  const verificarSesion = () => {
    const token = localStorage.getItem("token");
    const datosUsuario = localStorage.getItem("usuario");
    
    if (token && datosUsuario) {
      try {
        const parsed = JSON.parse(datosUsuario);
        setUsuario(parsed.usuarioLogueado || parsed.nombreApellido || parsed.email || "Cliente");
        setRolUsuario(parsed.rol);
      } catch {
        setUsuario("Cliente");
      }
    } else {
      setUsuario(null);
    }
  };

  const calcularTotalItems = () => {
    const cart = JSON.parse(localStorage.getItem("mates_pirru_cart")) || [];
    const total = cart.reduce((acc, item) => acc + item.quantity, 0);
    setTotalItems(total);
  };

  useEffect(() => {
    calcularTotalItems();
    verificarSesion();

    const handleActualizarEstado = () => {
      calcularTotalItems();
      verificarSesion();
    };

    window.addEventListener("storage", handleActualizarEstado);
    window.addEventListener("cart-updated", handleActualizarEstado);
    window.addEventListener("user-logged-in", handleActualizarEstado);

    return () => {
      window.removeEventListener("storage", handleActualizarEstado);
      window.removeEventListener("cart-updated", handleActualizarEstado);
      window.removeEventListener("user-logged-in", handleActualizarEstado);
    };
  }, []);

  const handleCerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setUsuario(null);
    setRolUsuario(null);
    window.dispatchEvent(new CustomEvent("user-logged-in"));
    navigate("/");
  };

  const esAdmin = rolUsuario === 1 || rolUsuario === "Admin";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/20 bg-[#0f1711] shadow-sm backdrop-blur-md">
        
        {/* Fila principal */}
        <div className="flex items-center justify-between px-4 py-3 sm:px-8 sm:py-4">
          
          {/* Contenedor Izquierdo: Logo y Opciones (Desktop) */}
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3">
              <img 
                src={logoPirru} 
                alt="Mates Pirru Logo" 
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover border border-emerald-800/40 shadow-[0_0_15px_rgba(52,211,153,0.1)]" 
              />
              <span className="font-bold text-white text-sm sm:text-base tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
                Mates Pirru
              </span>
            </Link>

            {/* Navegación Desktop */}
            <nav className="hidden gap-6 font-medium text-emerald-200/80 sm:flex">
              <Link to="/" className="hover:text-emerald-400 transition-colors">Inicio</Link>
              <Link to="/catalogo" className="hover:text-emerald-400 transition-colors">Catálogo</Link>
              <Link to="/opiniones" className="hover:text-emerald-400 transition-colors">Opiniones</Link>
              {esAdmin && (
                <Link to="/admin" className="hover:text-emerald-400 transition-colors">
                  Panel Admin
                </Link>
              )}
            </nav>
          </div>

          {/* Contenedor Derecho: Dinámico (Login vs Saludo) y Carrito */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {usuario ? (
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium text-emerald-100 bg-emerald-950/80 border border-emerald-800/50 px-3 sm:px-4 py-1.5 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.05)]">
                  <User className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#d4af37]" />
                  <span className="max-w-[90px] sm:max-w-none truncate">
                    Hola, <strong className="text-white font-semibold">{usuario}</strong>
                  </span>
                </div>
                <button 
                  onClick={handleCerrarSesion}
                  title="Cerrar sesión"
                  className="rounded-full border border-emerald-900/50 p-2 text-emerald-500 hover:bg-red-950/80 hover:text-red-400 hover:border-red-900/50 transition-all cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link to="/login">
                <Button variant="outline" size="sm" className="rounded-full border-emerald-800/60 bg-emerald-900/40 hover:bg-emerald-800 text-emerald-100 hover:text-white transition-all backdrop-blur-sm">
                  Ingresar
                </Button>
              </Link>
            )}
            
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Ver carrito"
              className="relative flex items-center justify-center rounded-full border border-emerald-800/60 bg-emerald-900/20 p-2.5 text-emerald-100 transition-all hover:bg-emerald-800/60 hover:text-white cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#d4af37] text-[10px] font-bold text-[#0f1711] shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sub-barra de navegación exclusiva para móvil */}
        <nav className="sm:hidden flex items-center justify-center gap-6 border-t border-emerald-900/40 bg-[#0b120d]/95 px-4 py-2.5 text-xs font-medium text-emerald-200/90">
          <Link to="/" className="hover:text-emerald-400 transition-colors">Inicio</Link>
          <Link to="/catalogo" className="hover:text-emerald-400 transition-colors">Catálogo</Link>
          <Link to="/opiniones" className="hover:text-emerald-400 transition-colors">Opiniones</Link>
          {esAdmin && (
            <Link to="/admin" className="text-[#d4af37] hover:text-amber-300 transition-colors">
              Admin
            </Link>
          )}
        </nav>

      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}