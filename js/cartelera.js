/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Cartelera Informativa (Modelo - Vista - Controlador)
 */

'use strict';

/* ==========================================
   MODELO: Datos de avisos de cartelera
   ========================================== */
const ModeloCartelera = {
  articuloActual: null,

  articulos: [
    {
      id: 1,
      fecha: '4 de noviembre',
      titulo: 'Festival de la Voz Universitaria — Edición Capital',
      resumen: 'La UNESR te invita a disfrutar del talento musical de nuestra comunidad estudiantil con un jurado calificador de lujo e invitados especiales.',
      imagen: 'assets/competencia_voz.jpeg',
      cuerpo: `
        <p class="aviso-destacado">
          <strong>Llega el Festival de la Voz Universitaria · Edición Capital.</strong> La Universidad Nacional Experimental Simón Rodríguez te invita a disfrutar del talento, la música y la pasión de nuestra comunidad estudiantil.
        </p>
        <p>
          Un evento imperdible para celebrar la expresión artística de nuestra casa de estudios, con un panel de jurados calificados de amplia trayectoria e invitados de nivel internacional:
        </p>
        <div class="convocatoria-ficha">
          <div class="convocatoria-item">
            <span class="convocatoria-label">Fecha</span>
            <span class="convocatoria-valor">Miércoles, 11 de noviembre de 2026</span>
          </div>
          <div class="convocatoria-item">
            <span class="convocatoria-label">Hora</span>
            <span class="convocatoria-valor">11:00 a.m.</span>
          </div>
          <div class="convocatoria-item">
            <span class="convocatoria-label">Lugar</span>
            <span class="convocatoria-valor">Núcleo Palo Verde</span>
          </div>
          <div class="convocatoria-item">
            <span class="convocatoria-label">Invita</span>
            <span class="convocatoria-valor">Dirección de Vinculación y Articulación con la Comunidad UNESR / Coordinación Nacional de Cultura</span>
          </div>
        </div>
        <div class="jurado-bloque">
          <span class="jurado-titulo">Jurado calificador e invitado especial</span>
          <ul class="jurado-lista">
            <li>Daisy Gutiérrez</li>
            <li>Greys Peña</li>
            <li>Manuel Moreno</li>
            <li>Invitado especial desde Italia: <strong>Orlando Watussi</strong></li>
          </ul>
        </div>
        <p class="aviso-cierre">
          Acompáñanos a aplaudir el talento de nuestra casa de estudios. Te esperamos.
        </p>
      `
    },
    {
      id: 2,
      fecha: '25 de octubre',
      titulo: '¡Llegó el RobinsonFest 2026!',
      resumen: 'Un espacio de fiesta, talento y encuentro para demostrar que la UNESR está más viva que nunca. Canto, emprendimiento, videojuegos, freestyle, salud y clubes a partir de las 10:00 a.m.',
      imagen: 'assets/robinson_fest.webp',
      cuerpo: `
        <p class="aviso-destacado">
          <strong>¡Llegó el RobinsonFest 2026!</strong> Un espacio de fiesta y encuentro estudiantil para demostrar que la UNESR está más viva y activa que nunca.
        </p>
        <p>
          Toda la comunidad universitaria se une en una gran jornada de integración, recreación y talento robinsoniano. Ven a disfrutar y participar en las distintas actividades preparadas para ti:
        </p>
        <div class="actividades-tags">
          <span class="tag-actividad">Canto</span>
          <span class="tag-actividad">Emprendimiento</span>
          <span class="tag-actividad">Videojuegos</span>
          <span class="tag-actividad">Freestyle</span>
          <span class="tag-actividad">Salud</span>
          <span class="tag-actividad">Clubes Universitarios</span>
        </div>
        <div class="convocatoria-ficha">
          <div class="convocatoria-item">
            <span class="convocatoria-label">Horario</span>
            <span class="convocatoria-valor">A partir de las 10:00 a.m.</span>
          </div>
          <div class="convocatoria-item">
            <span class="convocatoria-label">Lugar de encuentro</span>
            <span class="convocatoria-valor">Núcleo Palo Verde</span>
          </div>
          <div class="convocatoria-item">
            <span class="convocatoria-label">Lema</span>
            <span class="convocatoria-valor">¡Aprender, Hacer y Vencer!</span>
          </div>
        </div>
        <p class="aviso-cierre">
          Participa, comparte con tus compañeros y forma parte de la jornada universitaria más esperada.
        </p>
      `
    },
    {
      id: 3,
      fecha: '22 de octubre',
      titulo: 'Audiciones de Cultura: Canto, Baile y Teatro',
      resumen: 'La Dirección de Cultura te invita a demostrar tu talento en el Auditorio Félix Adams. Conoce aquí los horarios y detalles de la jornada.',
      imagen: 'assets/audiciones.jpeg',
      cuerpo: `
        <p class="aviso-destacado">
          ¿Tienes talento para el canto, el baile o el teatro? <strong>Llegó tu momento de brillar en la UNESR.</strong>
        </p>
        <p>
          La Dirección de Cultura del Núcleo Palo Verde te invita a formar parte de esta gran experiencia artística. Un espacio diseñado para que compartas tu pasión sobre el escenario y disfrutes de una oportunidad formativa y recreativa junto a toda nuestra comunidad universitaria.
        </p>
        <div class="convocatoria-ficha">
          <div class="convocatoria-item">
            <span class="convocatoria-label">Fecha</span>
            <span class="convocatoria-valor">Martes, 27 de octubre</span>
          </div>
          <div class="convocatoria-item">
            <span class="convocatoria-label">Horario</span>
            <span class="convocatoria-valor">De 9:00 a.m. a 2:00 p.m.</span>
          </div>
          <div class="convocatoria-item">
            <span class="convocatoria-label">Lugar</span>
            <span class="convocatoria-valor">Auditorio Félix Adams</span>
          </div>
        </div>
        <p class="aviso-cierre">
          Ven y comparte con toda la comunidad en una jornada dedicada al arte, la expresión y la energía universitaria.
        </p>
      `
    }
  ],

  obtenerTodos() {
    return [...this.articulos];
  },

  obtenerPorId(id) {
    return this.articulos.find(articulo => articulo.id === id) || null;
  }
};

