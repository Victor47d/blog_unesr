/**
 * ==========================================================================
 * ARCHIVO EDITABLE: NARRATIVA DE SERVICIO COMUNITARIO 2026-2
 * Relato sencillo en párrafos e imágenes basado en el Plan de Acción
 * (8 semanas) y actividades realizadas en el Núcleo Palo Verde.
 *
 * Estructura esperada de DATOS_PROYECTO:
 * {
 *   introduccion: string[],
 *   bloques: Array<{
 *     id: string,
 *     titulo: string,
 *     parrafos: string[],
 *     imagenes: Array<{ src: string, pie: string }>
 *   }>,
 *   certificados: Array<{ nombre: string, certificado: string }>,
 *   cierre: string
 * }
 * ==========================================================================
 */

'use strict';

const DATOS_PROYECTO = {
  introduccion: [
    'Entre el 10/10/2026 y el 11/12/2026, doce estudiantes de Licenciatura en Administración mención Informática (Victor Diaz, Carlos Angarita, Clara Rodriguez, Angeliseth Galindez, Gabriela Desantiago, Esneyder Hernandez, Jose Montes, Charles Barrios, Diego Tovar, Olgaris Salas, Delis Veliz y Nicole Graterol), junto al profesor Carlos Luis Clemente, desarrollamos el proyecto de Servicio Comunitario 2026-2 «Plataforma Robinson Informativa de la Comunidad Estudiantil» en la UNESR Núcleo Palo Verde.',
    'El trabajo avanzó de manera transversal: mientras apoyábamos en las jornadas operativas, culturales y administrativas del núcleo, construíamos este blog web semana a semana con los recursos de la universidad y siguiendo el Plan de Acción.'
  ],

  bloques: [
    {
      id: 'inicio',
      titulo: '10 y 17 de octubre de 2026',
      parrafos: [
        'Inducción en el Servicio Comunitario y reunión de planeación en el núcleo para establecer el cronograma de actividades del Servicio Comunitario, conformación de equipos de trabajo y selección de voceros.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/induccion.webp', pie: 'Inducción en el Servicio Comunitario' },
        { src: 'assets/servicio-comunitario/PlanificacionProyecto-inicio.webp', pie: 'Reunión de planeación en el núcleo y conformación de equipos de trabajo' }
      ]
    },
    {
      id: 'semana-1',
      titulo: 'Semana 1 · 19 de octubre al 24 de octubre de 2026',
      parrafos: [
        'Se definió la estructura básica del blog utilizando código HTML incluyendo los colores y elementos de identidad institucional de la UNESR. Se hizo un recorrido por cada una de las oficinas y lugares del núcleo para obtener detalles e información que podría ser relevante para los participantes y también detectar algunas de las inquietudes expresadas respecto a la universidad. Este fue el punto de partida para seleccionar y organizar el contenido del blog.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/01-etapa-01-solo-header.webp', pie: 'Estructura básica inicial del blog en HTML' },
        { src: 'assets/servicio-comunitario/02-etapa-02-header-con-estilos.webp', pie: 'Incorporación de colores e identidad institucional de la UNESR' },
        { src: 'assets/servicio-comunitario/levantamiento-inicial-entrevistas.webp', pie: 'Recorrido inicial por oficinas y lugares del núcleo' },
        { src: 'assets/servicio-comunitario/levantamiento-inicial-entrevistas2.webp', pie: 'Levantamiento de información e inquietudes con participantes' }
      ]
    },
    {
      id: 'semana-2',
      titulo: 'Semana 2 · 26 de octubre al 31 de octubre de 2026',
      parrafos: [
        'Creación del encabezado principal del blog, menú de navegación, sección oficinas y sus respectivos horarios de atención. Además se colaboró en las audiciones de La Voz Universitaria, se celebró el natalicio de Simón Rodríguez, se participó en la organización del evento Robinson Fest y jornadas de pesaje. Para finalizar las actividades de esta semana se dio inicio al proceso de digitalización de actas de Servicio Comunitario en la oficina del Piso 3.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/03-etapa-03-agrega-banner-hero.webp', pie: 'Creación del encabezado principal del blog' },
        { src: 'assets/servicio-comunitario/04-etapa-04-agrega-navbar-y-layout.webp', pie: 'Menú de navegación y distribución general del blog' },
        { src: 'assets/servicio-comunitario/08-etapa-08-agrega-oficinas-lorem.webp', pie: 'Sección de oficinas y horarios de atención' },
        { src: 'assets/servicio-comunitario/audicion-la-voz.webp', pie: 'Audiciones de La Voz Universitaria' },
        { src: 'assets/servicio-comunitario/audicion-la-voz-2.webp', pie: 'Audiciones de La Voz Universitaria' },
        { src: 'assets/servicio-comunitario/audicion-la-voz-3.webp', pie: 'Audiciones de La Voz Universitaria' },
        { src: 'assets/servicio-comunitario/robinson-fest-2.webp', pie: 'Participación y apoyo en el evento Robinson Fest' },
        { src: 'assets/servicio-comunitario/robinson-fest-3.webp', pie: 'Participación y apoyo en el evento Robinson Fest' },
        { src: 'assets/servicio-comunitario/robinson-fest-4.webp', pie: 'Participación y apoyo en el evento Robinson Fest' },
        { src: 'assets/servicio-comunitario/digitalizacion-1.webp', pie: 'Inicio de digitalización de actas en la oficina del Piso 3' }
      ]
    },
    {
      id: 'semana-3',
      titulo: 'Semana 3 · 02 de noviembre al 07 de noviembre de 2026',
      parrafos: [
        'Desarrollo de secciones de espacios del núcleo y canales de información en el blog. Además se continuó con el proceso de digitalización de actas en la oficina del Piso 3.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/07-etapa-07-agrega-espacios.webp', pie: 'Desarrollo de la sección de espacios del núcleo' },
        { src: 'assets/servicio-comunitario/06-etapa-06-cartelera-interactiva-js.webp', pie: 'Desarrollo de la sección de canales informativos en el blog' },
        { src: 'assets/servicio-comunitario/digitalizacion-2.webp', pie: 'Digitalización de actas en la oficina del Piso 3' },
        { src: 'assets/servicio-comunitario/digitalizacion-3.webp', pie: 'Revisión y digitalización de actas en la oficina del Piso 3' }
      ]
    },
    {
      id: 'semana-4',
      titulo: 'Semana 4 · 09 de noviembre al 14 de noviembre de 2026',
      parrafos: [
        'Desarrollo de secciones de profesores activos y preguntas frecuentes del blog. Apoyo en jornada de carnetización y de protocolo del Festival de la Voz Universitaria.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/09-etapa-09-agrega-faq.webp', pie: 'Desarrollo de las secciones de profesores activos y preguntas frecuentes' },
        { src: 'assets/servicio-comunitario/voz-universitaria.webp', pie: 'Apoyo de protocolo en el Festival de la Voz Universitaria' }
      ]
    },
    {
      id: 'semana-5',
      titulo: 'Semana 5 · 16 de noviembre al 21 de noviembre de 2026',
      parrafos: [
        'Pruebas del blog desde PC y celular para realizar los ajustes correspondientes a su presentación visual y asegurar el buen funcionamiento de sus menús y botones, y se continuó con la digitalización de actas en la oficina del Piso 3.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/11-etapa-11-vista-tablet.webp', pie: 'Pruebas visuales del blog desde PC y pantallas medianas' },
        { src: 'assets/servicio-comunitario/11-etapa-11-vista-movil.webp', pie: 'Pruebas del blog desde celular y funcionamiento del menú' },
        { src: 'assets/servicio-comunitario/digitalizacion-6.webp', pie: 'Digitalización de actas en la oficina del Piso 3' }
      ]
    },
    {
      id: 'semana-6',
      titulo: 'Semana 6 · 23 de noviembre al 28 de noviembre de 2026',
      parrafos: [
        'Se realizó la aplicación de una encuesta con el fin de obtener las preguntas frecuentes que existen entre los participantes del núcleo. También se entrevistó al personal de las diferentes oficinas del núcleo para complementar la información relacionada con horarios de atención, localización, cantidad de profesores activos y respuesta a las principales dudas que tienen los estudiantes sobre la universidad y se realizó una jornada de revisión de computadoras en las oficinas de Postgrado, Acreditación, Piso 3 y oficina de Servicio Comunitario ubicada en el Piso 5 del núcleo. Se finalizó con la realización de actividades culturales y deportivas.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/encuesta-estudiante-preguntas-frecuentes.webp', pie: 'Aplicación de encuesta de preguntas frecuentes a participantes del núcleo' },
        { src: 'assets/servicio-comunitario/apoyo-oficinia-servicio-comunitaio.webp', pie: 'Encuesta estudiantil por código QR y apoyo en la oficina del Piso 5' },
        { src: 'assets/servicio-comunitario/entrevistas-personal-oficinas.webp', pie: 'Entrevistas al personal en las oficinas del núcleo' },
        { src: 'assets/servicio-comunitario/entrevistas-personal.webp', pie: 'Recorrido de entrevistas en oficinas del núcleo' },
        { src: 'assets/servicio-comunitario/entrevista-personal-respuestas.webp', pie: 'Recopilación de horarios y respuestas a dudas con el personal' },
        { src: 'assets/servicio-comunitario/realizacion-labores-mantenimiento.webp', pie: 'Jornada de revisión de computadoras en las oficinas del núcleo' }
      ]
    },
    {
      id: 'semana-7',
      titulo: 'Semana 7 · 30 de noviembre al 05 de diciembre de 2026',
      parrafos: [
        'Se introdujo la información de bienvenida en el blog y también toda la información de los espacios del núcleo, la información de las oficinas y profesores, los horarios de atención, las preguntas frecuentes y sus respuestas y se incluyeron fotos reales del núcleo. Se revisó y corrigió la ortografía del blog y se aplicaron los ajustes finales.'
      ],
      imagenes: [
        { src: 'assets/servicio-comunitario/12-etapa-12-inicio.webp', pie: 'Información de bienvenida e indicadores de profesores en el blog' },
        { src: 'assets/servicio-comunitario/12-etapa-12-espacios.webp', pie: 'Espacios del núcleo cargados con fotografías reales' },
        { src: 'assets/servicio-comunitario/12-etapa-12-oficinas.webp', pie: 'Oficinas del núcleo y horarios de atención publicados' },
        { src: 'assets/servicio-comunitario/12-etapa-12-faq.webp', pie: 'Preguntas frecuentes y respuestas revisadas en el blog' }
      ]
    },
    {
      id: 'semana-8',
      titulo: 'Semana 8 · 07 de diciembre al 11 de diciembre de 2026',
      parrafos: [
        'Entrega del blog, del informe final del proyecto, se presentó el proyecto y se realizó la cena navideña.'
      ],
      imagenes: []
    }
  ],

  certificados: [
    { nombre: 'Victor Diaz', certificado: 'Pendiente' },
    { nombre: 'Carlos Angarita', certificado: 'Pendiente' },
    { nombre: 'Clara Rodriguez', certificado: 'Pendiente' },
    { nombre: 'Angeliseth Galindez', certificado: 'Pendiente' },
    { nombre: 'Gabriela Desantiago', certificado: 'Pendiente' },
    { nombre: 'Esneyder Hernandez', certificado: 'Pendiente' },
    { nombre: 'Jose Montes', certificado: 'Pendiente' },
    { nombre: 'Charles Barrios', certificado: 'Pendiente' },
    { nombre: 'Diego Tovar', certificado: 'Pendiente' },
    { nombre: 'Olgaris Salas', certificado: 'Pendiente' },
    { nombre: 'Delis Veliz', certificado: 'Pendiente' },
    { nombre: 'Nicole Graterol', certificado: 'Pendiente' }
  ],

  cierre: 'Esta experiencia nos permitió aportar directamente al funcionamiento diario de las oficinas del Núcleo Palo Verde y dejar una plataforma sencilla, pensada para que las próximas cohortes puedan mantener al día horarios, avisos y orientaciones sin rehacer el sitio.'
};
