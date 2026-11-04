/**
 * Blog UNESR - Núcleo Palo Verde
 * Prototipo navegable: Demostración de arquitectura y diseño (Semana 2)
 */

'use strict';

/* ==========================================
   MODELO: Datos y variables del prototipo
   ========================================== */
const Modelo = {

  // Avisos de cartelera con imagen y texto de muestra (Lorem Ipsum)
  articulos: [
    {
      id: 1,
      fecha: 'Semana en curso',
      titulo: 'Aviso Informativo 1 — Control de Estudio',
      resumen: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      imagen: 'https://picsum.photos/seed/unesrav1/600/220',
      cuerpo: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        <p>Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.</p>
      `
    },
    {
      id: 2,
      fecha: 'Semana en curso',
      titulo: 'Aviso Informativo 2 — Servicio Comunitario',
      resumen: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      imagen: 'https://picsum.photos/seed/unesrav2/600/220',
      cuerpo: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.</p>
        <p>Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.</p>
        <p>Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor.</p>
      `
    }
  ],

  // 4 Preguntas Frecuentes reales del PDF con respuestas en Lorem Ipsum
  faqs: [
    {
      id: 1,
      pregunta: '¿Cómo funciona la carga de notas en el sistema S.G.A.?',
      respuesta: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.'
    },
    {
      id: 2,
      pregunta: '¿Cuáles son los requisitos para inscribir servicio comunitario?',
      respuesta: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta.'
    },
    {
      id: 3,
      pregunta: '¿Cómo y cuándo conseguir la constancia de estudio y certificaciones?',
      respuesta: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero.'
    },
    {
      id: 4,
      pregunta: '¿Dónde conseguir información sobre los horarios y facilitadores activos?',
      respuesta: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor.'
    }
  ],

  // Carreras y Profesores activos (3 profesores por carrera, cursos 1, 2, 3)
  carreras: [
    {
      id: 'administracion',
      nombre: 'Licenciatura en Administración',
      menciones: 'Diferentes menciones (Recursos Humanos, Mercadeo, Informática)',
      profesores: [
        {
          id: 'adm-1',
          nombre: 'Carlos Mendoza',
          dias: 'Lunes y Miércoles',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Lunes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Lunes', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Miércoles', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'adm-2',
          nombre: 'Beatriz Ramos',
          dias: 'Martes y Jueves',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Martes', hora: '9:00 am - 11:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Martes', hora: '11:30 am - 1:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Jueves', hora: '9:00 am - 11:15 am', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'adm-3',
          nombre: 'Alejandro Silva',
          dias: 'Viernes y Sábado',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Viernes', hora: '8:30 am - 10:45 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Viernes', hora: '11:00 am - 1:15 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Sábado', hora: '8:30 am - 11:45 am', ambiente: 'Ambiente Z' }
          ]
        }
      ]
    },
    {
      id: 'educacion',
      nombre: 'Licenciatura en Educación',
      menciones: 'Diferentes menciones (Integral, Inicial)',
      profesores: [
        {
          id: 'edu-1',
          nombre: 'Carmen Vargas',
          dias: 'Lunes y Miércoles',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Lunes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Lunes', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Miércoles', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'edu-2',
          nombre: 'José Gregorio Flores',
          dias: 'Martes y Jueves',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Martes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Martes', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Jueves', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'edu-3',
          nombre: 'Teresa Morales',
          dias: 'Viernes y Sábado',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Viernes', hora: '9:00 am - 11:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Viernes', hora: '11:30 am - 1:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Sábado', hora: '8:00 am - 11:15 am', ambiente: 'Ambiente Z' }
          ]
        }
      ]
    },
    {
      id: 'veterinaria',
      nombre: 'PNF Medicina Veterinaria',
      menciones: 'Programa Nacional de Formación',
      profesores: [
        {
          id: 'vet-1',
          nombre: 'Roberto Castillo',
          dias: 'Lunes a Miércoles',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Lunes', hora: '7:30 am - 9:45 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Martes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Miércoles', hora: '8:00 am - 11:00 am', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'vet-2',
          nombre: 'Mariana Delgado',
          dias: 'Miércoles y Viernes',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Miércoles', hora: '10:00 am - 12:15 pm', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Viernes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Viernes', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'vet-3',
          nombre: 'Luis Fernando Rivas',
          dias: 'Jueves y Sábado',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Jueves', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Jueves', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Sábado', hora: '8:00 am - 11:15 am', ambiente: 'Ambiente Z' }
          ]
        }
      ]
    },
    {
      id: 'fisioterapia',
      nombre: 'PNF Fisioterapia',
      menciones: 'Programa Nacional de Formación',
      profesores: [
        {
          id: 'fis-1',
          nombre: 'Andrea Paredes',
          dias: 'Lunes y Jueves',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Lunes', hora: '8:30 am - 10:45 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Lunes', hora: '11:00 am - 1:15 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Jueves', hora: '8:30 am - 10:45 am', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'fis-2',
          nombre: 'Manuel Gómez',
          dias: 'Martes y Miércoles',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Martes', hora: '9:00 am - 11:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Miércoles', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Miércoles', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'fis-3',
          nombre: 'Patricia Fuentes',
          dias: 'Viernes y Sábado',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Viernes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Viernes', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Sábado', hora: '8:00 am - 11:00 am', ambiente: 'Ambiente Z' }
          ]
        }
      ]
    },
    {
      id: 'agroecologia',
      nombre: 'Ingeniería en Agroecología',
      menciones: 'Carrera de Ingeniería',
      profesores: [
        {
          id: 'agr-1',
          nombre: 'Francisco Herrera',
          dias: 'Martes y Jueves',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Martes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Martes', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Jueves', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'agr-2',
          nombre: 'Daniel Quintero',
          dias: 'Miércoles y Viernes',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Miércoles', hora: '9:00 am - 11:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Viernes', hora: '8:30 am - 10:45 am', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Viernes', hora: '11:00 am - 1:15 pm', ambiente: 'Ambiente Z' }
          ]
        },
        {
          id: 'agr-3',
          nombre: 'Gabriela Salazar',
          dias: 'Lunes y Sábado',
          cursos: ['Curso 1', 'Curso 2', 'Curso 3'],
          horarios: [
            { curso: 'Curso 1', dia: 'Lunes', hora: '8:00 am - 10:15 am', ambiente: 'Ambiente X' },
            { curso: 'Curso 2', dia: 'Lunes', hora: '10:30 am - 12:45 pm', ambiente: 'Ambiente Y' },
            { curso: 'Curso 3', dia: 'Sábado', hora: '8:30 am - 11:45 am', ambiente: 'Ambiente Z' }
          ]
        }
      ]
    }
  ],

  seccionActual: 'cartelera',
  articuloActual: null,
  carreraActivaId: null,
  filtroProfesorTexto: ''
};

