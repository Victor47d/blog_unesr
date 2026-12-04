/**
 * ==========================================================================
 * ARCHIVO EDITABLE: ESPACIOS DEL NÚCLEO POR NIVEL
 * Edita aquí los pisos, oficinas, ambientes, descripciones breves e imágenes.
 *
 * - Tipos admitidos por grupo: 'normal' | 'oficina' | 'servicio'
 * - descripcionComun: texto breve compartido para todos los salones del grupo.
 * - items: pueden ser texto simple ('Ambiente P4 28') o { nombre, descripcion }.
 * - imagenes: fotos por piso ({ src, titulo }).
 *   Cada nivel tiene su carpeta en `assets/espacios/`:
 *     assets/espacios/piso-5/
 *     assets/espacios/piso-4/
 *     assets/espacios/piso-3/
 *     assets/espacios/piso-2/
 *     assets/espacios/piso-1/
 *     assets/espacios/planta-baja/
 *     assets/espacios/zona-exterior/
 *   Si optimizas o conviertes una foto (por ejemplo a .webp), actualiza aquí su ruta.
 * ==========================================================================
 */

'use strict';

function crearVistaPendiente(nivel, numeroVista) {
  const texto = encodeURIComponent(`${nivel} · Foto ${numeroVista} (por cargar)`);
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="%23eef4fb"/><rect x="20" y="20" width="600" height="360" rx="10" fill="none" stroke="%23bad2eb" stroke-width="4" stroke-dasharray="12 8"/><circle cx="320" cy="168" r="34" fill="%23d5e5f7"/><path d="M298 180l16-18 12 13 18-22 22 27z" fill="%23123b70"/><text x="320" y="248" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="%23123b70">${texto}</text></svg>`;
}

const DESCRIPCION_SALON_COMUN = 'Aula de clases destinada a las actividades académicas del nivel.';

const DATOS_ESPACIOS = [
  {
    nivel: 'Piso 5',
    abierto: true,
    imagenes: [
      { src: 'assets/espacios/piso-5/gimnasio-tatami.jpg', titulo: 'Gimnasio y área de colchonetas' },
      { src: 'assets/espacios/piso-5/terraza-entrenamiento.jpg', titulo: 'Terraza deportiva del Piso 5' },
      { src: 'assets/espacios/piso-5/pasillo-cartelera.jpg', titulo: 'Pasillo y cartelera informativa' },
      { src: 'assets/espacios/piso-5/oficinas-piso-5.jpg', titulo: 'Acceso a oficinas y dependencias' }
    ],
    grupos: [
      {
        titulo: 'Oficinas y dependencias:',
        tipo: 'oficina',
        items: [
          {
            nombre: 'Dirección de Deportes',
            descripcion: 'Coordinación y atención de actividades deportivas del núcleo.'
          },
          {
            nombre: 'Oficina de Servicio Comunitario',
            descripcion: 'Trámites, talleres e inscripción de servicio comunitario.'
          }
        ]
      },
      {
        titulo: 'Instalaciones deportivas:',
        tipo: 'servicio',
        items: [
          {
            nombre: 'Gimnasio',
            descripcion: 'Área destinada a actividades físicas y entrenamiento.'
          }
        ]
      }
    ]
  },
  {
    nivel: 'Piso 4',
    abierto: false,
    imagenes: [
      { src: crearVistaPendiente('Piso 4', 1), titulo: 'Pasillo de ambientes Piso 4' },
      { src: crearVistaPendiente('Piso 4', 2), titulo: 'Salones del Piso 4' }
    ],
    grupos: [
      {
        titulo: 'Ambientes:',
        tipo: 'normal',
        descripcionComun: DESCRIPCION_SALON_COMUN,
        items: [
          'Ambiente P4 28', 'Ambiente P4 29', 'Ambiente P4 30', 'Ambiente P4 31',
          'Ambiente P4 32', 'Ambiente P4 33', 'Ambiente P4 34', 'Ambiente P4 35',
          'Ambiente P4 36', 'Ambiente P4 37'
        ]
      }
    ]
  },
  {
    nivel: 'Piso 3',
    abierto: false,
    imagenes: [
      { src: crearVistaPendiente('Piso 3', 1), titulo: 'Área de coordinaciones Piso 3' },
      { src: crearVistaPendiente('Piso 3', 2), titulo: 'Pasillo de ambientes Piso 3' },
      { src: crearVistaPendiente('Piso 3', 3), titulo: 'Servicios y atención estudiantil' }
    ],
    grupos: [
      {
        titulo: 'Oficinas y coordinaciones:',
        tipo: 'oficina',
        items: [
          {
            nombre: 'Coordinación de Acreditación',
            descripcion: 'Gestión de estudios y experiencias acreditables.'
          },
          {
            nombre: 'Coordinación de Investigación',
            descripcion: 'Atención vinculada a proyectos y Trabajos Especiales de Grado.'
          },
          {
            nombre: 'Cubículo de Profesores',
            descripcion: 'Espacio de encuentro y permanencia de los facilitadores.'
          },
          {
            nombre: 'Oficina de Control de Estudios',
            descripcion: 'Constancias, certificaciones, traslados, reingresos y soporte SGA.'
          },
          {
            nombre: 'Oficina de Postgrados',
            descripcion: 'Atención e información de especializaciones y maestrías.'
          },
          {
            nombre: 'Oficina de Talento Humano',
            descripcion: 'Gestión administrativa del personal del núcleo.'
          }
        ]
      },
      {
        titulo: 'Ambientes:',
        tipo: 'normal',
        descripcionComun: DESCRIPCION_SALON_COMUN,
        items: [
          'Ambiente P3 23', 'Ambiente P3 24', 'Ambiente P3 25',
          'Ambiente P3 26', 'Ambiente P3 27'
        ]
      },
      {
        titulo: 'Servicios:',
        tipo: 'servicio',
        items: [
          {
            nombre: 'Centro de Copiado Luz',
            descripcion: 'Servicio de impresión, fotocopiado y papelería.'
          }
        ]
      }
    ]
  },
  {
    nivel: 'Piso 2',
    abierto: false,
    imagenes: [
      { src: crearVistaPendiente('Piso 2', 1), titulo: 'Pasillo de ambientes Piso 2' },
      { src: crearVistaPendiente('Piso 2', 2), titulo: 'Área de laboratorio y salones' }
    ],
    grupos: [
      {
        titulo: 'Laboratorios:',
        tipo: 'oficina',
        items: [
          {
            nombre: 'Laboratorio de Veterinaria',
            descripcion: 'Espacio práctico para actividades de Medicina Veterinaria.'
          }
        ]
      },
      {
        titulo: 'Ambientes:',
        tipo: 'normal',
        descripcionComun: DESCRIPCION_SALON_COMUN,
        items: [
          'Ambiente P2 01', 'Ambiente P2 02', 'Ambiente P2 03', 'Ambiente P2 04',
          'Ambiente P2 05', 'Ambiente P2 06', 'Ambiente P2 07', 'Ambiente P2 08',
          'Ambiente P2 10', 'Ambiente P2 11', 'Ambiente P2 12', 'Ambiente P2 13',
          'Ambiente P2 14', 'Ambiente P2 15'
        ]
      }
    ]
  },
  {
    nivel: 'Piso 1',
    abierto: false,
    imagenes: [
      { src: crearVistaPendiente('Piso 1', 1), titulo: 'Pasillo principal Piso 1' },
      { src: crearVistaPendiente('Piso 1', 2), titulo: 'Área de ambientes satelitales' }
    ],
    grupos: [
      {
        titulo: 'Ambientes:',
        tipo: 'normal',
        descripcionComun: DESCRIPCION_SALON_COMUN,
        items: [
          'Ambiente Satelital 1', 'Ambiente Satelital 2',
          'Ambiente P1 01', 'Ambiente P1 02', 'Ambiente P1 03', 'Ambiente P1 04',
          'Ambiente P1 05', 'Ambiente P1 06', 'Ambiente P1 07', 'Ambiente P1 08',
          'Ambiente P1 11'
        ]
      },
      {
        titulo: 'Servicios y áreas comunes:',
        tipo: 'servicio',
        items: [
          {
            nombre: 'Centro de Copiado Trilogía Venezuela',
            descripcion: 'Servicio de impresión, fotocopiado y papelería.'
          },
          {
            nombre: 'Baños',
            descripcion: 'Servicios sanitarios disponibles en este nivel.'
          }
        ]
      }
    ]
  },
  {
    nivel: 'Planta Baja',
    abierto: false,
    imagenes: [
      { src: crearVistaPendiente('Planta Baja', 1), titulo: 'Acceso y área de comedores' },
      { src: crearVistaPendiente('Planta Baja', 2), titulo: 'Zona de servicios estudiantiles' }
    ],
    grupos: [
      {
        titulo: 'Comedores y servicios:',
        tipo: 'servicio',
        items: [
          {
            nombre: 'Comedor interno',
            descripcion: 'Área de comedor ubicada en el interior de la planta baja.'
          },
          {
            nombre: 'Comedor externo',
            descripcion: 'Área de comedor ubicada en la zona exterior de la planta baja.'
          },
          {
            nombre: 'Centro de Copiado Copy Urbina',
            descripcion: 'Servicio de impresión, fotocopiado y papelería.'
          }
        ]
      }
    ]
  },
  {
    nivel: 'Zona Exterior',
    abierto: false,
    imagenes: [
      { src: crearVistaPendiente('Zona Exterior', 1), titulo: 'Cancha deportiva del núcleo' },
      { src: crearVistaPendiente('Zona Exterior', 2), titulo: 'Áreas verdes exteriores' }
    ],
    grupos: [
      {
        titulo: 'Espacios abiertos:',
        tipo: 'servicio',
        items: [
          {
            nombre: 'Cancha',
            descripcion: 'Espacio deportivo al aire libre del núcleo.'
          },
          {
            nombre: 'Áreas verdes',
            descripcion: 'Zonas abiertas y jardines exteriores del núcleo.'
          }
        ]
      }
    ]
  }
];
