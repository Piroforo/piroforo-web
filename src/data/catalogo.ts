/**
 * Fuente única del catálogo.
 *
 * modalidad:
 *   gratis       → texto de distribución pública; el enlace lleva a la fuente original.
 *   venta        → edición propia con enlace de pago activo (ninguno todavía).
 *   preparacion  → obra real verificada, sin enlace de pago ni de descarga.
 *
 * No hay títulos ficticios ni precios inventados. Los precios marcados como
 * `precio` proceden de la documentación interna y no son un precio de venta
 * confirmado en ninguna plataforma.
 */
export type TipoObra = 'libro' | 'audio';
export type Modalidad = 'gratis' | 'venta' | 'preparacion';

export interface Obra {
  slug: string;
  titulo: string;
  autor: string;
  tipo: TipoObra;
  modalidad: Modalidad;
  categoria: string;
  descripcion: string;
  formatos: string[];
  nota?: string;
  portada?: string;
  enlace?: string;
  fuente?: string;
  idioma?: string;
  licencia?: string;
  precio?: string;
  enlacePago?: string;
  destacada?: boolean;
  /** Obra técnica de la línea de sistemas (p. ej. Sistema Omega de Due Diligence). */
  tecnica?: boolean;
  /** Serie editorial a la que pertenece, cuando aplica. */
  serie?: string;
}