/* ==========================================
   VISTA: Manipulación limpia del DOM
   ========================================== */
const Vista = {
  listaArticulos: document.getElementById('lista-articulos'),
  panelDetalle: document.getElementById('panel-detalle'),
  detalleContenido: document.getElementById('detalle-contenido'),
  contenedorFaq: document.getElementById('contenedor-faq'),

  // Elementos de la sección Profesores
  carrerasSelector: document.getElementById('carreras-selector'),
  profesoresContenedor: document.getElementById('profesores-contenedor'),
  carreraTituloActivo: document.getElementById('carrera-titulo-activo'),
  inputBuscarProfesor: document.getElementById('input-buscar-profesor'),
  listaProfesores: document.getElementById('lista-profesores'),
  modalProfesor: document.getElementById('modal-profesor'),
  modalProfNombre: document.getElementById('modal-prof-nombre'),
  modalProfCarrera: document.getElementById('modal-prof-carrera'),
  modalProfDias: document.getElementById('modal-prof-dias'),
  modalProfCursos: document.getElementById('modal-prof-cursos'),

  // Renderiza las tarjetas de cartelera compactas con sus imágenes
  mostrarArticulos(articulos) {
    this.listaArticulos.classList.remove('oculto');
    this.panelDetalle.classList.add('oculto');

    this.listaArticulos.innerHTML = articulos.map(a => `
      <article class="articulo-card" data-id="${a.id}">
        <img src="${a.imagen}" alt="${a.titulo}" class="articulo-card__img" loading="lazy">
        <div class="articulo-card__cuerpo">
          <span class="articulo-card__fecha">${a.fecha}</span>
          <h2>${a.titulo}</h2>
          <p>${a.resumen}</p>
          <span class="articulo-card__enlace">Leer aviso completo &rarr;</span>
        </div>
      </article>
    `).join('');
  },

  // Muestra el detalle del aviso
  mostrarDetalle(articulo) {
    this.listaArticulos.classList.add('oculto');
    this.panelDetalle.classList.remove('oculto');

    this.detalleContenido.innerHTML = `
      <button class="btn-volver" id="btn-volver">&larr; Volver a la cartelera</button>
      <div class="panel-detalle">
        <img src="${articulo.imagen}" alt="${articulo.titulo}" class="detalle-img">
        <h1 class="detalle-titulo">${articulo.titulo}</h1>
        <p class="detalle-meta">${articulo.fecha} · Núcleo Palo Verde</p>
        <div class="detalle-cuerpo">${articulo.cuerpo}</div>
      </div>
    `;

    window.scrollTo({ top: 280, behavior: 'smooth' });

    document.getElementById('btn-volver')
      .addEventListener('click', () => Controlador.verLista());
  },

  // Renderiza las 4 preguntas frecuentes
  renderizarFaqs(faqs) {
    if (!this.contenedorFaq) return;
    this.contenedorFaq.innerHTML = faqs.map(f => `
      <details class="faq-item">
        <summary>${f.pregunta}</summary>
        <div class="faq-item__respuesta">
          <p>${f.respuesta}</p>
        </div>
      </details>
    `).join('');
  },

  // Renderiza las 5 tarjetas de selección de carreras
  renderizarCarreras(carreras) {
    if (!this.carrerasSelector) return;
    this.carrerasSelector.innerHTML = carreras.map(c => `
      <article class="carrera-card" data-carrera-id="${c.id}">
        <div class="carrera-card__badge">UNESR Palo Verde</div>
        <h3 class="carrera-card__titulo">${c.nombre}</h3>
        <p class="carrera-card__desc">${c.menciones}</p>
        <div class="carrera-card__pie">
          <span class="carrera-card__prof-count">${c.profesores.length} facilitadores activos</span>
          <span class="carrera-card__btn-enlace">Ver profesores &rarr;</span>
        </div>
      </article>
    `).join('');
  },

  // Muestra el listado de profesores para la carrera activa con filtro opcional de búsqueda
  renderizarProfesores(carrera, filtro = '') {
    if (!this.profesoresContenedor || !this.listaProfesores) return;

    this.carrerasSelector.classList.add('oculto');
    this.profesoresContenedor.classList.remove('oculto');
    this.carreraTituloActivo.textContent = carrera.nombre;

    const textoFiltro = filtro.trim().toLowerCase();
    const profesoresFiltrados = carrera.profesores.filter(p =>
      p.nombre.toLowerCase().includes(textoFiltro)
    );

    if (profesoresFiltrados.length === 0) {
      this.listaProfesores.innerHTML = `
        <div class="profesores-vacio">
          <p>No se encontraron profesores que coincidan con "${filtro}".</p>
        </div>
      `;
      return;
    }

    this.listaProfesores.innerHTML = profesoresFiltrados.map(p => `
      <article class="profesor-card" data-prof-id="${p.id}">
        <div class="profesor-card__cabecera">
          <h4 class="profesor-card__nombre">${p.nombre}</h4>
          <span class="badge-dias">${p.dias}</span>
        </div>
        <div class="profesor-card__cuerpo">
          <span class="profesor-cursos-label">Cursos que imparte:</span>
          <div class="profesor-tags-cursos">
            ${p.cursos.map(c => `<span class="tag-curso">${c}</span>`).join('')}
          </div>
        </div>
        <div class="profesor-card__footer">
          <button class="btn-ver-horarios" data-prof-id="${p.id}">
            Ver horarios de cursos &rarr;
          </button>
        </div>
      </article>
    `).join('');
  },

  // Vuelve a la vista de selección de carreras
  volverACarreras() {
    this.carrerasSelector.classList.remove('oculto');
    this.profesoresContenedor.classList.add('oculto');
    if (this.inputBuscarProfesor) this.inputBuscarProfesor.value = '';
  },

  // Muestra el modal con los detalles de qué día y hora da cada curso
  abrirModalProfesor(profesor, carrera) {
    if (!this.modalProfesor) return;

    this.modalProfNombre.textContent = profesor.nombre;
    this.modalProfCarrera.textContent = carrera.nombre;
    this.modalProfDias.textContent = profesor.dias;

    this.modalProfCursos.innerHTML = profesor.horarios.map(h => `
      <div class="curso-detalle-fila">
        <div class="curso-detalle__titulo">${h.curso}</div>
        <div class="curso-detalle__info">
          <span class="curso-detalle__dia">${h.dia}</span>
          <span class="curso-detalle__hora">${h.hora}</span>
          <span class="curso-detalle__ambiente">${h.ambiente}</span>
        </div>
      </div>
    `).join('');

    this.modalProfesor.classList.remove('oculto');
  },

  // Cierra el modal de horarios
  cerrarModalProfesor() {
    if (this.modalProfesor) this.modalProfesor.classList.add('oculto');
  },

  // Configura el cierre automático de otros dropdowns al abrir uno
  configurarAcordeonPisos() {
    const dropdowns = document.querySelectorAll('.dropdown-nivel');
    dropdowns.forEach(item => {
      item.addEventListener('toggle', () => {
        if (item.open) {
          dropdowns.forEach(otro => {
            if (otro !== item) otro.open = false;
          });
        }
      });
    });
  },

  // Cambia la sección activa
  mostrarSeccion(nombreSeccion) {
    document.querySelectorAll('.seccion-modulo').forEach(sec => {
      const coincide = sec.id === `sec-${nombreSeccion}`;
      sec.classList.toggle('oculto', !coincide);
    });

    document.querySelectorAll('[data-seccion]').forEach(link => {
      const activo = link.dataset.seccion === nombreSeccion;
      link.classList.toggle('activo', activo);
    });

    if (nombreSeccion === 'cartelera') {
      this.listaArticulos.classList.remove('oculto');
      this.panelDetalle.classList.add('oculto');
    }

    window.scrollTo({ top: 280, behavior: 'smooth' });
  }
};

