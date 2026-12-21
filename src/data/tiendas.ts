/**
 * Enlaces de terceros separados por función.
 *
 * `pago`       → plataformas donde se paga la edición digital; de allí sale el enlace de descarga.
 * `venta`      → Amazon, Etsy y otras tiendas donde se compra el libro o el audio.
 * `derivados`  → impresión bajo demanda y comercialización de objetos con la marca.
 *
 * Las URL son las bases públicas de cada plataforma. No hay enlaces de afiliado ni
 * tiendas propias confirmadas: `ejemplo: true` marca lo que falta sustituir.
 */
export type GrupoTienda = 'pago' | 'venta' | 'derivados';

export interface Tienda {
  nombre: string;
  grupo: GrupoTienda;
  descripcion: string;
  url: string;
  ejemplo?: boolean;
}

export const tiendas: Tienda[] = [
  {
    nombre: 'Gumroad',
    grupo: 'pago',
    descripcion: 'Pago directo de ediciones digitales. El enlace de descarga se entrega tras la confirmación.',
    url: 'https://gumroad.com/',
    ejemplo: true,
  },
  {
    nombre: 'Hotmart',
    grupo: 'pago',
    descripcion: 'Pago de audios y materiales digitales con sistema de afiliados.',
    url: 'https://hotmart.com/',
    ejemplo: true,
  },
  {
    nombre: 'Amazon',
    grupo: 'venta',
    descripcion: 'Libros impresos y audiolibros. Precio y disponibilidad se confirman en Amazon.',
    url: 'https://www.amazon.com/',
    ejemplo: true,
  },
  {
    nombre: 'Etsy',
    grupo: 'venta',
    descripcion: 'Ediciones y objetos relacionados con las obras de Piróforo.',
    url: 'https://www.etsy.com/',
    ejemplo: true,
  },
  {
    nombre: 'Printful',
    grupo: 'derivados',
    descripcion: 'Impresión bajo demanda de camisetas, tazas y láminas, sin stock propio.',
    url: 'https://www.printful.com/',
    ejemplo: true,
  },
  {
    nombre: 'Redbubble',
    grupo: 'derivados',
    descripcion: 'Pósteres, cuadernos y accesorios con el emblema del fuego.',
    url: 'https://www.redbubble.com/',
    ejemplo: true,
  },
];

export const gruposTienda: { clave: GrupoTienda; titulo: string; texto: string }[] = [
  {
    clave: 'pago',
    titulo: 'Plataformas de pago para electrónicos',
    texto: 'Aquí se paga la edición digital. La descarga se entrega después de confirmar el pedido.',
  },
  {
    clave: 'venta',
    titulo: 'Plataformas de venta de libros y audios',
    texto: 'Amazon y Etsy gestionan precio, pago y entrega. Piróforo solo enlaza.',
  },
  {
    clave: 'derivados',
    titulo: 'Print on demand y otros derivados',
    texto: 'Objetos y materiales con la marca, producidos por terceros.',
  },
];