/* ==========================================
   VISTA: Representación visual en el DOM
   ========================================== */
const VistaCartelera = {
  elementos: {
    listaArticulos: document.getElementById('lista-articulos'),
    panelDetalle: document.getElementById('panel-detalle'),
    detalleContenido: document.getElementById('detalle-contenido'),
    modalVisor: document.getElementById('modal-visor-imagen'),
    imgAmpliada: document.getElementById('img-ampliada'),
    btnCerrarVisor: document.getElementById('btn-cerrar-visor')
  },

  mostrarLista(articulos) {
    const { listaArticulos, panelDetalle } = this.elementos;
    if (!listaArticulos || !panelDetalle) return;

    panelDetalle.classList.add('oculto');
    listaArticulos.classList.remove('oculto');

    listaArticulos.innerHTML = articulos.map(articulo => `
      <article class="articulo-card" data-id="${articulo.id}">
        <div class="articulo-card__imagen-wrap">
          <img src="${articulo.imagen}" alt="${articulo.titulo}" class="articulo-card__img" loading="lazy">
        </div>
        <div class="articulo-card__cuerpo">
          <span class="articulo-card__fecha">${articulo.fecha}</span>
          <h2>${articulo.titulo}</h2>
          <p>${articulo.resumen}</p>
          <a href="#" class="articulo-card__enlace">Leer aviso completo &rarr;</a>
        </div>
      </article>
    `).join('');
  },

  mostrarDetalle(articulo) {
    const { listaArticulos, panelDetalle, detalleContenido } = this.elementos;
    if (!listaArticulos || !panelDetalle || !detalleContenido) return;

    listaArticulos.classList.add('oculto');
    panelDetalle.classList.remove('oculto');

    detalleContenido.innerHTML = `
      <button class="btn-volver" id="btn-volver-cartelera">&larr; Volver a la cartelera</button>
      <div class="panel-detalle">
        <div class="detalle-img-contenedor" title="Clic para agrandar imagen">
          <img src="${articulo.imagen}" alt="${articulo.titulo}" class="detalle-img">
          <button class="btn-ampliar-overlay" id="btn-ver-imagen-completa" type="button" aria-label="Agrandar imagen" title="Agrandar imagen">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 3 21 3 21 9"></polyline>
              <polyline points="9 21 3 21 3 15"></polyline>
              <line x1="21" y1="3" x2="14" y2="10"></line>
              <line x1="3" y1="21" x2="10" y2="14"></line>
            </svg>
          </button>
        </div>
        <h1 class="detalle-titulo">${articulo.titulo}</h1>
        <p class="detalle-meta">${articulo.fecha} · Núcleo Palo Verde</p>
        <div class="detalle-cuerpo">${articulo.cuerpo}</div>
      </div>
    `;

    const header = document.querySelector('.header');
    const navbar = document.getElementById('top-navbar');
    const headerAltura = header ? header.offsetHeight : 60;
    const navbarAltura = (window.innerWidth > 768 && navbar) ? navbar.offsetHeight : 0;
    const posicionY = panelDetalle.getBoundingClientRect().top + window.pageYOffset - headerAltura - navbarAltura - 12;
    window.scrollTo({ top: Math.max(0, posicionY), behavior: 'smooth' });
  },

  abrirVisor(url, titulo) {
    const { modalVisor, imgAmpliada } = this.elementos;
    if (!modalVisor || !imgAmpliada) return;
    imgAmpliada.src = url;
    imgAmpliada.alt = titulo || 'Imagen ampliada';
    modalVisor.classList.remove('oculto');
    document.body.style.overflow = 'hidden';
  },

  cerrarVisor() {
    const { modalVisor } = this.elementos;
    if (!modalVisor) return;
    modalVisor.classList.add('oculto');
    document.body.style.overflow = '';
  }
};

