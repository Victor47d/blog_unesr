/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Barra Lateral (Modelo - Vista - Controlador desde DATOS_LATERAL)
 */

'use strict';

const ModeloLateral = {
  datos: typeof DATOS_LATERAL !== 'undefined' ? DATOS_LATERAL : null,

  obtenerDatos() {
    return this.datos;
  }
};

const VistaLateral = {
  iconos: {
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>',
    telegram: '<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',
    correo: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',
    sga: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',
    web: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
    oferta: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path>',
    grado: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>'
  },

  renderizarIcono(nombreIcono) {
    const trazado = this.iconos[nombreIcono] || this.iconos.web;
    return `
      <svg class="canal-icono" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        ${trazado}
      </svg>
    `;
  },

  renderizarListaCanales(lista, items) {
    if (!lista || !Array.isArray(items)) return;

    lista.innerHTML = items.map(item => `
      <li>
        <div class="canal-item-header">
          ${this.renderizarIcono(item.icono)}
          <strong>${item.etiqueta}</strong>
        </div>
        <a href="${item.url}"${item.externo ? ' target="_blank" rel="noopener noreferrer"' : ''}>${item.texto}</a>
      </li>
    `).join('');
  },

  renderizar(datos) {
    if (!datos) return;

    const tituloSobre = document.getElementById('sidebar-sobre-titulo');
    const textoSobre = document.getElementById('sidebar-sobre-texto');
    if (tituloSobre && datos.sobreBlog) tituloSobre.textContent = datos.sobreBlog.titulo;
    if (textoSobre && datos.sobreBlog) {
      let enlaceHtml = '';
      if (datos.sobreBlog.enlaceProyecto) {
        const tieneSeccionLocal = Boolean(document.getElementById('sec-servicio'));
        const attrSeccion = tieneSeccionLocal ? ' data-seccion="servicio"' : '';
        const href = tieneSeccionLocal ? '#' : datos.sobreBlog.enlaceProyecto.url;
        enlaceHtml = `<a class="sobre-enlace-proyecto" href="${href}"${attrSeccion}>${datos.sobreBlog.enlaceProyecto.texto}</a>`;
      }
      textoSobre.innerHTML = `${datos.sobreBlog.texto}${enlaceHtml}`;
    }

    const tituloDocentes = document.getElementById('sidebar-docentes-titulo');
    const cuerpoDocentes = document.getElementById('sidebar-docentes-cuerpo');
    if (tituloDocentes && datos.plantillaDocente) {
      tituloDocentes.textContent = datos.plantillaDocente.titulo;
    }
    if (cuerpoDocentes && datos.plantillaDocente) {
      cuerpoDocentes.innerHTML = `
        <div class="sidebar-docentes-grid">
          <div class="sidebar-docente-stat sidebar-docente-stat--activo">
            <span class="sidebar-docente-stat__numero">${datos.plantillaDocente.activos}</span>
            <span class="sidebar-docente-stat__etiqueta">Activos</span>
          </div>
          <div class="sidebar-docente-stat sidebar-docente-stat--inactivo">
            <span class="sidebar-docente-stat__numero">${datos.plantillaDocente.inactivos}</span>
            <span class="sidebar-docente-stat__etiqueta">Inactivos</span>
          </div>
        </div>
      `;
    }

    this.renderizarListaCanales(document.getElementById('sidebar-redes-lista'), datos.redesOficiales);
    this.renderizarListaCanales(document.getElementById('sidebar-enlaces-lista'), datos.enlacesInteres);
  }
};

const ControladorLateral = {
  iniciar() {
    VistaLateral.renderizar(ModeloLateral.obtenerDatos());
  }
};

document.addEventListener('DOMContentLoaded', () => ControladorLateral.iniciar());
