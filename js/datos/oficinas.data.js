/**
 * ==========================================================================
 * ARCHIVO EDITABLE: OFICINAS Y HORARIOS DE ATENCIÓN
 * Edita aquí los horarios, pisos, trámites, requisitos, aranceles y correos
 * de cada oficina del Núcleo Palo Verde.
 * ==========================================================================
 */

'use strict';

const DATOS_OFICINAS = [
  {
    id: 1,
    nombre: 'Control de Estudio',
    piso: 'Piso 3',
    horario: 'Lunes a Jueves · 9:00 am a 12:30 pm / 1:30 pm a 4:00 pm',
    cronogramaDias: [
      { dia: 'Lunes', detalle: 'Solicitud de certificaciones y constancias de estudios.' },
      { dia: 'Martes', detalle: 'Solicitud de cambio de carrera, traslados y reingresos.' },
      { dia: 'Miércoles', detalle: 'Todo lo referente al sistema S.G.A. (validación de notas y usuarios).' },
      { dia: 'Jueves', detalle: 'Solicitud de autorizaciones para defensa y retiro de la misma.' }
    ],
    seccionesLista: [
      {
        titulo: 'Requisitos para todas las solicitudes de certificaciones',
        items: [
          'Copia de la cédula de identidad ampliada.',
          'Original y copia de depósito bancario o transferencia bancaria.',
          'Copia simple del título (registrado).',
          'Planillas de solicitud.',
          'Planillas de arancel.',
          'Traer copia de cualquier documento que tengas disponible como soporte de tus calificaciones (por ejemplo, expediente académico, constancias de notas de períodos anteriores o cualquier otro documento que permita verificar tu historial académico).'
        ]
      },
      {
        titulo: 'Requisitos para la certificación de equivalencia y acreditación',
        items: [
          'Copia de la cédula de identidad ampliada.',
          'Original y copia de depósito bancario o transferencia bancaria.',
          'Copia simple del título (registrado).',
          'Planilla de solicitud.',
          'Planilla de arancel.',
          'Copia del dictamen de equivalencia o acreditación.'
        ]
      }
    ],
    datosBancarios: 'Depósito o transferencia a nombre de Ingresos Propios UNESR (RIF: G-20000064-3) · Banco Digital de los Trabajadores (BDT) · Cuenta Corriente N° 0175-0473-81-0080026922.',
    enlaceSistema: {
      texto: 'Ingresar al SGA',
      url: 'https://sga.unesr.edu.ve/#/'
    }
  },
  {
    id: 2,
    nombre: 'Oficina de Servicio Comunitario',
    piso: 'Piso 5',
    horario: 'Lunes a Sábado · 9:00 am a 4:00 pm',
    ubicacionDetalle: 'Dpto. de Interacción Comunitaria · Núcleo Palo Verde (Piso 5)',
    pasosInscripcion: [
      {
        paso: 'Inscribir en el sistema (Siace-SGA) el curso de Servicio Comunitario <strong>(ES OBLIGATORIO)</strong>.'
      },
      {
        paso: 'Deben tener aprobado el 75 % de las U/C, incluyendo Proyecto I:',
        subitems: [
          '120 U/C para Educación Inicial, Integral, Matemática e Inglés.',
          '130 U/C para Administración en Mercadeo, Informática, Recursos Humanos, Organización y Sistemas, y Recursos Materiales y Financieros.'
        ]
      },
      {
        paso: 'Consignar los requisitos en el Dpto. de Interacción Comunitaria y formalizar la inscripción.'
      },
      {
        paso: 'Asistir a los talleres y reuniones pautadas por la Subdirección de Interacción Comunitaria <strong>(OBLIGATORIO)</strong>.'
      },
      {
        paso: 'Presentación del proyecto en la fecha correspondiente. <strong>SIN PRÓRROGA</strong>.'
      },
      {
        paso: 'Se le informará la fecha de entrega del proyecto e informe final.'
      },
      {
        paso: 'Cumplir con las 8 horas semanales en desarrollo y servicio comunitario.'
      }
    ],
    requisitos: [
      'Consignar la ficha de registro en la oficina de servicio comunitario en el piso 5.',
      'Planilla de inscripción arrojada del sistema (Siace/SGA).',
      'Fotocopia de la cédula de identidad.',
      'Seguimiento académico.',
      'Asistir obligatoriamente al taller de introducción al servicio comunitario.'
    ],
    casosEspeciales: [
      {
        titulo: 'Por reconocimiento',
        norma: 'Según lo estipulado en el art. 10 de las normas para la organización, planificación y dirección del servicio comunitario de la UNESR:',
        requisitos: [
          'Consignar todos los requisitos, más:',
          'Una constancia original firmada y sellada por el consejo comunal o ente público o privado donde realizó las actividades que avalen el servicio comunitario.'
        ]
      },
      {
        titulo: 'Si eres TSU',
        norma: 'Según lo estipulado en el art. 10 de las normas para la organización, planificación y dirección del servicio comunitario de la UNESR:',
        requisitos: [
          'Consignar los requisitos, más:',
          'Fotocopia del título de TSU y notas certificadas.',
          'Fotocopias del dictamen por acreditación o equivalencias.'
        ]
      }
    ]
  },
  {
    id: 3,
    nombre: 'Oficina de Pasantía',
    piso: 'Piso 3',
    horario: 'Lunes a Viernes · 9:00 am a 3:30 pm',
    correo: 'coordinacionpasantiapaloverdeu@gmail.com',
    cronogramaDias: [
      { dia: 'Lunes a Miércoles', detalle: 'Atención general, asesorías y recepción de expedientes (9:00 am - 12:00 pm y 1:00 pm - 3:30 pm).' },
      { dia: 'Jueves', detalle: 'Consignación exclusiva de recaudos y planillas (9:00 am - 12:00 pm).' },
      { dia: 'Viernes', detalle: 'Jornada interna de trabajo administrativo (sin atención al público).' }
    ],
    requisitosExpediente: [
      '2 fotos recientes tamaño carnet.',
      '2 planillas de inscripción de pasantías.',
      '2 constancias simples de notas.',
      '2 carpetas marrones tamaño oficio con ganchos.',
      '2 fotocopias legibles de la Cédula de Identidad.',
      'Adquirir previamente los formatos oficiales en Administración (Piso 1).'
    ],
    formalizacion: [
      '2 fotocopias de la planilla formalmente sellada por Control de Estudios.',
      '1 fotocopia de la Cédula de Identidad.'
    ]
  },
  {
    id: 4,
    nombre: 'Oficina de Administración',
    piso: 'Piso 1',
    horario: 'Lunes a Viernes · 8:30 am a 3:00 pm',
    ubicacionDetalle: 'Departamento de Administración · Núcleo Palo Verde (Piso 1)',
    serviciosAtencion: [
      'Pago de aranceles.',
      'Pago de concesionario.',
      'Temas administrativos y resguardo de llaves de los salones.'
    ],
    arancelesPregrado: [
      {
        categoria: 'Ingresos',
        conceptos: [
          'Nuevo ingreso bachiller (SNI, méritos deportivos y culturales, convenios gremiales, personas con condición especial, promotor comunitario)',
          'Ingreso por equivalencias',
          'Ingreso por acreditación',
          'Ingreso maestros en servicio',
          'Ingreso trabajador en ejercicio',
          'Ingreso al Sistema de Estudios y Experiencias Acreditables (SEEA)'
        ]
      },
      {
        categoria: 'Reingresos',
        conceptos: [
          'Reincorporaciones (Pregrado)'
        ]
      },
      {
        categoria: 'Inscripción y Equivalencias',
        conceptos: [
          'Renovación de inscripción (Regulares) Pregrado',
          'Acreditación: evaluación de expediente, constancia, reporte y dictamen (Pregrado)',
          'Reconsideración de decisión de cursos no acreditados Pregrado (cada curso)',
          'Solicitud de equivalencias',
          'Reconsideración de equivalencias',
          'Equivalencias especiales (otras universidades)'
        ]
      },
      {
        categoria: 'Reválidas - Pregrado',
        conceptos: [
          'Reválidas',
          'Reconsideración de reválidas',
          'Evaluación de contenidos en dictamen de reválida (cada curso)'
        ]
      },
      {
        categoria: 'Cambios y Traslados',
        conceptos: [
          'Traslado a núcleo o extensión',
          'Cambio de carrera o mención'
        ]
      },
      {
        categoria: 'Trabajo Especial de Grado',
        conceptos: [
          'Defensa de Trabajo Especial de Grado - Sistema de Estudios y Experiencias Acreditables (SEEA)'
        ]
      },
      {
        categoria: 'Certificaciones y Constancias (Pregrado)',
        conceptos: [
          'Constancia de notas certificadas (Nacional / Internacional)',
          'Certificación de notas certificadas (Nacional / Internacional)',
          'Certificación de título (Nacional / Internacional)',
          'Certificación de promoción y rango (Nacional / Internacional)',
          'Certificación de informe de acreditación (Nacional / Internacional)',
          'Certificación de equivalencia (Nacional / Internacional)',
          'Certificación de programas y pensum (Nacional / Internacional)',
          'Certificación de carrera',
          'Certificación de fases y pasantías (Nacional / Internacional)',
          'Certificación académica (Nacional / Internacional)',
          'Certificación campo de conocimiento (Internacional)',
          'Certificación académica solo personal UNESR (Nacional / Internacional)',
          'Certificación de documentos solo personal UNESR (Nacional / Internacional)',
          'Certificación de modalidad de estudios',
          'Certificación de estudios / reválida de títulos'
        ]
      },
      {
        categoria: 'Otros Documentos',
        conceptos: [
          'Acta de grado (Nacional / Internacional)',
          'Modalidad de estudios (Nacional / Internacional)',
          'Carga horaria (Nacional / Internacional)',
          'Solvencia administrativa',
          'Solvencia biblioteca'
        ]
      },
      {
        categoria: 'Derecho a Grado',
        conceptos: [
          'Derecho a grado'
        ]
      }
    ],
    datosBancarios: 'Depósitos o transferencias a nombre de Ingresos Propios UNESR (RIF N° G-20000064-3) · Banco Digital de los Trabajadores (BDT) · Cuenta Corriente N° 0175-0473-81-0080026922 (Los montos vigentes deben consultarse directamente en Administración, Piso 1).',
    proceso: {
      etiqueta: 'Aviso Importante',
      titulo: 'Proceso de Adquisición de Uniformes Universitarios',
      comunicado: 'Se informa a la comunidad estudiantil que ya se encuentra abierto el proceso para la solicitud y compra de los uniformes oficiales de la institución correspondientes al presente período académico.',
      subtituloPasos: 'Pasos obligatorios para la compra',
      pasos: [
        {
          titulo: 'Selección y Registro',
          detalle: 'Ingresa a la Plataforma de Registro de Uniformes para elegir tus piezas, seleccionar tus tallas y generar tu orden de compra.'
        },
        {
          titulo: 'Validación en Administración',
          detalle: 'Una vez completado el registro en línea, deberás presentarte en el Departamento de Administración (Piso 1), para efectuar o validar tu pago y sellar tu comprobante.'
        }
      ],
      nota: 'Después de su solicitud, el lapso de entrega es de 10 días hábiles.'
    },
    enlaceSistema: {
      texto: 'Ingresar a Proveeduría',
      url: 'https://proveeduria.unesr.edu.ve'
    }
  },
  {
    id: 5,
    nombre: 'Dirección de Postgrado',
    piso: 'Piso 3',
    horario: 'Lunes a Viernes · 9:00 am a 4:00 pm',
    responsables: 'Director: Dr. Jesús Pérez Talavera · Contacto administrativo: Lic. Wendy González (0414-2663000)',
    correo: 'sdpostgradopaloverde@gmail.com',
    ofertaAcademica: [
      'Maestría en Ciencias de la Educación',
      'Maestría en Ciencias Administrativas (Mención Gerencia Estratégica)',
      'Maestría en Ciencias Administrativas (Mención Gerencia de Talento Humano)',
      'Especialización en Finanzas',
      'Especialización en Didáctica de las Matemáticas'
    ],
    requisitos: [
      'Planilla oficial de registro debidamente llenada.',
      'Partida o Acta de Nacimiento en copia legible.',
      'Fotocopia ampliada de la Cédula de Identidad.',
      'Fondo negro y copia del Título de Pregrado debidamente autenticado.',
      'Notas Certificadas de Pregrado.',
      'Autobiografía descriptiva del participante.',
      'Arancel de pago y comprobante de inscripción correspondiente.',
      'Registro formal de cursos académicos.',
      'Constancia firmada de compromisos institucionales.'
    ],
    arancelesConceptos: [
      {
        concepto: 'Unidad de crédito',
        monto: '15 $ c/u',
        aplicacion: 'Se multiplica por el número de unidades de crédito del período'
      },
      {
        concepto: 'Renovación de inscripción',
        monto: '5 $',
        aplicacion: 'Cohortes regulares (todas)'
      },
      {
        concepto: 'Inscripción de nuevo ingreso',
        monto: '110 $',
        aplicacion: 'Nueva cohorte 2026-2 (Gerencia Estratégica)'
      },
      {
        concepto: 'Inscripción TEG',
        monto: '30 $',
        aplicacion: 'Especializaciones (TEG)'
      },
      {
        concepto: 'Inscripción TG',
        monto: '50 $',
        aplicacion: 'Cohorte 2024-1 de maestrías (TG)'
      },
      {
        concepto: 'Asesoría (I, II o III)',
        monto: '60 $',
        aplicacion: 'Se suma al total del período cuando corresponde'
      },
      {
        concepto: 'Prueba de suficiencia',
        monto: '50 $',
        aplicacion: 'Se paga aparte; no se suma al «Total General»'
      },
      {
        concepto: 'Pago fraccionado',
        monto: '3 cuotas',
        aplicacion: '(Unidades de crédito + inscripción) ÷ 3'
      }
    ],
    totalesCohorte: {
      columnas: ['2024-1', '2025-1', '2026-1', '2026-2'],
      filas: [
        {
          programa: 'Especialización en Didáctica de las Matemáticas',
          montos: ['—', '55 $', '—', '—']
        },
        {
          programa: 'Especialización en Finanzas',
          montos: ['55 $', '—', '—', '—']
        },
        {
          programa: 'Maestría en Cs. Administrativas – Gerencia de Talento Humano',
          montos: ['—', '110 $', '185 $', '—']
        },
        {
          programa: 'Maestría en Cs. Administrativas – Gerencia Estratégica',
          montos: ['55 $', '110 $', '185 $', '230 $']
        },
        {
          programa: 'Maestría en Ciencias de la Educación',
          montos: ['55 $', '140 $', '185 $', '—']
        }
      ]
    },
    notasAranceles: [
      'Las Asesorías I, II y III y el Inglés Instrumental se cancelan en la misma cuenta, pero cada uno en pagos separados de la inscripción por período.',
      'La prueba de suficiencia de Inglés Instrumental se podrá realizar en cualquier período antes de la culminación del programa de postgrado.'
    ],
    datosBancarios: 'Banco BDT · Cuenta Corriente N° 0175-0473-81-0070690017'
  },
  {
    id: 6,
    nombre: 'Oficina de Talento Humano',
    piso: 'Piso 3',
    horario: 'Lunes a Viernes · 8:30 am a 4:00 pm',
    serviciosAtencion: [
      'Gestión del personal administrativo, docentes y obreros.',
      'Elaboración y análisis de datos del personal.',
      'Registro y control de asistencias.'
    ]
  },
  {
    id: 7,
    nombre: 'Coordinación de Fisioterapia',
    piso: 'Piso 1',
    horario: 'Lunes a Viernes · 8:30 am a 3:00 pm',
    serviciosAtencion: [
      'Elaboración de la oferta académica de cada trayecto.',
      'Organización del Programa de Iniciación Universitaria (PIU).',
      'Contratación de facilitadores.',
      'Coordinación de los programas y horarios de los facilitadores.'
    ]
  },
  {
    id: 8,
    nombre: 'Coordinación de Veterinaria',
    piso: 'Piso 2',
    horario: 'Lunes a Viernes · 9:00 am a 3:00 pm',
    serviciosAtencion: [
      'Elaboración de la oferta académica de cada trayecto.',
      'Organización del Programa de Iniciación Universitaria (PIU).',
      'Contratación de facilitadores.',
      'Coordinación de los programas y horarios de los facilitadores.'
    ]
  },
  {
    id: 9,
    nombre: 'Coordinación de Acreditación',
    piso: 'Piso 3',
    horario: 'Lunes a Viernes · 9:00 am a 3:00 pm',
    ubicacionDetalle: 'Coordinación de Estudios y Experiencias Acreditables · Núcleo Palo Verde (Piso 3)',
    organizacionExpediente: 'En una carpeta marrón, colocar etiqueta que indique: Nombres y Apellidos, Cédula de Identidad, Licenciatura: Carrera y Mención, Período Académico de la solicitud.',
    seccionesLista: [
      {
        titulo: 'Requisitos aspirantes a ingreso',
        items: [
          'Planilla de Recepción de Documentos.',
          'Solicitud(es) de Acreditación.',
          'Constancia Original de Asistencia al Taller.',
          'Planilla de Inscripción por Acreditación.',
          'Copia de la Cédula de Identidad.',
          'Una Foto tipo Carnet.',
          'Una copia de las notas certificadas de TSU con sus timbres fiscales (si es el caso).',
          'Constancia(s) de Trabajo que cubra(n) como mínimo cinco años de experiencia laboral (Original y Actual).',
          'Autobiografía.',
          'Síntesis Curricular.'
        ]
      },
      {
        titulo: 'Participantes regulares',
        items: [
          'Planilla de Inscripción.',
          'Constancia Original de Asistencia al Taller.',
          'Una Fotocopia ampliada de la cédula de identidad.',
          'Constancia de Control de Estudios de no haber inscrito ni cursado los cursos por Acreditación.'
        ]
      },
      {
        titulo: 'Cuando proceda de una institución extranjera',
        items: [
          'Copia del Dictamen de Equivalencia.',
          'Copia del Dictamen de Articulación (Convenio).',
          'Las personas provenientes de Instituciones Extranjeras deben legalizar los documentos a través de la Embajada correspondiente.',
          'Todo documento en Idioma Extranjero debe ser traducido al español.'
        ]
      }
    ],
    pagoMovilInfo: {
      titulo: 'Pago de aranceles',
      cuenta: 'Banco Digital de los Trabajadores (BDT) · Código bancario: 0175 · C.I.: V-17.492.491 · Teléfono: 0424-7368277',
      nota: 'Los pagos correspondientes a los procedimientos de acreditación y la adquisición de las planillas deberán realizarse mediante pago móvil. Una vez efectuado el pago, se deberá imprimir el comprobante de la transacción y consignarlo en la oficina de Administración, ubicada en el piso 1 del Núcleo Palo Verde.'
    }
  },
  {
    id: 10,
    nombre: 'Dirección de Deportes',
    piso: 'Piso 5',
    horario: 'Lunes a Viernes · 9:00 am a 3:00 pm',
    ubicacionDetalle: 'Dirección Nacional de Deportes · UNESR (Piso 5, Núcleo Palo Verde)',
    serviciosAtencion: [
      'Coordinar las actividades, políticas y programas deportivos en todos los núcleos de la UNESR a nivel nacional.',
      'Articular la participación de las selecciones universitarias en competencias regionales, nacionales e interinstitucionales.',
      'Promover el deporte formativo, recreativo y de alto rendimiento, así como el vínculo con entes deportivos.'
    ]
  },
  {
    id: 11,
    nombre: 'Coordinación de Deportes',
    piso: 'Piso 5',
    horario: 'Lunes a Viernes · 9:00 am a 3:00 pm',
    ubicacionDetalle: 'Coordinación de Deportes · Núcleo Palo Verde (Piso 5)',
    serviciosAtencion: [
      'Planificar y programar las actividades deportivas, recreativas y torneos internos dentro del núcleo.',
      'Gestionar las inscripciones de participantes en las disciplinas y actividades deportivas del núcleo.',
      'Captar e incorporar a participantes con habilidades deportivas en las selecciones representativas del núcleo.',
      'Velar por el resguardo, uso adecuado y control de los implementos y espacios deportivos del núcleo.'
    ]
  }
];
