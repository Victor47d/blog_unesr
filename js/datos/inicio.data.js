/**
 * ==========================================================================
 * ARCHIVO EDITABLE: SECCIÓN INICIO
 * Edita aquí los textos, cifras docentes, pestañas y bloques de identidad.
 * ==========================================================================
 */

'use strict';

const DATOS_INICIO = {
  titulo: 'Inicio',
  descripcion: 'Presentación institucional y orientación general del Núcleo Palo Verde.',

  resumen: {
    titulo: 'Núcleo Palo Verde · UNESR',
    descripcion: 'Selecciona una pestaña para conocer la universidad, nuestro núcleo o el uso de esta plataforma.'
  },

  pestanas: [
    {
      id: 'unesr',
      etiqueta: 'Conoce la UNESR',
      titulo: 'Conoce la UNESR',
      texto: 'La Universidad Nacional Experimental Simón Rodríguez (UNESR) es una institución pública venezolana de educación universitaria de carácter experimental, dedicada a la formación integral bajo principios andragógicos, participativos e innovadores inspirados en el pensamiento robinsoniano.',
      rasgos: [
        'Andragogía participativa',
        'Carácter experimental',
        'Pensamiento robinsoniano'
      ]
    },
    {
      id: 'sede',
      etiqueta: 'Núcleo Palo Verde',
      titulo: 'Conoce el Núcleo Palo Verde',
      texto: 'El Núcleo Palo Verde atiende a la comunidad estudiantil en programas de pregrado, Programas Nacionales de Formación (PNF) y postgrado a través de sus siete niveles de infraestructura (Planta Baja, Pisos 1 al 5 y Zona Exterior).',
      direccion: 'Calle 1, La Industria, Edificio Acuario, Zona Industrial de Palo Verde, Parroquia Petare, Municipio Sucre, Caracas.',
      ofertaTitulo: 'Ver oferta académica disponible en el núcleo',
      oferta: [
        { area: 'Educación', detalle: 'Docencia en Idioma Inglés, Docencia en Matemática, Educación Inicial y Educación Integral.' },
        { area: 'Administración', detalle: 'Recursos Materiales y Financieros, Informática, Mercadeo, Recursos Humanos y Organización y Sistemas.' },
        { area: 'PNF', detalle: 'Medicina Veterinaria, Fisioterapia y Agroecología.' },
        { area: 'Postgrado', detalle: 'Especializaciones y Maestrías en Educación y Ciencias Administrativas.' }
      ]
    },
    {
      id: 'plataforma',
      etiqueta: '¿Para qué sirve?',
      titulo: '¿Para qué sirve esta plataforma?',
      texto: 'Reúne la información práctica del núcleo en un solo lugar para orientar a los participantes durante su recorrido académico:',
      puntos: [
        { titulo: 'Espacios por nivel', detalle: 'Ubicación de ambientes, laboratorios, coordinaciones y servicios.' },
        { titulo: 'Oficinas y trámites', detalle: 'Horarios de atención, requisitos, aranceles y datos bancarios oficiales.' },
        { titulo: 'Dudas frecuentes y enlaces', detalle: 'Respuestas clave y acceso directo a los canales oficiales de la universidad.' }
      ]
    }
  ],

  identidad: {
    mision: 'Para nuestra institución es fundamental la búsqueda, generación, aplicación y difusión del conocimiento y el afianzamiento de los valores transcendentales del hombre y la sociedad.',
    vision: 'Hacer de la nuestra una institución global; de vocación integracionista y latinoamericana; abierta al cambio; flexible; innovadora; andragógica y de excelencia; que promueva y practique la libertad de pensamiento y acción; fomente la participación y la profundización de los valores éticos democráticos que permanezcan en la búsqueda constante del desarrollo sostenido y armonioso de la sociedad y del individuo y que esté profundamente comprometida con el desarrollo de la Comunidad.',
    valores: [
      'Cooperación.',
      'Justicia Social.',
      'Soberanía Nacional.'
    ]
  }
};
