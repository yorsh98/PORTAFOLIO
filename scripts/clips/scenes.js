/* Guiones de los clips. Coordenadas en fracciones de la captura (0..1).
   cam: [t, centroX, centroY, anchoVisible] · cur: [t, x, y, clic?] · t en segundos desde el inicio de la toma. */
const P = window.ROOT + '/public/images/projects/';
const V4 = window.HOME + '/4totop-videos/videos/';
const css = (x, y) => [x / 1600, y / 900];
// Tapa el logo institucional de la barra lateral
const LOGO = [[.0085, .01, .049, .052, '#0a2e5e']];
const v4 = (n, img, o) => ({ img: `${V4}${n}/ui/${img}.jpg`, cover: LOGO, ...o });
const AUD = '05-audiencias', CNV = '10-convertir-archivos';
const FULL = [.5, .5, 1];

const SCENES = {
  '4totop': { shots: [
    v4(AUD, '001', { d: 1.7, cam: [[0, ...FULL], [1.5, ...FULL]], cur: [[0, .55, .62], [1.4, ...css(120, 293), 1]] }),
    v4(AUD, '002', { d: 1.3, cam: [[.4, .55, .3, .82]], cur: [[1, ...css(900, 128), 1]] }),
    v4(AUD, '003', { d: 1.8, cam: [[.8, .56, .42, .72]], cur: [[1.5, ...css(452, 374), 1]] }),
    v4(AUD, '004', { d: 2.1, cam: [[.3, .56, .42, .72], [1.9, .56, .6, .72]], cur: [[1.8, ...css(980, 640)]] }),
    v4(CNV, '019', { d: 1.7, cam: [[.7, ...FULL], [1.5, ...FULL]], cur: [[1.4, ...css(794, 722), 1]] }),
    v4(CNV, '021', { d: .9, cover: [], cam: [[.8, .5, .45, .94]], cur: [[.8, ...css(384, 445), 1]] }),
    ...['022', '023', '024', '025', '026', '027', '028', '029'].map((n, i) =>
      v4(CNV, n, { d: .13, fade: .04, cover: [], cur: [[.06, ...css(451 + i * 66.8, 445)]] })),
    v4(CNV, '030', { d: 1.8, fade: .1, cover: [], cam: [[.2, .5, .5, .94], [1.2, ...FULL]], cur: [[.2, ...css(919, 445)], [1.5, ...css(1440, 848), 1]] }),
    v4(CNV, '031', { d: 2, cover: [], cur: [[1.2, ...css(290, 350)]] })
  ] },

  'plataforma-ia-unificada': { shots: [
    { img: P + 'JUSTICIA/03-asistente.webp', d: 2, cam: [[0, .5, .45, .9], [1.8, .56, .45, .66]], cur: [[0, .72, .8], [1.6, .72, .475, 1]] },
    { img: P + 'JUSTICIA/04-conversacion.webp', d: 3.4, reveal: { box: [.359, .075, .327, .695], color: '#fff', from: .2, d: 2.1 }, cam: [[.4, .53, .4, .66], [2.2, .53, .56, .66], [2.9, .46, .5, .92]], cur: [[1.8, .74, .62], [3.1, .06, .178, 1]] },
    { img: P + 'JUSTICIA/06-centro-agentes.webp', d: 2.5, cam: [[.1, .4, .4, .92], [1.2, .56, .4, .74], [2, .46, .4, .92]], cur: [[1.1, .66, .3], [2.2, .06, .211, 1]] },
    { img: P + 'JUSTICIA/07-centro-comando.webp', d: 2.7, cam: [[0, .5, .4, .92], [1.6, .46, .66, .88], [2.4, .46, .4, .92]], cur: [[1.6, .55, .8], [2.5, .06, .111, 1]] }
  ] },

  anonimizador: { shots: [
    { img: P + 'ANONIMIZADOR/01-general.webp', d: 1.9, cam: [[0, .5, .4, .9], [1.6, .58, .32, .7]], cur: [[0, .6, .62], [1.6, .808, .175, 1]] },
    { img: P + 'ANONIMIZADOR/02-proteger-documento.webp', d: 1.6, cam: [[.9, .54, .6, .6]], cur: [[1.3, .65, .645, 1]] },
    { img: P + 'ANONIMIZADOR/03-analisis-profundo.webp', d: 1.4, fade: .15, cam: [[.2, .54, .6, .6]], cur: [[1.1, .441, .787, 1]] },
    { img: P + 'ANONIMIZADOR/04-revision-entidades.webp', d: 2.9, cam: [[.8, .36, .4, .52], [1.7, .36, .4, .52]], cur: [[.9, .33, .46], [2.6, .155, .244, 1]] },
    { img: P + 'ANONIMIZADOR/05-control-calidad.webp', d: 3.2, cam: [[1.1, .7, .32, .5], [2.6, .7, .32, .5]], cur: [[1.2, .78, .37]] }
  ] },

  'chatbot-unijud': { shots: [
    { img: P + 'CHATBOT RAG/Captura-desde-2026-07-28-21-14-20.webp', d: 2, cam: [[0, .56, .6, .72], [1.8, .6, .68, .6]], cur: [[0, .82, .82], [1.4, .78, .84]] },
    { img: P + 'CHATBOT RAG/Captura-desde-2026-07-28-21-15-12.webp', d: 5, reveal: { box: [.385, .19, .4, .67], color: '#f6f8fb', from: .1, d: 2.8 }, cam: [[.5, .58, .36, .56], [3.2, .58, .66, .56], [4.2, .58, .7, .56]], cur: [[2.6, .72, .62], [4.7, .694, .974, 1]] },
    { img: P + 'CHATBOT RAG/1.webp', d: 3, cam: [[.3, .5, .5, .93], [2.2, .46, .5, .72]], cur: [[1.4, .434, .43, 1]] }
  ] },

  // Las capturas traen el cursor del sistema incrustado: se tapa, igual que el teléfono.
  'crm-whatsapp': { shots: [
    { img: P + 'CRM-WHATSAPP/1.webp', d: 1.7, patch: [[.305, .245, .028, .045, .035, 0]], cam: [[0, .465, .4, .93], [1.5, .465, .4, .93]], cur: [[0, .5, .5], [1.4, .055, .191, 1]] },
    { img: P + 'CRM-WHATSAPP/Captura desde 2026-08-11 22-04-10.webp', d: 2, patch: [[.245, .262, .048, .024, .048, 0]], cam: [[1.2, .52, .3, .6]], cur: [[1.1, .543, .262], [1.7, .543, .262, 1]] },
    { img: P + 'CRM-WHATSAPP/Captura desde 2026-08-11 22-04-29.webp', d: 1.8, patch: [[.245, .262, .048, .024, .048, 0], [.243, .5, .022, .045, 0, .07]], cam: [[.9, .5, .48, .5]], cur: [[1, .69, .6]] },
    { img: P + 'CRM-WHATSAPP/Captura desde 2026-08-11 22-04-36.webp', d: 3.1, fade: .15, patch: [[.245, .262, .048, .024, .048, 0], [.376, .635, .022, .05, -.022, 0]], cam: [[.3, .5, .5, .46], [1.8, .5, .5, .46], [2.7, .465, .4, .93]], cur: [[2, .69, .62], [2.8, .055, .29, 1]] },
    { img: P + 'CRM-WHATSAPP/Captura desde 2026-08-11 22-03-39.webp', d: 2.4, patch: [[.6, .513, .03, .024, .05, 0]], cam: [[.9, .55, .32, .7], [1.9, .55, .32, .7]], cur: [[1.2, .77, .34]] }
  ] },

  proviemplea: { shots: [
    { img: P + 'proviemplea/01-01-inicio-portada.webp', d: 1.8, cam: [[0, ...FULL], [1.6, .5, .5, .92]], cur: [[0, .6, .75], [1.5, .55, .7]] },
    { img: P + 'proviemplea/01-02-accesos-persona-empresa-admin.webp', d: 1.8, cam: [[1, .5, .4, .8]], cur: [[1.5, .42, .405, 1]] },
    { img: P + 'proviemplea/03-01-panel-empresa-vitrina-talentos.webp', d: 2.2, cam: [[1.3, .62, .56, .64]], cur: [[1.9, .518, .76, 1]] },
    { img: P + 'proviemplea/03-03-cv-protegido-educacion-experiencia.webp', d: 2.3, cam: [[.5, .63, .42, .6], [2, .63, .62, .6]], cur: [[1.6, .58, .66]] },
    { img: P + 'proviemplea/03-04-contacto-intermediado.webp', d: 1.7, cam: [[.6, .63, .66, .6]], cur: [[1.2, .52, .88, 1]] },
    { img: P + 'proviemplea/04-01-panel-admin-metricas.webp', d: 2.3, cam: [[.9, .48, .5, .86], [1.6, .48, .5, .86]], cur: [[1.4, .62, .42]] }
  ] },

  ventasfix: { shots: [
    { img: P + 'ventasfix/tienda-02-inicio.webp', d: 1.8, cam: [[0, ...FULL], [1.5, .56, .45, .86]], cur: [[0, .5, .8], [1.4, .64, .69]] },
    { img: P + 'ventasfix/tienda-03-catalogo.webp', d: 1.8, cam: [[1, .46, .64, .8]], cur: [[1.5, .5, .93, 1]] },
    { img: P + 'ventasfix/tienda-05-carrito.webp', d: 2, cam: [[.9, .8, .5, .62], [1.4, .78, .7, .62]], cur: [[1.7, .933, .915, 1]] },
    { img: P + 'ventasfix/tienda-10-checkout-empresa.webp', d: 1.9, cam: [[.8, .5, .46, .94]], cur: [[1.1, .58, .4]] },
    { img: P + 'ventasfix/backoffice-02-dashboard.webp', d: 1.7, cam: [[.3, .46, .4, .92], [1.5, .46, .4, .92]], cur: [[1.4, .055, .258, 1]] },
    { img: P + 'ventasfix/backoffice-05-productos.webp', d: 2.2, cam: [[1, .56, .36, .7], [1.6, .56, .36, .7]], cur: [[1.2, .6, .42]] }
  ] }
};
