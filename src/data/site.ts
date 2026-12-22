export const site = {
  name: 'Piróforo',
  legalName: 'Piróforo™',
  tagline: 'El que lleva el fuego',
  description:
    'Libros de distribución pública, ediciones digitales propias y enlaces a plataformas de pago, venta y print on demand. Sin registro y sin cobro en este sitio.',
  // Sin ubicación pública, según decisión del dueño.
  url: 'https://piroforo.pages.dev',
  email: 'pedro.corcega@gmail.com',
  whatsapp: '+58 412 609 7138',
  whatsappLink: 'https://wa.me/584126097138',
  datosContactoPendientes: false,
  currency: 'USD',
  locale: 'es',
};

export const nav = [
  { label: 'Inicio', href: '/' },
  { label: 'Biblioteca libre', href: '/biblioteca-libre/' },
  { label: 'Tienda digital', href: '/tienda/' },
  { label: 'Libros técnicos', href: '/libros-tecnicos/' },
  { label: 'Plataformas y derivados', href: '/tiendas-aliadas/' },
  { label: 'Rutas de lectura', href: '/rutas/' },
  { label: 'Sobre Piróforo', href: '/sobre/' },
];

export const footerLinks = [
  {
    title: 'Explorar',
    links: [
      { label: 'Biblioteca libre', href: '/biblioteca-libre/' },
      { label: 'Tienda digital', href: '/tienda/' },
      { label: 'Libros técnicos', href: '/libros-tecnicos/' },
      { label: 'Rutas de lectura', href: '/rutas/' },
    ],
  },
  {
    title: 'Piróforo',
    links: [
      { label: 'Manifiesto', href: '/sobre/' },
      { label: 'Preguntas frecuentes', href: '/faq/' },
      { label: 'Contacto', href: '/contacto/' },
    ],
  },
  {
    title: 'Comercio',
    links: [
      { label: 'Plataformas y derivados', href: '/tiendas-aliadas/' },
      { label: 'Términos y licencias', href: '/legal/' },
    ],
  },
];
