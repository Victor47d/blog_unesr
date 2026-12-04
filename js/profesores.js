/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Profesores Activos por Carrera (Modelo - Vista - Controlador)
 */

'use strict';

/* ==========================================
   MODELO: Carreras, facilitadores y horarios
   ========================================== */
const ModeloProfesores = {
  /**
   * Listado de carreras y sus facilitadores.
   * Estructura esperada de cada carrera:
   * {
   *   id: string,
   *   nombre: string,
   *   menciones: string,
   *   profesores: Array<{
   *     id: string,
   *     nombre: string,
   *     dias: string,
   *     cursos: string[],
   *     horarios: Array<{ curso: string, dia: string, hora: string, ambiente: string }>
   *   }>
   * }
   */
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

  carreraActivaId: null,

  obtenerCarreras() {
    return [...this.carreras];
  },

  obtenerCarreraPorId(carreraId) {
    return this.carreras.find(c => c.id === carreraId) || null;
  },

  obtenerProfesor(carreraId, profId) {
    const carrera = this.obtenerCarreraPorId(carreraId);
    if (!carrera) return null;
    return carrera.profesores.find(p => p.id === profId) || null;
  },

  filtrarProfesoresPorNombre(carrera, busqueda) {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return carrera.profesores;
    return carrera.profesores.filter(p => p.nombre.toLowerCase().includes(termino));
  }
};

/* ==========================================
   VISTA: Manipulación del DOM de Profesores
   ========================================== */
