/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Preguntas Frecuentes (Modelo - Vista - Controlador)
 */

'use strict';

/* ==========================================
   MODELO: Datos de preguntas frecuentes
   ========================================== */
const ModeloFaq = {
  faqs: typeof DATOS_FAQ !== 'undefined' ? DATOS_FAQ : [],

  obtenerTodas() {
    return [...this.faqs];
  }
};

/* ==========================================
   VISTA: Representación en el DOM
   ========================================== */
const VistaFaq = {
  contenedor: document.getElementById('contenedor-faq'),

  renderizar(faqs) {
    if (!this.contenedor) return;

    this.contenedor.innerHTML = faqs.map(item => `
      <details class="faq-item">
        <summary>${item.pregunta}</summary>
        <div class="faq-item__respuesta">
          <p>${item.respuesta}</p>
        </div>
      </details>
    `).join('');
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

