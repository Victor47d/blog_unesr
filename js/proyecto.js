/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Crónica simple de Servicio Comunitario (Modelo - Vista - Controlador)
 */

'use strict';

/* ==========================================
   MODELO: Acceso a narrativa y visor de fotos
   ========================================== */
const ModeloProyecto = {
  datos: typeof DATOS_PROYECTO !== 'undefined' ? DATOS_PROYECTO : null,
  imagenes: [],

  obtenerDatos() {
    return this.datos;
  },

  registrarImagen(src, pie) {
    const indice = this.imagenes.length;
    this.imagenes.push({ src, pie });
    return indice;
  },

  obtenerImagen(indice) {
    const total = this.imagenes.length;
    if (total === 0) return null;
    const normalizado = ((indice % total) + total) % total;
    return { indice: normalizado, item: this.imagenes[normalizado] };
  }
};

/* ==========================================
   VISTA: Párrafos e imágenes organizadas
   ========================================== */
const VistaProyecto = {
  visorEl: null,

  escaparHtml(texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  renderizarIntroduccion(parrafos) {
    const el = document.getElementById('proyecto-intro');
    if (!el || !Array.isArray(parrafos)) return;
    el.innerHTML = parrafos.map(p => `<p class="narrativa-parrafo">${this.escaparHtml(p)}</p>`).join('');
  },

  crearGaleriaHtml(imagenes) {
    if (!Array.isArray(imagenes) || imagenes.length === 0) return '';

    const items = imagenes.map(img => {
      const idx = ModeloProyecto.registrarImagen(img.src, img.pie);
      const claseImg = img.esCaptura ? 'galeria-foto__img--captura' : '';

      return `
        <figure class="galeria-foto">
          <button type="button" class="galeria-foto__btn" data-visor-indice="${idx}" aria-label="Ampliar: ${this.escaparHtml(img.pie)}">
            <img class="galeria-foto__img ${claseImg}" src="${this.escaparHtml(img.src)}" alt="${this.escaparHtml(img.pie)}" loading="lazy">
          </button>
          <figcaption class="galeria-foto__pie">${this.escaparHtml(img.pie)}</figcaption>
        </figure>
      `;
    }).join('');

    return `<div class="narrativa-galeria">${items}</div>`;
  },

  crearTablaCertificadosHtml(certificados) {
    if (!Array.isArray(certificados) || certificados.length === 0) return '';

    const filas = certificados.map(item => `
      <tr>
        <td>${this.escaparHtml(item.nombre)}</td>
        <td>${this.escaparHtml(item.certificado)}</td>
      </tr>
    `).join('');

    return `
      <div class="narrativa-tabla-envoltura">
        <table class="narrativa-tabla">
          <thead>
            <tr>
              <th>Nombre y Apellido</th>
              <th>Certificado</th>
            </tr>
          </thead>
          <tbody>
            ${filas}
          </tbody>
        </table>
      </div>
    `;
  },

  renderizarBloques(bloques, certificados) {
    const el = document.getElementById('proyecto-bloques');
    if (!el || !Array.isArray(bloques)) return;

    const bloquesHtml = bloques.map(b => {
      const parrafosHtml = b.parrafos.map(p => `<p class="narrativa-parrafo">${this.escaparHtml(p)}</p>`).join('');
      const tablaHtml = b.id === 'semana-8' ? this.crearTablaCertificadosHtml(certificados) : '';
      return `
        <article class="narrativa-capitulo" id="bloque-${this.escaparHtml(b.id)}">
          <h3 class="narrativa-subtitulo">${this.escaparHtml(b.titulo)}</h3>
          ${parrafosHtml}
          ${this.crearGaleriaHtml(b.imagenes)}
          ${tablaHtml}
        </article>
      `;
    }).join('');

    el.innerHTML = bloquesHtml;
  },

  renderizarCierre(texto) {
    const el = document.getElementById('proyecto-cierre');
    if (!el || !texto) return;
    el.innerHTML = `<p class="narrativa-parrafo">${this.escaparHtml(texto)}</p>`;
  },

  asegurarVisor() {
    if (this.visorEl) return;
    const visor = document.createElement('div');
    visor.id = 'modal-visor-proyecto';
    visor.className = 'modal-overlay oculto';
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.setAttribute('aria-label', 'Galería de imágenes de Servicio Comunitario');
    visor.innerHTML = `
      <div class="visor-proyecto-wrap">
        <button type="button" id="btn-cerrar-visor-proyecto" class="btn-cerrar-visor-proyecto" aria-label="Cerrar imagen">&times;</button>
        <div class="visor-proyecto-contenido">
          <button type="button" id="btn-visor-proyecto-prev" class="btn-visor-proyecto-nav btn-visor-proyecto-nav--prev" aria-label="Imagen anterior">&lsaquo;</button>
          <img id="visor-proyecto-img" src="" alt="" class="visor-proyecto-img">
          <button type="button" id="btn-visor-proyecto-next" class="btn-visor-proyecto-nav btn-visor-proyecto-nav--next" aria-label="Siguiente imagen">&rsaquo;</button>
        </div>
        <div class="visor-proyecto-pie">
          <span id="visor-proyecto-titulo" class="visor-proyecto-titulo"></span>
          <span id="visor-proyecto-contador" class="visor-proyecto-contador"></span>
        </div>
      </div>
    `;
    document.body.appendChild(visor);
    this.visorEl = visor;
  },

  abrirVisor(indice) {
    const res = ModeloProyecto.obtenerImagen(indice);
    if (!res) return;

    this.asegurarVisor();
    ControladorProyecto.indiceActual = res.indice;

    const total = ModeloProyecto.imagenes.length;
    const imgEl = document.getElementById('visor-proyecto-img');
    const tituloEl = document.getElementById('visor-proyecto-titulo');
    const contadorEl = document.getElementById('visor-proyecto-contador');
    const btnPrev = document.getElementById('btn-visor-proyecto-prev');
    const btnNext = document.getElementById('btn-visor-proyecto-next');

    imgEl.src = res.item.src;
    imgEl.alt = res.item.pie;
    tituloEl.textContent = res.item.pie;
    contadorEl.textContent = `${res.indice + 1} / ${total}`;

    const ocultarFlechas = total <= 1;
    btnPrev.classList.toggle('oculto', ocultarFlechas);
    btnNext.classList.toggle('oculto', ocultarFlechas);

    this.visorEl.classList.remove('oculto');
    document.body.style.overflow = 'hidden';
  },

  cerrarVisor() {
    if (!this.visorEl) return;
    this.visorEl.classList.add('oculto');
    document.body.style.overflow = '';
  },

  renderizarTodo(datos) {
    if (!datos) return;
    ModeloProyecto.imagenes = [];
    this.renderizarIntroduccion(datos.introduccion);
    this.renderizarBloques(datos.bloques, datos.certificados);
    this.renderizarCierre(datos.cierre);
    this.asegurarVisor();
  }
};

/* ==========================================
   CONTROLADOR: Ampliar imágenes (Lightbox)
   ========================================== */
const ControladorProyecto = {
  indiceActual: 0,

  vincularEventos() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-visor-indice]');
      if (btn) {
        VistaProyecto.abrirVisor(Number(btn.dataset.visorIndice));
        return;
      }

      if (!VistaProyecto.visorEl || VistaProyecto.visorEl.classList.contains('oculto')) return;

      if (e.target.closest('#btn-cerrar-visor-proyecto') || e.target === VistaProyecto.visorEl) {
        VistaProyecto.cerrarVisor();
      } else if (e.target.closest('#btn-visor-proyecto-prev')) {
        VistaProyecto.abrirVisor(this.indiceActual - 1);
      } else if (e.target.closest('#btn-visor-proyecto-next')) {
        VistaProyecto.abrirVisor(this.indiceActual + 1);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!VistaProyecto.visorEl || VistaProyecto.visorEl.classList.contains('oculto')) return;

      if (e.key === 'Escape') {
        VistaProyecto.cerrarVisor();
      } else if (e.key === 'ArrowLeft') {
        VistaProyecto.abrirVisor(this.indiceActual - 1);
      } else if (e.key === 'ArrowRight') {
        VistaProyecto.abrirVisor(this.indiceActual + 1);
      }
    });
  },

  iniciar() {
    VistaProyecto.renderizarTodo(ModeloProyecto.obtenerDatos());
    this.vincularEventos();
  }
};

document.addEventListener('DOMContentLoaded', () => ControladorProyecto.iniciar());
