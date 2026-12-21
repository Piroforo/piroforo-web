export const site = {
  name: 'Piróforo',
  legalName: 'Piróforo™',
  tagline: 'El que lleva el fuego',
  description:
    'Libros de distribución pública, ediciones digitales propias y enlaces a plataformas de pago, venta y print on demand. Sin registro y sin cobro en este sitio.',
  // Sin ubicación pública, según decisión del dueño.
  // Correo y WhatsApp siguen siendo marcadores: no publicar hasta sustituirlos.
  url: 'https://piroforo.pages.dev',
  email: 'hola@piroforo.pages.dev',
  whatsapp: '+58 000 000 0000',
  whatsappLink: 'https://wa.me/580000000000',
  datosContactoPendientes: true,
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
