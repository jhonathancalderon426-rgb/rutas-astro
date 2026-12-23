// Datos de la tienda (ejemplo: reemplázalos por los de tu semana 9)
export const productos = [
  {"id": 1, "nombre": "Sombrero de paja toquilla", "categoria": "Sombreros", "precio": 45, "imagen": "/img/sombrero.svg", "descripcion": "Tejido a mano por artesanas del Austro."},
  {"id": 2, "nombre": "Jarrón de cerámica", "categoria": "Cerámica", "precio": 28, "imagen": "/img/jarron.svg", "descripcion": "Jarrón moldeado y pintado a mano."},
  {"id": 3, "nombre": "Aretes de filigrana", "categoria": "Joyería", "precio": 35, "imagen": "/img/aretes.svg", "descripcion": "Aretes de plata en filigrana de Chordeleg."},
  {"id": 4, "nombre": "Chal de Ikat", "categoria": "Textiles", "precio": 40, "imagen": "/img/chal.svg", "descripcion": "Chal teñido con la técnica tradicional Ikat."},
  {"id": 5, "nombre": "Juego de tazas de barro", "categoria": "Cerámica", "precio": 22, "imagen": "/img/tazas.svg", "descripcion": "Cuatro tazas de barro esmaltado."},
  {"id": 6, "nombre": "Canasto de duda", "categoria": "Cestería", "precio": 18, "imagen": "/img/canasto.svg", "descripcion": "Canasto resistente tejido con fibra de duda."},
  {"id": 7, "nombre": "Poncho de lana", "categoria": "Textiles", "precio": 55, "imagen": "/img/chal.svg", "descripcion": "Poncho tejido en telar."},
  {"id": 8, "nombre": "Anillo de plata", "categoria": "Joyería", "precio": 25, "imagen": "/img/aretes.svg", "descripcion": "Anillo hecho a mano."},
];

export const categorias = [...new Set(productos.map((p) => p.categoria))];

// "Cerámica" → "ceramica" (sin tildes, para la URL)
export function crearSlug(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, "-");
}
