/**
 * ==========================================================================
 * ARCHIVO EDITABLE: BARRA LATERAL (SOBRE EL BLOG, REDES Y ENLACES)
 * Edita aquí la información descriptiva del blog y sus enlaces externos.
 * ==========================================================================
 */

'use strict';

const DATOS_LATERAL = {
  sobreBlog: {
    titulo: 'Sobre este blog',
    texto: 'Portal informativo de orientación estudiantil de la <strong>UNESR · Núcleo Palo Verde</strong>. Reúne la ubicación de espacios por nivel, horarios y trámites de oficinas, preguntas frecuentes y accesos a los canales oficiales de la universidad.',
    enlaceProyecto: {
      texto: 'Servicio Comunitario 2026-2 y proceso del blog',
      url: '#sec-servicio'
    }
  },

  plantillaDocente: {
    titulo: 'Profesores del Núcleo',
    activos: 109,
    inactivos: 29
  },

  redesOficiales: [
    {
      etiqueta: 'Instagram:',
      texto: 'https://www.instagram.com/unesr_ve/',
      url: 'https://www.instagram.com/unesr_ve/',
      icono: 'instagram',
      externo: true
    },
    {
      etiqueta: 'Telegram:',
      texto: 'https://t.me/Unesr_ve',
      url: 'https://t.me/Unesr_ve',
      icono: 'telegram',
      externo: true
    },
    {
      etiqueta: 'Correo:',
      texto: 'paloverdeoficialunesr@gmail.com',
      url: 'mailto:paloverdeoficialunesr@gmail.com',
      icono: 'correo',
      externo: false
    }
  ],

  enlacesInteres: [
    {
      etiqueta: 'SGA (Sistema de Gestión Académica):',
      texto: 'https://sga.unesr.edu.ve/#/',
      url: 'https://sga.unesr.edu.ve/#/',
      icono: 'sga',
      externo: true
    },
    {
      etiqueta: 'Sitio web:',
      texto: 'https://unesr.edu.ve',
      url: 'https://unesr.edu.ve',
      icono: 'web',
      externo: true
    },
    {
      etiqueta: 'Oferta académica:',
      texto: 'https://subdireccionacademicaofertas.blogspot.com',
      url: 'https://subdireccionacademicaofertas.blogspot.com',
      icono: 'oferta',
      externo: true
    },
    {
      etiqueta: 'Información de grado:',
      texto: 'http://graduandospv.blogspot.com/',
      url: 'http://graduandospv.blogspot.com/',
      icono: 'grado',
      externo: true
    }
  ]
};