const VistaProfesores = {
  elementos: {
    carrerasSelector: document.getElementById('carreras-selector'),
    profesoresContenedor: document.getElementById('profesores-contenedor'),
    carreraTituloActivo: document.getElementById('carrera-titulo-activo'),
    inputBuscarProfesor: document.getElementById('input-buscar-profesor'),
    listaProfesores: document.getElementById('lista-profesores'),
    btnVolverCarreras: document.getElementById('btn-volver-carreras'),
    modalProfesor: document.getElementById('modal-profesor'),
    modalProfNombre: document.getElementById('modal-prof-nombre'),
    modalProfCarrera: document.getElementById('modal-prof-carrera'),
    modalProfDias: document.getElementById('modal-prof-dias'),
    modalProfCursos: document.getElementById('modal-prof-cursos'),
    btnCerrarModal: document.getElementById('btn-cerrar-modal')
  },

  renderizarCarreras(carreras) {
    const { carrerasSelector } = this.elementos;
    if (!carrerasSelector) return;

    carrerasSelector.innerHTML = carreras.map(carrera => `
      <article class="carrera-card" data-carrera-id="${carrera.id}">
        <div class="carrera-card__badge">UNESR Palo Verde</div>
        <h3 class="carrera-card__titulo">${carrera.nombre}</h3>
        <p class="carrera-card__desc">${carrera.menciones}</p>
        <div class="carrera-card__pie">
          <span class="carrera-card__prof-count">${carrera.profesores.length} facilitadores activos</span>
          <span class="carrera-card__btn-enlace">Ver profesores &rarr;</span>
        </div>
      </article>
    `).join('');
  },

  renderizarProfesores(carrera, profesores, termino = '') {
    const { carrerasSelector, profesoresContenedor, carreraTituloActivo, listaProfesores } = this.elementos;
    if (!profesoresContenedor || !listaProfesores) return;

    carrerasSelector.classList.add('oculto');
    profesoresContenedor.classList.remove('oculto');
    carreraTituloActivo.textContent = carrera.nombre;

    if (profesores.length === 0) {
      listaProfesores.innerHTML = `
        <div class="profesores-vacio">
          <p>No se encontraron profesores que coincidan con "${termino}".</p>
        </div>
      `;
      return;
    }

    listaProfesores.innerHTML = profesores.map(p => `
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

  mostrarSelectorCarreras() {
    const { carrerasSelector, profesoresContenedor, inputBuscarProfesor } = this.elementos;
    if (!carrerasSelector || !profesoresContenedor) return;

    carrerasSelector.classList.remove('oculto');
    profesoresContenedor.classList.add('oculto');
    if (inputBuscarProfesor) inputBuscarProfesor.value = '';
  },

  abrirModal(profesor, carrera) {
    const { modalProfesor, modalProfNombre, modalProfCarrera, modalProfDias, modalProfCursos } = this.elementos;
    if (!modalProfesor) return;

    modalProfNombre.textContent = profesor.nombre;
    modalProfCarrera.textContent = carrera.nombre;
    modalProfDias.textContent = profesor.dias;

    modalProfCursos.innerHTML = profesor.horarios.map(h => `
      <div class="curso-detalle-fila">
        <div class="curso-detalle__titulo">${h.curso}</div>
        <div class="curso-detalle__info">
          <span class="curso-detalle__dia">${h.dia}</span>
          <span class="curso-detalle__hora">${h.hora}</span>
          <span class="curso-detalle__ambiente">${h.ambiente}</span>
        </div>
      </div>
    `).join('');

    modalProfesor.classList.remove('oculto');
  },

  cerrarModal() {
    const { modalProfesor } = this.elementos;
    if (modalProfesor) modalProfesor.classList.add('oculto');
  }
};

/* ==========================================
   CONTROLADOR: Gestión de eventos de Profesores
   ========================================== */
const ControladorProfesores = {
  iniciar() {
    VistaProfesores.renderizarCarreras(ModeloProfesores.obtenerCarreras());
    this.registrarEventos();
  },

  registrarEventos() {
    const { carrerasSelector, listaProfesores, btnVolverCarreras, inputBuscarProfesor, btnCerrarModal, modalProfesor } = VistaProfesores.elementos;

    if (carrerasSelector) {
      carrerasSelector.addEventListener('click', (e) => {
        const tarjeta = e.target.closest('.carrera-card');
        if (!tarjeta) return;
        this.seleccionarCarrera(tarjeta.dataset.carreraId);
      });
    }

    if (btnVolverCarreras) {
      btnVolverCarreras.addEventListener('click', () => this.volverACarreras());
    }

    if (inputBuscarProfesor) {
      inputBuscarProfesor.addEventListener('input', (e) => this.buscarProfesor(e.target.value));
    }

    if (listaProfesores) {
      listaProfesores.addEventListener('click', (e) => {
        const boton = e.target.closest('.btn-ver-horarios') || e.target.closest('.profesor-card');
        if (!boton) return;
        this.verHorariosProfesor(boton.dataset.profId);
      });
    }

    if (btnCerrarModal) {
      btnCerrarModal.addEventListener('click', () => VistaProfesores.cerrarModal());
    }

    if (modalProfesor) {
      modalProfesor.addEventListener('click', (e) => {
        if (e.target === modalProfesor) VistaProfesores.cerrarModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') VistaProfesores.cerrarModal();
    });
  },

  seleccionarCarrera(carreraId) {
    const carrera = ModeloProfesores.obtenerCarreraPorId(carreraId);
    if (!carrera) return;

    ModeloProfesores.carreraActivaId = carreraId;
    VistaProfesores.renderizarProfesores(carrera, carrera.profesores, '');
  },

  buscarProfesor(termino) {
    if (!ModeloProfesores.carreraActivaId) return;
    const carrera = ModeloProfesores.obtenerCarreraPorId(ModeloProfesores.carreraActivaId);
    if (!carrera) return;

    const filtrados = ModeloProfesores.filtrarProfesoresPorNombre(carrera, termino);
    VistaProfesores.renderizarProfesores(carrera, filtrados, termino);
  },

  verHorariosProfesor(profId) {
    if (!ModeloProfesores.carreraActivaId) return;
    const carrera = ModeloProfesores.obtenerCarreraPorId(ModeloProfesores.carreraActivaId);
    const profesor = ModeloProfesores.obtenerProfesor(ModeloProfesores.carreraActivaId, profId);
    if (carrera && profesor) {
      VistaProfesores.abrirModal(profesor, carrera);
    }
  },

  volverACarreras() {
    ModeloProfesores.carreraActivaId = null;
    VistaProfesores.mostrarSelectorCarreras();
  }
};

document.addEventListener('DOMContentLoaded', () => ControladorProfesores.iniciar());

