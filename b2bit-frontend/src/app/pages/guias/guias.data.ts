// Guías PDF privadas (/g/<slug>). No hay listado público ni enlaces desde otras páginas.
//
// Para añadir una guía: copia el PDF a src/assets/guias/ y añade una línea aquí.
// El slug debe ser aleatorio y único (12 caracteres [a-z0-9]); generarlo con:
//   node -e "const c=require('crypto');console.log(Array.from(c.randomBytes(12),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join(''))"
// Nunca uses palabras legibles en el slug.

export type EstadoGuia = 'lista' | 'preparacion';

export interface Guia {
  /** Parte secreta de la URL: /g/<slug> */
  slug: string;
  /** Uso interno (analítica). Nunca se muestra al visitante. */
  palabraClave: string;
  /** Publicación de origen, p. ej. 'Carrusel "..." (IG, mié 18 nov)' */
  publicacion: string;
  titulo: string;
  /** Nombre del PDF dentro de src/assets/guias/ */
  archivo: string;
  estado: EstadoGuia;
}

export const GUIAS_RUTA_ASSETS = '/assets/guias/';

export const GUIAS: Guia[] = [
  { slug: 'qki9mmbdbg58', palabraClave: 'EMPIEZA', publicacion: 'Carrusel "Primeros pasos con la IA" (IG, mié 18 nov)', titulo: 'Primeros pasos con la IA', archivo: '2026-11-18_GUIA_Primeros-pasos-con-la-IA.pdf', estado: 'lista' },
  { slug: '9r4l7q8zrcyc', palabraClave: 'MAPA', publicacion: 'Reel "Todas las IA se parecen" (IG + TikTok, mié 25 nov)', titulo: 'El mapa de la IA: las 4 zonas que se repiten en todas', archivo: '2026-11-23_GUIA_MAPA-las-4-zonas-de-la-IA.pdf', estado: 'lista' },
  { slug: 'uz4o7b9xdw30', palabraClave: 'GEMINI', publicacion: 'Clase 2 "Gemini, sin miedo" (lun 30 nov)', titulo: 'Gemini y Nano Banana, sin miedo', archivo: '2026-11-30_GUIA_Gemini-y-Nano-Banana-sin-miedo.pdf', estado: 'lista' },
  { slug: 'rs3kusj3pjc6', palabraClave: 'CHATGPT', publicacion: 'Clase 3 "ChatGPT, sin miedo" (lun 7 dic)', titulo: 'ChatGPT, sin miedo', archivo: '2026-12-07_GUIA_ChatGPT-sin-miedo.pdf', estado: 'lista' },
  { slug: '68c967jwm8jf', palabraClave: 'CLAUDE', publicacion: 'Clase 4 "Claude, sin miedo" (lun 14 dic)', titulo: 'Claude, sin miedo', archivo: '2026-12-14_GUIA_Claude-sin-miedo.pdf', estado: 'lista' },
  { slug: 'oz7fxbdspov1', palabraClave: 'PREGUNTA-V1', publicacion: 'Carrusel y Reel "Pregunta bien" (mediados de dic)', titulo: 'Pregunta bien, responde bien', archivo: '2026-11-30_GUIA_Pregunta-bien-responde-bien.pdf', estado: 'lista' },
  { slug: 'iwpzgrefgcrm', palabraClave: 'CATALOGO', publicacion: 'Humor Ep.2 (Gemini: catálogo con logo, fotos y precios), vie 27 nov', titulo: 'Catálogo con Gemini', archivo: '2026-11-27_GUIA_Catalogo-con-Gemini.pdf', estado: 'lista' },
  { slug: 'qlxlgyyi7acb', palabraClave: 'PROVEEDORES', publicacion: 'Humor Ep.3 (ChatGPT: búsqueda de proveedores y telas), vie 4 dic', titulo: 'Proveedores con ChatGPT', archivo: '2026-12-04_GUIA_Proveedores-con-ChatGPT.pdf', estado: 'lista' },
  { slug: '88ef15dx255h', palabraClave: 'CORREOS', publicacion: 'Humor Ep.4 (Claude: Gmail, clasificar y responder pedidos), vie 11 dic', titulo: 'Correos con Claude', archivo: '2026-12-11_GUIA_Correos-con-Claude.pdf', estado: 'lista' },
  { slug: 'y4s3bdckeczk', palabraClave: 'HUMANOS', publicacion: 'Carrusel resumen (IG, mié 16 dic)', titulo: 'Todo lo que hemos visto: compendio de IA para humanos', archivo: '2026-12-16_GUIA_Resumen-IA-para-humanos.pdf', estado: 'lista' },
  { slug: 'rdu7odo4cacp', palabraClave: 'FACTURAS', publicacion: 'Reel "Facturas con Claude" (IG, mié 23 dic)', titulo: '¿Quién te debe dinero?', archivo: '2026-12-23_GUIA_Facturas-con-Claude.pdf', estado: 'lista' },
  { slug: 'ju7t0ulc2875', palabraClave: 'PRESUPUESTO', publicacion: 'Reel "Presupuestos con Gemini" (IG, mié 30 dic)', titulo: 'Presupuestos hablando', archivo: '2026-12-30_GUIA_Presupuestos-con-Gemini.pdf', estado: 'lista' },
  { slug: '8s2bg2gx3gsl', palabraClave: 'AUDIOS', publicacion: 'Reel "Audios de clienta con Gemini" (IG, vie 8 ene)', titulo: 'Audios de tu clienta, resumidos', archivo: '2027-01-08_GUIA_Audios-de-clienta-con-Gemini.pdf', estado: 'lista' },
  { slug: 'qkg8ychnk236', palabraClave: 'PREGUNTA', publicacion: 'Reel "La IA no te responde mal" (IG, mié 13 ene)', titulo: 'La IA no te responde mal: le estás preguntando mal', archivo: '2027-01-13_GUIA_La-IA-no-te-responde-mal.pdf', estado: 'lista' },
  { slug: '678510342una', palabraClave: 'GESTOR', publicacion: 'Reel "Todo ordenado para tu gestor" (IG, mié 20 ene)', titulo: 'Todo ordenado para tu gestor', archivo: '2027-01-20_GUIA_Todo-ordenado-para-tu-gestor.pdf', estado: 'lista' },
  { slug: 'w7m15bw51418', palabraClave: 'TRABAJOS', publicacion: 'Reel "Tus trabajos ordenados con Claude" (IG, mié 27 ene)', titulo: 'Tus trabajos, ordenados por cliente', archivo: '2027-01-27_GUIA_Tus-trabajos-ordenados-con-Claude.pdf', estado: 'lista' },
  { slug: 'zn6kvvxss3d6', palabraClave: 'CALENDARIO', publicacion: 'Reel "Calendario de publicaciones con Gemini" (IG, mié 3 feb)', titulo: 'Tu mes de publicaciones', archivo: '2027-02-03_GUIA_Calendario-de-publicaciones-con-Gemini.pdf', estado: 'lista' },
  { slug: 'p5925mpj5lrj', palabraClave: 'CONTRATO', publicacion: 'Reel "Contratos con ChatGPT" (IG, mié 10 feb)', titulo: '¿Firmarías sin leerlo?', archivo: '2027-02-10_GUIA_Contratos-con-ChatGPT.pdf', estado: 'lista' }
];
