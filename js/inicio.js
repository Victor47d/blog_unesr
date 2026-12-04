/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Inicio (Modelo - Vista - Controlador desde DATOS_INICIO)
 */

'use strict';

const ModeloInicio = {
  datos: typeof DATOS_INICIO !== 'undefined' ? DATOS_INICIO : null,

  obtenerDatos() {
    return this.datos;
  }
};

const VistaInicio = {
  contenedor: document.getElementById('sec-inicio'),

  renderizar(datos) {
    if (!this.contenedor || !datos) return;

    const { titulo, descripcion, resumen, pestanas, identidad } = datos;

    this.contenedor.innerHTML = `
      <h2 class="modulo-titulo">${titulo}</h2>
      <p class="modulo-desc">${descripcion}</p>

      <div class="inicio-contenedor">
        <div class="inicio-resumen-card">
          <div class="inicio-resumen__texto">
            <h3 class="inicio-resumen__titulo">${resumen.titulo}</h3>
            <p class="inicio-resumen__desc">${resumen.descripcion}</p>
          </div>
        </div>

        <div class="inicio-tabs-panel">
          <div class="inicio-tabs" id="inicio-tablist" role="tablist" aria-label="Información institucional">
            ${pestanas.map((tab, idx) => `
              <button type="button" class="inicio-tab ${idx === 0 ? 'activo' : ''}" id="tab-${tab.id}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" aria-controls="panel-${tab.id}">${tab.etiqueta}</button>
            `).join('')}
          </div>

          ${pestanas.map((tab, idx) => this.renderizarPanelTab(tab, idx === 0)).join('')}
        </div>

        <div class="inicio-identidad-grid">
          <div class="inicio-mv-fila">
            <article class="inicio-identidad-card">
              <div class="inicio-identidad-card__cabecera">
                <svg class="inicio-identidad-card__icono" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
                <h3 class="inicio-identidad-card__titulo">Misión</h3>
              </div>
              <p class="inicio-identidad-card__texto">${identidad.mision}</p>
            </article>

            <article class="inicio-identidad-card">
              <div class="inicio-identidad-card__cabecera">
                <svg class="inicio-identidad-card__icono" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <h3 class="inicio-identidad-card__titulo">Visión</h3>
              </div>
              <p class="inicio-identidad-card__texto">${identidad.vision}</p>
            </article>
          </div>

          <article class="inicio-identidad-card inicio-identidad-card--valores">
            <div class="inicio-identidad-card__cabecera">
              <svg class="inicio-identidad-card__icono" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <h3 class="inicio-identidad-card__titulo">Valores</h3>
            </div>
            <ul class="inicio-valores-lista">
              ${identidad.valores.map(valor => `<li>${valor}</li>`).join('')}
            </ul>
          </article>
        </div>
      </div>
    `;
  },

  renderizarPanelTab(tab, esInicial) {
    return `
      <div class="inicio-tabpanel ${esInicial ? '' : 'oculto'}" id="panel-${tab.id}" role="tabpanel" aria-labelledby="tab-${tab.id}">
        <h3 class="inicio-tabpanel__titulo">${tab.titulo}</h3>
        <p class="inicio-tabpanel__texto">${tab.texto}</p>

        ${Array.isArray(tab.rasgos) ? `
          <div class="inicio-rasgos-lista">
            ${tab.rasgos.map(rasgo => `<span class="inicio-rasgo-chip">${rasgo}</span>`).join('')}
          </div>
        ` : ''}

        ${tab.direccion ? `
          <div class="inicio-sede-dato">
            <strong>Dirección:</strong> ${tab.direccion}
          </div>
        ` : ''}

        ${Array.isArray(tab.oferta) ? `
          <details class="inicio-oferta-acordeon">
            <summary>${tab.ofertaTitulo || 'Ver oferta académica'}</summary>
            <div class="inicio-oferta-contenido">
              ${tab.oferta.map(item => `<div><strong>${item.area}:</strong> ${item.detalle}</div>`).join('')}
            </div>
          </details>
        ` : ''}

        ${Array.isArray(tab.puntos) ? `
          <ul class="inicio-lista-puntos">
            ${tab.puntos.map(punto => `<li><strong>${punto.titulo}:</strong> ${punto.detalle}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `;
  }
};

const ControladorInicio = {
  elementos: {
    tablist: null,
    tabs: [],
    paneles: []
  },

  iniciar() {
    const datos = ModeloInicio.obtenerDatos();
    VistaInicio.renderizar(datos);

    this.elementos.tablist = document.getElementById('inicio-tablist');
    if (!this.elementos.tablist) return;

    this.elementos.tabs = Array.from(this.elementos.tablist.querySelectorAll('[role="tab"]'));
    this.elementos.paneles = Array.from(document.querySelectorAll('#sec-inicio [role="tabpanel"]'));

    this.vincularEventos();
  },

  vincularEventos() {
    this.elementos.tablist.addEventListener('click', (evento) => {
      const tab = evento.target.closest('[role="tab"]');
      if (!tab) return;
      this.activarTab(tab);
    });

    this.elementos.tablist.addEventListener('keydown', (evento) => {
      if (evento.key !== 'ArrowRight' && evento.key !== 'ArrowLeft') return;
      const indiceActual = this.elementos.tabs.indexOf(document.activeElement);
      if (indiceActual === -1) return;

      const delta = evento.key === 'ArrowRight' ? 1 : -1;
      const siguienteIndice = (indiceActual + delta + this.elementos.tabs.length) % this.elementos.tabs.length;
      const siguienteTab = this.elementos.tabs[siguienteIndice];

      siguienteTab.focus();
      this.activarTab(siguienteTab);
    });
  },

  activarTab(tabSeleccionada) {
    const panelId = tabSeleccionada.getAttribute('aria-controls');

    this.elementos.tabs.forEach((tab) => {
      const activa = tab === tabSeleccionada;
      tab.classList.toggle('activo', activa);
      tab.setAttribute('aria-selected', activa ? 'true' : 'false');
    });

    this.elementos.paneles.forEach((panel) => {
      panel.classList.toggle('oculto', panel.id !== panelId);
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ControladorInicio.iniciar();
});