/* ==========================================
   CONTROLADOR: Gestión de eventos
   ========================================== */
const Controlador = {
  iniciar() {
    Vista.mostrarArticulos(Modelo.articulos);
    Vista.renderizarFaqs(Modelo.faqs);
    Vista.renderizarCarreras(Modelo.carreras);
    Vista.configurarAcordeonPisos();
    this.registrarEventos();
  },

  registrarEventos() {
    // 1. Clic en aviso para ver detalle de cartelera
    Vista.listaArticulos.addEventListener('click', (e) => {
      const card = e.target.closest('.articulo-card');
      if (!card) return;
      const id = Number(card.dataset.id);
      this.verDetalle(id);
    });

    // 2. Clic en navegación principal y sidebar
    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-seccion]');
      if (!link) return;
      e.preventDefault();
      const seccion = link.dataset.seccion;
      Modelo.seccionActual = seccion;
      Vista.mostrarSeccion(seccion);
    });

    // 3. Clic en tarjeta de carrera para abrir sus profesores
    if (Vista.carrerasSelector) {
      Vista.carrerasSelector.addEventListener('click', (e) => {
        const card = e.target.closest('.carrera-card');
        if (!card) return;
        const carreraId = card.dataset.carreraId;
        this.seleccionarCarrera(carreraId);
      });
    }

    // 4. Botón volver a selector de carreras
    const btnVolverCarreras = document.getElementById('btn-volver-carreras');
    if (btnVolverCarreras) {
      btnVolverCarreras.addEventListener('click', () => {
        Modelo.carreraActivaId = null;
        Modelo.filtroProfesorTexto = '';
        Vista.volverACarreras();
      });
    }

    // 5. Búsqueda en tiempo real por nombre de profesor
    if (Vista.inputBuscarProfesor) {
      Vista.inputBuscarProfesor.addEventListener('input', (e) => {
        const texto = e.target.value;
        Modelo.filtroProfesorTexto = texto;
        if (Modelo.carreraActivaId) {
          const carrera = Modelo.carreras.find(c => c.id === Modelo.carreraActivaId);
          if (carrera) Vista.renderizarProfesores(carrera, texto);
        }
      });
    }

    // 6. Clic en ver horarios del profesor para abrir modal
    if (Vista.listaProfesores) {
      Vista.listaProfesores.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-ver-horarios') || e.target.closest('.profesor-card');
        if (!btn) return;
        const profId = btn.dataset.profId;
        this.abrirHorariosProfesor(profId);
      });
    }

    // 7. Cerrar modal de profesor
    const btnCerrarModal = document.getElementById('btn-cerrar-modal');
    if (btnCerrarModal) {
      btnCerrarModal.addEventListener('click', () => Vista.cerrarModalProfesor());
    }

    if (Vista.modalProfesor) {
      Vista.modalProfesor.addEventListener('click', (e) => {
        if (e.target === Vista.modalProfesor) Vista.cerrarModalProfesor();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') Vista.cerrarModalProfesor();
    });
  },

  seleccionarCarrera(carreraId) {
    const carrera = Modelo.carreras.find(c => c.id === carreraId);
    if (!carrera) return;
    Modelo.carreraActivaId = carreraId;
    Modelo.filtroProfesorTexto = '';
    Vista.renderizarProfesores(carrera, '');
  },

  abrirHorariosProfesor(profId) {
    if (!Modelo.carreraActivaId) return;
    const carrera = Modelo.carreras.find(c => c.id === Modelo.carreraActivaId);
    if (!carrera) return;
    const prof = carrera.profesores.find(p => p.id === profId);
    if (!prof) return;
    Vista.abrirModalProfesor(prof, carrera);
  },

  verDetalle(id) {
    const articulo = Modelo.articulos.find(a => a.id === id);
    if (!articulo) return;
    Modelo.articuloActual = articulo;
    Vista.mostrarDetalle(articulo);
  },

  verLista() {
    Vista.mostrarArticulos(Modelo.articulos);
  }
};

// Iniciar al cargar el DOM
document.addEventListener('DOMContentLoaded', () => Controlador.iniciar());