/* ==========================================
   CONTROLADOR: Gestión de flujo y eventos
   ========================================== */
const ControladorCartelera = {
  iniciar() {
    VistaCartelera.mostrarLista(ModeloCartelera.obtenerTodos());
    this.registrarEventos();
  },

  registrarEventos() {
    const { listaArticulos, panelDetalle, modalVisor, btnCerrarVisor } = VistaCartelera.elementos;

    if (listaArticulos) {
      listaArticulos.addEventListener('click', (evento) => {
        const tarjeta = evento.target.closest('.articulo-card');
        if (!tarjeta) return;
        evento.preventDefault();
        const idArticulo = Number(tarjeta.dataset.id);
        this.verDetalle(idArticulo);
      });
    }

    if (panelDetalle) {
      panelDetalle.addEventListener('click', (evento) => {
        const botonVolver = evento.target.closest('#btn-volver-cartelera');
        if (botonVolver) {
          this.verLista();
          return;
        }

        const triggerVisor = evento.target.closest('#btn-ver-imagen-completa') || evento.target.closest('.detalle-img-contenedor');
        if (triggerVisor && ModeloCartelera.articuloActual) {
          VistaCartelera.abrirVisor(
            ModeloCartelera.articuloActual.imagen,
            ModeloCartelera.articuloActual.titulo
          );
        }
      });
    }

    if (btnCerrarVisor) {
      btnCerrarVisor.addEventListener('click', () => VistaCartelera.cerrarVisor());
    }

    if (modalVisor) {
      modalVisor.addEventListener('click', (e) => {
        if (e.target === modalVisor) VistaCartelera.cerrarVisor();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalVisor && !modalVisor.classList.contains('oculto')) {
        VistaCartelera.cerrarVisor();
      }
    });
  },

  verDetalle(id) {
    const articulo = ModeloCartelera.obtenerPorId(id);
    if (articulo) {
      ModeloCartelera.articuloActual = articulo;
      VistaCartelera.mostrarDetalle(articulo);
    }
  },

  verLista() {
    ModeloCartelera.articuloActual = null;
    VistaCartelera.mostrarLista(ModeloCartelera.obtenerTodos());
  }
};

document.addEventListener('DOMContentLoaded', () => ControladorCartelera.iniciar());

