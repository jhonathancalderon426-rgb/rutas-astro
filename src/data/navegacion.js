// El menú vive en un solo lugar: lo leen el Header, el Footer y el mapa del sitio.
export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Nosotros", href: "/nosotros" },
  { texto: "Contacto", href: "/contacto" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
];

// "/" solo es activo en el inicio; "Productos" también en producto y categoría.
export function esActivo(href, rutaActual) {
  if (href === "/") return rutaActual === "/";
  if (href === "/productos") {
    return ["/productos", "/producto/", "/categoria/"].some((r) => rutaActual.startsWith(r));
  }
  return rutaActual.startsWith(href);
}
