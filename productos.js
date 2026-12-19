// Catalogo de productos JB STORE

const MODELOS_IPHONE = [
  "iPhone 12",
  "iPhone 12 Pro",
  "iPhone 12 Pro Max",
  "iPhone 13",
  "iPhone 13 Pro",
  "iPhone 13 Pro Max",
  "iPhone 14",
  "iPhone 14 Plus",
  "iPhone 14 Pro",
  "iPhone 14 Pro Max",
  "iPhone 15",
  "iPhone 15 Plus",
  "iPhone 15 Pro",
  "iPhone 15 Pro Max",
  "iPhone 16",
  "iPhone 16 Plus",
  "iPhone 16 Pro",
  "iPhone 16 Pro Max",
  "iPhone 17",
  "iPhone 17 Pro",
  "iPhone 17 Pro Max",
];
const PRECIO_ESTUCHE = "$19.990 c/u";

const CABLES_CARGADOR_20W = [
  { etiqueta: "Tipo C a Tipo C", agotado: false },
  { etiqueta: "Tipo C a Lightning", agotado: false },
];
const PRECIO_CARGADOR_20W = "$39.990";

const productos = {
  audifonos: [
    {
      nombre: "AirPods Pro 2",
      marca: "Calidad 1.1",
      desc: "Calidad de sonido con cancelación de ruido y almohadillas intercambiables.",
      precioPromocion: "$69.990",
      destacado: true,
      imagenes: [
        "imagenes/productos/airpods-pro-2-1.jpg",
      ],
    },
    {
      nombre: "AirPods Pro 3",
      marca: "Calidad 1.1",
      desc: "Sonido increíble con cancelación de ruido, alta definición y función de traducción de idiomas.",
      precioPromocion: "$89.990",
      destacado: true,
      imagenes: [
        "imagenes/productos/airpods-pro-3-1.jpg",
        "imagenes/productos/airpods-pro-3-2.jpg",
        "imagenes/productos/airpods-pro-3-3.jpg",
      ],
    },
  ],

  smartwatches: [
    {
      nombre: "Apple Watch Serie 11 46mm",
      marca: "Calidad 1.1",
      desc: "Calidad 1.1, diseño premium, pantalla increíble y múltiples funciones como monitoreo de salud, recibir notificaciones y llamadas.",
      precioPromocion: "$149.990",
      destacado: true,
      imagenes: [
        "imagenes/productos/apple-watch-s11-46mm-1.jpg",
      ],
    },
    {
      nombre: "Smartwatch HK Pro Max",
      marca: "Calidad 1.1",
      desc: "Pantalla AMOLED de alta definición, llamadas y notificaciones (WhatsApp y mensajes), monitoreo deportivo y diferentes estilos de fondo. Incluye 2 correas, cable de carga y manual.",
      tipoVariante: "el modelo",
      variantes: [
        { etiqueta: "HK 11 Pro Max", precio: "$179.990" },
        { etiqueta: "HK 10 Pro Max Plus", precio: "$179.990" },
      ],
      imagenes: [
        "imagenes/productos/hk11-pro-max-1.jpg",
        "imagenes/productos/hk11-pro-max-2.jpg",
        "imagenes/productos/hk11-pro-max-3.jpg",
        "imagenes/productos/hk11-pro-max-4.jpg",
      ],
    },
  ],

  cargadores: [
    {
      nombre: "Cargador Completo 20W",
      marca: "Calidad 1.1",
      desc: "Cargador de 20 W de carga rápida, con cable de 1 m Tipo C a Tipo C o Tipo C a Lightning.",
      tipoVariante: "el tipo de cable",
      variantes: CABLES_CARGADOR_20W.map((c) => ({
        etiqueta: c.etiqueta,
        precio: PRECIO_CARGADOR_20W,
        agotado: c.agotado,
      })),
      destacado: true,
      imagenes: [
        "imagenes/productos/cargador-completo-20w-1.jpg",
        "imagenes/productos/cargador-completo-20w-2.jpg",
      ],
    },
    {
      nombre: "Cubo de Carga 40W Original Apple",
      marca: "Original Apple",
      desc: "Cubo de carga rápida de 40 W: segura y eficiente. ¡Potencia y calidad para tu dispositivo!",
      precioPromocion: "$89.990",
      destacado: true,
      img: "imagenes/productos/cubo-40w-apple.jpg",
    },
    {
      nombre: "Batería MagSafe 5.000mAh",
      marca: "Calidad 1.1",
      desc: "Batería portátil inalámbrica y magnética para iPhone. Diseño compacto y ligero, ideal para llevar a cualquier lugar.",
      precioPromocion: "$54.990",
      imagenes: [
        "imagenes/productos/bateria-magsafe-1.jpg",
        "imagenes/productos/bateria-magsafe-2.jpg",
      ],
    },
  ],

  estuches: [
    {
      nombre: "Estuches en Silicona para iPhone (Todos los modelos)",
      marca: "Calidad 1.1",
      desc: "Protege tu celular con una buena funda antigolpes en silicona. Elige el modelo de tu iPhone.",
      tipoVariante: "tu modelo de iPhone",
      variantes: MODELOS_IPHONE.map((m) => ({ etiqueta: m, precio: PRECIO_ESTUCHE })),
      imagenes: [
        "imagenes/productos/estuche-silicona-iphone-1.jpg",
      ],
    },
    {
      nombre: "Estuches Decorativos para Cargadores",
      marca: "Calidad 1.1",
      desc: "Protectores decorativos con diseños de personajes, animalitos y figuras. Ayudan a proteger y personalizar tu cargador. Pregunta por los diseños disponibles.",
      precioPromocion: "$14.990 c/u",
      imagenes: [
        "imagenes/productos/estuche-cargador-1.jpg",
      ],
    },
  ],
};
