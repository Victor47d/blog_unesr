/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Preguntas Frecuentes por Categoría (Modelo - Vista - Controlador)
 */

'use strict';

/* ==========================================
   MODELO: Categorías y preguntas frecuentes
   ========================================== */
const ModeloFaq = {
  categorias: typeof DATOS_FAQ !== 'undefined' ? DATOS_FAQ : [],

  obtenerTodas() {
    return [...this.categorias];
  }
};

/* ==========================================
   VISTA: Categorías y preguntas desplegables
   ========================================== */
const VistaFaq = {
  contenedor: document.getElementById('contenedor-faq'),

  seccionDisponible(nombreSeccion) {
    return Boolean(nombreSeccion && document.getElementById(`sec-${nombreSeccion}`));
  },

  renderizarAcciones(item) {
    const botones = [];

    if (item.enlaceInterno && this.seccionDisponible(item.enlaceInterno.seccion)) {
      botones.push(
        `<button type="button" class="faq-accion-btn faq-accion-btn--interno" data-seccion="${item.enlaceInterno.seccion}">${item.enlaceInterno.texto} &rarr;</button>`
      );
    }

    if (item.enlaceExterno && item.enlaceExterno.url) {
      botones.push(
        `<a href="${item.enlaceExterno.url}" target="_blank" rel="noopener noreferrer" class="faq-accion-btn faq-accion-btn--externo">${item.enlaceExterno.texto} &nearr;</a>`
      );
    }

    if (!botones.length) return '';
    return `<div class="faq-item__acciones">${botones.join('')}</div>`;
  },

  renderizarPregunta(item) {
    const accionesHtml = this.renderizarAcciones(item);

    return `
      <details class="faq-item">
        <summary>
          <span class="faq-item__pregunta">${item.pregunta}</span>
          <span class="faq-item__signo" aria-hidden="true">+</span>
        </summary>
        <div class="faq-item__respuesta">
          <p>${item.respuesta}</p>
          ${accionesHtml}
        </div>
      </details>
    `;
  },

  renderizarCategoria(categoria, indice) {
    const preguntas = Array.isArray(categoria.preguntas) ? categoria.preguntas : [];
    const total = preguntas.length;
    const etiquetaConteo = `${total} ${total === 1 ? 'consulta' : 'consultas'}`;

    return `
      <details class="faq-categoria" data-categoria-id="${categoria.id}"${categoria.abierta ? ' open' : ''}>
        <summary class="faq-categoria__cabecera">
          <span class="faq-categoria__titulo-wrap">
            <span class="faq-categoria__numero">${indice + 1}</span>
            <span class="faq-categoria__titulo">${categoria.categoria}</span>
          </span>
          <span class="faq-categoria__meta">
            <span class="faq-categoria__conteo">${etiquetaConteo}</span>
            <svg class="faq-categoria__flecha" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        </summary>
        <div class="faq-categoria__lista">
          ${preguntas.map(p => this.renderizarPregunta(p)).join('')}
        </div>
      </details>
    `;
  },

  renderizar(categorias) {
    if (!this.contenedor || !categorias.length) return;

    this.contenedor.innerHTML = `
      <div class="faq-lista-categorias">
        ${categorias.map((cat, idx) => this.renderizarCategoria(cat, idx)).join('')}
      </div>
    `;
  }
};

/* ==========================================
   CONTROLADOR: Inicialización
   ========================================== */
const ControladorFaq = {
  iniciar() {
    VistaFaq.renderizar(ModeloFaq.obtenerTodas());
  }
};

document.addEventListener('DOMContentLoaded', () => ControladorFaq.iniciar());