export const obras: Obra[] = [
  // ── Obras propias: datos tomados de los proyectos reales ────────────────
  {
    slug: 'la-odisea',
    titulo: 'La Odisea',
    autor: 'Pedro Córcega',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Arquetipos Vivos',
    descripcion:
      'Del caballo de Troya al lecho de Ítaca. Un regreso contado tres veces: la pintura lo detiene, el arquetipo lo nombra, el hexagrama lo sitúa.',
    formatos: ['PDF', 'EPUB'],
    nota: 'Serie cerrada de catorce capítulos con PDF de imprenta y EPUB medidos. Pendiente el visto bueno final, el número de volumen y el enlace de pago.',
    precio: 'Referencia interna: EPUB 12,99 USD · PDF 14,99 USD · pack 17,99 USD',
    destacada: true,
  },
  {
    slug: 'eneas',
    titulo: 'Eneas',
    autor: 'Pedro Córcega',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Arquetipos Vivos',
    descripcion:
      'Del incendio de Troya a la fundación de Roma. Cuatro capítulos, treinta y nueve láminas y una lectura del I Ching y del Bagua sobre el viaje de Eneas.',
    formatos: ['PDF', 'EPUB'],
    nota: 'Producción cerrada, sin publicar. Falta la revisión que el dueño tiene pendiente, además del ISBN y el enlace de pago.',
    precio: 'Referencia interna: ebook 12,99 USD · impreso 34,99 USD',
    destacada: true,
  },
  {
    slug: 'omega-dd',
    titulo: 'Sistema Omega de Due Diligence',
    autor: 'Pedro Córcega',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Libros técnicos',
    tecnica: true,
    serie: 'Banderas Rojas · Caso Ω-01',
    descripcion:
      'El sistema forense de defensa contra el fraude en commodities e instrumentos de deuda. El fraude no se detecta leyendo el contrato: se detecta leyendo lo que el contrato no dice.',
    formatos: ['PDF', 'EPUB'],
    nota: 'Obra terminada con SDK reservado. Tres volúmenes: Doctrina, Motor y SDK. Sin ISBN propio ni enlace de pago activo. El nombre correcto es Sistema Omega de Due Diligence; “OMEGA DD” queda como abreviatura interna.',
    precio: 'Referencia interna: Parte I 12,99 USD · Parte II 9,99 USD · Volumen III 7,99 USD',
    destacada: true,
  },
  {
    slug: 'el-caliz-de-los-reyes',
    titulo: 'El cáliz de los reyes',
    autor: 'Pedro Córcega',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Ensayo narrativo',
    descripcion:
      'Conocido también como El Santo Grial. Una reliquia, dos pergaminos y una muesca que atraviesa siglos: un recorrido de Jerusalén a León que separa hechos, hipótesis y tradición.',
    formatos: ['PDF', 'EPUB'],
    nota: 'Borrador en revisión. No se publica hasta resolver las verificaciones de hechos y derechos marcadas como pendientes.',
    precio: 'Referencia interna: lanzamiento 4,99 USD · precio regular 6,99 USD',
    destacada: true,
  },
  {
    slug: 'codigo-naranja',
    titulo: 'Código Naranja',
    autor: 'Pedro Córcega',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Novela',
    descripcion:
      'Dos hermanas venezolanas. Un código escondido en abanicos. Diez mil razones para no beber el zumo.',
    formatos: ['PDF', 'EPUB'],
    nota: 'Manuscrito final con EPUB 3.3 y PDF de muestra. Editorial, año, ISBN, palabras clave y precio siguen pendientes en los metadatos.',
  },
  {
    slug: 'el-mecanismo-de-la-duda',
    titulo: 'El Mecanismo de la Duda',
    autor: 'Pedro Córcega',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Novela corta',
    descripcion:
      'Novela corta filosófica y ficción histórica alegórica, ambientada en una China inspirada en la dinastía Ming del siglo XV.',
    formatos: ['PDF', 'EPUB'],
    nota: 'Edición corregida para publicación. Sin precio ni enlace de pago.',
  },
  {
    slug: 'la-cuenta',
    titulo: 'La Cuenta',
    autor: 'Pedro Córcega',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Narrativa',
    descripcion:
      'Libro terminado en DOCX, EPUB y PDF, con prólogo titulado «El mensaje».',
    formatos: ['PDF', 'EPUB'],
    nota: 'No hay línea de estado ni precio en los archivos. Sin enlace de pago.',
  },
  {
    slug: '3i-atlas',
    titulo: '3I/ATLAS',
    autor: 'Pendiente de confirmar',
    tipo: 'libro',
    modalidad: 'preparacion',
    categoria: 'Ensayo visual',
    descripcion:
      'Interior y cubierta preparados para revisión en pantalla y envío a prueba física.',
    formatos: ['PDF'],
    nota: 'El nombre del autor que irá en la portada sigue sin resolver. No se declara listo para imprenta.',
  },

  // ── Textos de distribución pública ──────────────────────────────────────
  {
    slug: 'frankenstein',
    titulo: 'Frankenstein',
    autor: 'Mary Shelley',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'El monstruo y el espejo',
    descripcion: 'La novela gótica de la creación y la identidad, en el texto base de Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/84',
    fuente: 'Project Gutenberg',
    idioma: 'Inglés',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Falta una traducción española verificable antes de preparar una edición propia.',
  },
  {
    slug: 'moby-dick',
    titulo: 'Moby Dick',
    autor: 'Herman Melville',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'Primeros viajes imposibles',
    descripcion: 'La caza de la ballena blanca en el texto base de Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/15',
    fuente: 'Project Gutenberg',
    idioma: 'Inglés',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Falta una traducción española verificable.',
  },
  {
    slug: 'la-metamorfosis',
    titulo: 'La metamorfosis',
    autor: 'Franz Kafka',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'El monstruo y el espejo',
    descripcion: 'Gregor Samsa se despierta convertido en insecto. Texto español de Wikisource.',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/La_metamorfosis_(Kafka)',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'La versión española tiene tres capítulos. Hay una edición alemana en Gutenberg (ID 22367). Conviene cotejar la traducción.',
  },
  {
    slug: 'meditaciones',
    titulo: 'Meditaciones',
    autor: 'Marco Aurelio',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'Pensar antes del ruido',
    descripcion: 'Soliloquios del emperador estoico, en la traducción española de Jacinto Díaz de Miranda.',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/Soliloquios',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'Traducción de 1888. Verificar el estado de la traducción antes de cualquier edición comercial.',
  },
  {
    slug: 'dracula',
    titulo: 'Drácula',
    autor: 'Bram Stoker',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'El monstruo y el espejo',
    descripcion: 'El clásico del vampiro en el texto base de Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/345',
    fuente: 'Project Gutenberg',
    idioma: 'Inglés',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Falta una traducción española verificable.',
  },
  {
    slug: 'las-flores-del-mal',
    titulo: 'Las flores del mal',
    autor: 'Charles Baudelaire',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'El monstruo y el espejo',
    descripcion: 'Poesía en español, traducción de Eduardo Marquina (1905), desde Wikisource.',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/Las_flores_del_mal',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'Existe también el texto francés en Gutenberg (ID 6099).',
  },
  {
    slug: 'el-retrato-de-dorian-gray',
    titulo: 'El retrato de Dorian Gray',
    autor: 'Oscar Wilde',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'El monstruo y el espejo',
    descripcion: 'El retrato que envejece en lugar de su dueño, en texto español de Wikisource.',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/El_retrato_de_Dorian_Gray',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'Veintiuna secciones; el traductor no consta en la ficha de procedencia.',
  },
  {
    slug: 'cartas-a-lucilio',
    titulo: 'Cartas a Lucilio',
    autor: 'Séneca',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'Pensar antes del ruido',
    descripcion: 'Cartas morales en la traducción colectiva de Wikisource.',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/Cartas_a_Lucilio_(Wikisource_tr.)',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'Traducción marcada como incompleta. Conviene cotejar con la edición de Navarro y Calvo.',
  },
  {
    slug: 'veinte-mil-leguas',
    titulo: 'Veinte mil leguas de viaje submarino',
    autor: 'Julio Verne',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'Primeros viajes imposibles',
    descripcion: 'El viaje del Nautilus en español, traducción de Miguel Bartual (1933).',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/Veinte_mil_leguas_de_viaje_submarino',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'Existe también el texto inglés en Gutenberg (ID 164).',
  },
  {
    slug: 'la-maquina-del-tiempo',
    titulo: 'La máquina del tiempo',
    autor: 'H. G. Wells',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'Primeros viajes imposibles',
    descripcion: 'El viajero regresa del año 802701 en el texto base de Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/35',
    fuente: 'Project Gutenberg',
    idioma: 'Inglés',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Falta una traducción española verificable.',
  },
  {
    slug: 'orgullo-y-prejuicio',
    titulo: 'Orgullo y prejuicio',
    autor: 'Jane Austen',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'La ciudad que devora',
    descripcion: 'Elizabeth Bennet y el señor Darcy, en una edición impresa de 1924 desde Wikisource.',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/Orgullo_y_prejuicio',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'El traductor no consta en la ficha de procedencia.',
  },
  {
    slug: 'crimen-y-castigo',
    titulo: 'Crimen y castigo',
    autor: 'Fiódor Dostoievski',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'La ciudad que devora',
    descripcion: 'Raskólnikov y la teoría del superhombre, en traducción anónima antigua desde Wikisource.',
    formatos: ['TXT'],
    enlace: 'https://es.wikisource.org/wiki/Crimen_y_castigo_(tr._anónima)',
    fuente: 'Wikisource en español',
    idioma: 'Español',
    licencia: 'Texto wiki bajo CC BY-SA 4.0',
    nota: 'Gutenberg ofrece además una versión en inglés (ID 2554) y «El crimen y el castigo» (ID 61851).',
  },
  {
    slug: 'don-quijote',
    titulo: 'Don Quijote',
    autor: 'Miguel de Cervantes Saavedra',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'La ciudad que devora',
    descripcion: 'El texto original en español de la primera parte, desde Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/2000',
    fuente: 'Project Gutenberg',
    idioma: 'Español',
    licencia: 'Dominio público en EE. UU. según la fuente',
  },
  {
    slug: 'los-miserables',
    titulo: 'Los miserables',
    autor: 'Víctor Hugo',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'La ciudad que devora',
    descripcion: 'Jean Valjean en la traducción española de Jacinto Labaila (1887).',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/75739',
    fuente: 'Project Gutenberg',
    idioma: 'Español',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Enlace a la Parte I. La Parte II está en Gutenberg (ID 78068) y hay versión en Wikisource (traducción Labaila).',
  },
  {
    slug: 'cuentos-de-edgar-allan-poe',
    titulo: 'Cuentos de Edgar Allan Poe',
    autor: 'Edgar Allan Poe',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'El monstruo y el espejo',
    descripcion: 'Antología antigua de relatos en español desde Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/46196',
    fuente: 'Project Gutenberg',
    idioma: 'Español',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Antología, no la obra completa.',
  },
  {
    slug: 'ensayos-de-montaigne',
    titulo: 'Ensayos de Montaigne',
    autor: 'Michel de Montaigne',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'Pensar antes del ruido',
    descripcion: 'Los ensayos en el texto base de Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/3600',
    fuente: 'Project Gutenberg',
    idioma: 'Inglés',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Falta una traducción española completa verificable.',
  },
  {
    slug: 'madame-bovary',
    titulo: 'Madame Bovary',
    autor: 'Gustave Flaubert',
    tipo: 'libro',
    modalidad: 'gratis',
    categoria: 'La ciudad que devora',
    descripcion: 'El texto francés de Emma Bovary desde Project Gutenberg.',
    formatos: ['EPUB', 'TXT'],
    enlace: 'https://www.gutenberg.org/ebooks/14155',
    fuente: 'Project Gutenberg',
    idioma: 'Francés',
    licencia: 'Dominio público en EE. UU. según la fuente',
    nota: 'Falta una traducción española verificable.',
  },
];

export const esGratis = (o: Obra) => o.modalidad === 'gratis';
export const esVenta = (o: Obra) => o.modalidad === 'venta';
export const esPropio = (o: Obra) => !esGratis(o);
export const esTecnica = (o: Obra) => Boolean(o.tecnica);
export const porSlug = (slug: string) => obras.find((o) => o.slug === slug);
