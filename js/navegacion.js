/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Navegación SPA y Menú Responsivo Móvil
 */

'use strict';

const Navegacion = {
  seccionActual: 'inicio',
  menuAbierto: false,
  elementos: {
    barraMovil: null,
    btnHamburguesa: null,
    navbar: null
  },

  iniciar() {
    this.elementos.barraMovil = document.getElementById('barra-menu-movil');
    this.elementos.btnHamburguesa = document.getElementById('btn-menu-hamburguesa');
    this.elementos.navbar = document.getElementById('top-navbar');

    this.detectarSeccionInicial();
    this.aplicarSeccionDeUrl();
    this.actualizarPosicionMenuMovil();
    this.vincularEventos();
  },

  aplicarSeccionDeUrl() {
    const params = new URLSearchParams(window.location.search);
    const seccionUrl = params.get('sec');
    if (seccionUrl && seccionUrl !== this.seccionActual && document.getElementById(`sec-${seccionUrl}`)) {
      this.irA(seccionUrl);
    }
  },

  detectarSeccionInicial() {
    const enlaceActivo = document.querySelector('[data-seccion].activo');
    if (enlaceActivo && enlaceActivo.dataset.seccion) {
      this.seccionActual = enlaceActivo.dataset.seccion;
    }
  },

  actualizarPosicionMenuMovil() {
    if (!this.elementos.barraMovil) return;
    const rect = this.elementos.barraMovil.getBoundingClientRect();
    const menuTop = Math.max(0, Math.round(rect.bottom));
    document.documentElement.style.setProperty('--menu-top', `${menuTop}px`);
  },

  obtenerAlturaBarraFija() {
    if (window.innerWidth > 768) {
      return this.elementos.navbar ? this.elementos.navbar.offsetHeight : 0;
    }
    if (document.body.classList.contains('nav-flotante')) {
      return 64;
    }
    return this.elementos.barraMovil ? this.elementos.barraMovil.offsetHeight : 0;
  },

  vincularEventos() {
    // Navegación por secciones
    document.addEventListener('click', (e) => {
      const enlace = e.target.closest('[data-seccion]');
      if (!enlace) return;
      e.preventDefault();
      this.irA(enlace.dataset.seccion);
      this.cerrarMenu();
    });

    // Toggle de menú hamburguesa
    if (this.elementos.btnHamburguesa) {
      this.elementos.btnHamburguesa.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleMenu();
      });
    }

    // Cerrar al hacer clic fuera del menú
    document.addEventListener('click', (e) => {
      if (!this.menuAbierto) return;
      const clicDentroNavbar = this.elementos.navbar && this.elementos.navbar.contains(e.target);
      const clicBoton = this.elementos.btnHamburguesa && this.elementos.btnHamburguesa.contains(e.target);
      if (!clicDentroNavbar && !clicBoton) {
        this.cerrarMenu();
      }
    });

    // Cerrar con tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.menuAbierto) {
        this.cerrarMenu();
      }
    });

    // Mantener el desplegable alineado bajo la barra móvil al hacer scroll
    window.addEventListener('scroll', () => {
      if (this.menuAbierto && window.innerWidth <= 768) {
        this.actualizarPosicionMenuMovil();
      }
    }, { passive: true });

    // Ajustar posición y cerrar menú si pasa a escritorio
    window.addEventListener('resize', () => {
      this.actualizarPosicionMenuMovil();
      if (window.innerWidth > 768 && this.menuAbierto) {
        this.cerrarMenu();
      }
    });
  },

  toggleMenu() {
    if (this.menuAbierto) {
      this.cerrarMenu();
    } else {
      this.abrirMenu();
    }
  },

  abrirMenu() {
    this.actualizarPosicionMenuMovil();
    this.menuAbierto = true;
    if (this.elementos.navbar) {
      this.elementos.navbar.classList.add('navbar--abierto');
    }
    if (this.elementos.btnHamburguesa) {
      this.elementos.btnHamburguesa.classList.add('activo');
      this.elementos.btnHamburguesa.setAttribute('aria-expanded', 'true');
    }
  },

  cerrarMenu() {
    this.menuAbierto = false;
    if (this.elementos.navbar) {
      this.elementos.navbar.classList.remove('navbar--abierto');
    }
    if (this.elementos.btnHamburguesa) {
      this.elementos.btnHamburguesa.classList.remove('activo');
      this.elementos.btnHamburguesa.setAttribute('aria-expanded', 'false');
    }
  },

  irA(nombreSeccion) {
    if (nombreSeccion === this.seccionActual) return;

    const secActualEl = document.getElementById(`sec-${this.seccionActual}`);
    const secNuevaEl = document.getElementById(`sec-${nombreSeccion}`);

    if (secActualEl) secActualEl.classList.add('oculto');
    if (secNuevaEl) secNuevaEl.classList.remove('oculto');

    // Actualizar enlaces activos en navbar y sidebar
    document.querySelectorAll('[data-seccion]').forEach(el => {
      el.classList.toggle('activo', el.dataset.seccion === nombreSeccion);
    });

    // Restablecer estado de oficinas si se sale de ella
    if (this.seccionActual === 'oficinas') {
      const listaOficinas = document.getElementById('lista-oficinas');
      const panelOficinas = document.getElementById('panel-detalle-oficina');
      if (listaOficinas) listaOficinas.classList.remove('oculto');
      if (panelOficinas) panelOficinas.classList.add('oculto');
    }

    this.seccionActual = nombreSeccion;

    if (secNuevaEl) {
      const barraFijaAltura = this.obtenerAlturaBarraFija();
      const posicionY = secNuevaEl.getBoundingClientRect().top + window.pageYOffset - barraFijaAltura - 14;
      window.scrollTo({ top: Math.max(0, posicionY), behavior: 'smooth' });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  Navegacion.iniciar();
});

