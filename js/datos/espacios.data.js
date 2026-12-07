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

const DESCRIPCION_SALON_COMUN = 'Aula de clases destinada a las actividades académicas del nivel.';

const DATOS_ESPACIOS = [
  {
    nivel: 'Piso 5',
    abierto: true,
    imagenes: [
      { src: 'assets/espacios/piso-5/gimnasio-tatami.webp', titulo: 'Gimnasio y área de colchonetas' },
      { src: 'assets/espacios/piso-5/terraza-entrenamiento.webp', titulo: 'Terraza deportiva del Piso 5' },
      { src: 'assets/espacios/piso-5/pasillo-cartelera.webp', titulo: 'Coordinación de Deportes y Dirección de Deportes' },
      { src: 'assets/espacios/piso-5/oficinas-piso-5.webp', titulo: 'Acceso a oficinas y dependencias' }
    ],
    grupos: [
      {
        titulo: 'Oficinas y dependencias:',
        tipo: 'oficina',
        items: [
          {
            nombre: 'Coordinación de Deportes',
            descripcion: 'Gestión y coordinación de disciplinas deportivas del núcleo.'
          },
          {
            nombre: 'Dirección de Deportes',
            descripcion: 'Dirección y atención de actividades deportivas del núcleo.'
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
      { src: 'assets/espacios/piso-4/piso4a.webp', titulo: 'Pasillo de ambientes del Piso 4' },
      { src: 'assets/espacios/piso-4/piso4b.webp', titulo: 'Salones y murales del Piso 4' }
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
      { src: 'assets/espacios/piso-3/piso3a.webp', titulo: 'Piso 3' },
      { src: 'assets/espacios/piso-3/piso3b.webp', titulo: 'Oficina de Talento Humano' },
      { src: 'assets/espacios/piso-3/piso3c.webp', titulo: 'Ambientes del Piso 3' },
      { src: 'assets/espacios/piso-3/piso3d.webp', titulo: 'Pasillo de coordinaciones y oficinas del Piso 3' }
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
      { src: 'assets/espacios/piso-2/piso2a.webp', titulo: 'Pasillo principal hacia los ambientes del Piso 2' },
      { src: 'assets/espacios/piso-2/piso2b.webp', titulo: 'Pasillo hacia el Laboratorio de Veterinaria y salones' },
      { src: 'assets/espacios/piso-2/piso2c.webp', titulo: 'Baños del Piso 2' }
    ],
    grupos: [
      {
        titulo: 'Coordinación y laboratorios:',
        tipo: 'oficina',
        items: [
          {
            nombre: 'Coordinación de Veterinaria',
            descripcion: 'Atención y coordinación académica de Medicina Veterinaria.'
          },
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
      },
      {
        titulo: 'Servicios:',
        tipo: 'servicio',
        items: [
          {
            nombre: 'Baños',
            descripcion: 'Servicios sanitarios disponibles en este nivel.'
          }
        ]
      }
    ]
  },
  {
    nivel: 'Piso 1',
    abierto: false,
    imagenes: [
      { src: 'assets/espacios/piso-1/piso1a.webp', titulo: 'Área de copiado y acceso a ambientes Piso 1' },
      { src: 'assets/espacios/piso-1/piso1b.webp', titulo: 'Acceso principal Piso 1' },
      { src: 'assets/espacios/piso-1/piso1c.webp', titulo: 'Pasillo Piso 1 y Oficina de Administración' },
      { src: 'assets/espacios/piso-1/piso1d.webp', titulo: 'Baños del Piso 1' }
    ],
    grupos: [
      {
        titulo: 'Oficinas y coordinaciones:',
        tipo: 'oficina',
        items: [
          {
            nombre: 'Coordinación de Fisioterapia',
            descripcion: 'Atención y coordinación académica del programa de Fisioterapia.'
          },
          {
            nombre: 'Oficina de Administración',
            descripcion: 'Pago y validación de aranceles, venta de formatos y trámites administrativos.'
          }
        ]
      },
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
      { src: 'assets/espacios/planta-baja/pb1.webp', titulo: 'Entrada principal del Núcleo Palo Verde' },
      { src: 'assets/espacios/planta-baja/pb2.webp', titulo: 'Centro de Copiado Copy Urbina' },
      { src: 'assets/espacios/planta-baja/pb3.webp', titulo: 'Comedor interno' },
      { src: 'assets/espacios/planta-baja/pb4.webp', titulo: 'Arepera Venezuela - Comedor externo' }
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
      { src: 'assets/espacios/zona-exterior/exta.webp', titulo: 'Áreas verdes exteriores' }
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
