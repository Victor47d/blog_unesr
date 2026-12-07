/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Espacios del Núcleo (Modelo - Vista - Controlador)
 */

'use strict';

/* ==========================================
   MODELO: Niveles, espacios y vistas
   ========================================== */
const ModeloEspacios = {
  niveles: typeof DATOS_ESPACIOS !== 'undefined' ? DATOS_ESPACIOS : [],
  visorActual: {
    nivelIndex: -1,
    imgIndex: 0
  },

  obtenerTodos() {
    return [...this.niveles];
  },

  normalizarItem(item, descripcionComun) {
    if (typeof item === 'string') {
      return { nombre: item, descripcion: descripcionComun || '' };
    }
    return {
      nombre: item.nombre || '',
      descripcion: item.descripcion || descripcionComun || ''
    };
  },

  obtenerImagenesNivel(nivelIndex) {
    const nivel = this.niveles[nivelIndex];
    return nivel && Array.isArray(nivel.imagenes) ? nivel.imagenes : [];
  }
};

/* ==========================================
   VISTA: Acordeones, galería, tooltip y visor
   ========================================== */
const VistaEspacios = {
  contenedor: document.getElementById('lista-niveles'),
  tooltipEl: null,
  chipActivo: null,
  visorEl: null,

  obtenerClaseChip(tipo) {
    if (tipo === 'oficina') return 'espacio-chip espacio-chip--oficina';
    if (tipo === 'servicio') return 'espacio-chip espacio-chip--servicio';
    return 'espacio-chip';
  },

  escaparAtributo(texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },

  obtenerClaseGrupoChips(tipo) {
    if (tipo === 'oficina' || tipo === 'servicio') {
      return 'espacios-chips espacios-chips--destacados';
    }
    return 'espacios-chips espacios-chips--ambientes';
  },

  obtenerResumenNivel(nivel) {
    const totalEspacios = Array.isArray(nivel.grupos)
      ? nivel.grupos.reduce((acc, g) => acc + (Array.isArray(g.items) ? g.items.length : 0), 0)
      : 0;
    const totalFotos = Array.isArray(nivel.imagenes) ? nivel.imagenes.length : 0;
    const partes = [];
    if (totalEspacios > 0) partes.push(`${totalEspacios} espacios`);
    if (totalFotos > 0) partes.push(`${totalFotos} ${totalFotos === 1 ? 'foto' : 'fotos'}`);
    return partes.join(' · ');
  },

  renderizar(niveles) {
    if (!this.contenedor || !niveles.length) return;

    this.contenedor.innerHTML = niveles.map((nivel, nivelIndex) => `
      <details class="dropdown-nivel" name="piso-acordeon"${nivel.abierto ? ' open' : ''}>
        <summary>
          <span class="dropdown-nivel__titulo">${nivel.nivel}</span>
          <span class="dropdown-nivel__meta">
            <span class="dropdown-nivel__conteo">${this.obtenerResumenNivel(nivel)}</span>
            <svg class="dropdown-nivel__flecha" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        </summary>
        <div class="dropdown-nivel__contenido">
          ${nivel.grupos.map(grupo => this.renderizarGrupo(grupo)).join('')}
          ${this.renderizarGaleria(nivel, nivelIndex)}
        </div>
      </details>
    `).join('');

    this.asegurarTooltip();
    this.asegurarVisor();
  },

  renderizarGrupo(grupo) {
    const clase = this.obtenerClaseChip(grupo.tipo);
    const claseGrupo = this.obtenerClaseGrupoChips(grupo.tipo);
    const esDestacado = grupo.tipo === 'oficina' || grupo.tipo === 'servicio';

    const chipsHtml = grupo.items.map(rawItem => {
      const item = ModeloEspacios.normalizarItem(rawItem, grupo.descripcionComun);
      const tooltipAttr = item.descripcion
        ? ` data-tooltip="${this.escaparAtributo(item.descripcion)}"`
        : '';
      const indicadorHtml = esDestacado
        ? `<span class="espacio-chip__info" aria-hidden="true">i</span>`
        : '';
      return `<button type="button" class="${clase}"${tooltipAttr}><span class="espacio-chip__texto">${item.nombre}</span>${indicadorHtml}</button>`;
    }).join('');

    return `
      <div class="nivel-grupo">
        <strong class="nivel-grupo__titulo">${grupo.titulo}</strong>
        <div class="${claseGrupo}">${chipsHtml}</div>
      </div>
    `;
  },

  renderizarGaleria(nivel, nivelIndex) {
    if (!Array.isArray(nivel.imagenes) || nivel.imagenes.length === 0) return '';

    return `
      <div class="nivel-grupo">
        <strong class="nivel-grupo__titulo">Imágenes del nivel (${nivel.imagenes.length}):</strong>
        <div class="espacios-galeria">
          ${nivel.imagenes.map((img, imgIndex) => `
            <button type="button" class="espacio-foto-card" data-nivel-index="${nivelIndex}" data-img-index="${imgIndex}" aria-label="Ampliar ${this.escaparAtributo(img.titulo || nivel.nivel)}">
              <div class="espacio-foto-card__marco">
                <img src="${img.src}" alt="${this.escaparAtributo(img.titulo || nivel.nivel)}" class="espacio-foto-card__img" loading="lazy" decoding="async">
                <span class="espacio-foto-card__zoom" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <polyline points="9 21 3 21 3 15"></polyline>
                    <line x1="21" y1="3" x2="14" y2="10"></line>
                    <line x1="3" y1="21" x2="10" y2="14"></line>
                  </svg>
                </span>
              </div>
              <span class="espacio-foto-card__titulo">${img.titulo || `Vista ${imgIndex + 1}`}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  },

  asegurarTooltip() {
    if (this.tooltipEl) return;
    const tooltip = document.createElement('div');
    tooltip.id = 'espacio-tooltip';
    tooltip.className = 'espacio-tooltip oculto';
    tooltip.setAttribute('role', 'tooltip');
    document.body.appendChild(tooltip);
    this.tooltipEl = tooltip;
  },

  mostrarTooltip(chip) {
    if (!chip || !chip.dataset.tooltip) return;
    this.asegurarTooltip();

    if (this.chipActivo && this.chipActivo !== chip) {
      this.chipActivo.classList.remove('activo');
    }
    this.chipActivo = chip;
    chip.classList.add('activo');

    this.tooltipEl.textContent = chip.dataset.tooltip;
    this.tooltipEl.classList.remove('oculto', 'espacio-tooltip--abajo');

    const rectChip = chip.getBoundingClientRect();
    const rectTip = this.tooltipEl.getBoundingClientRect();
    const margenViewport = 10;
    const separacion = 10;

    // Respetar altura de la barra fija superior para no solapar
    const limiteSuperior = (typeof Navegacion !== 'undefined' ? Navegacion.obtenerAlturaBarraFija() : 0) + 8;

    let top = rectChip.top - rectTip.height - separacion;
    let abajo = false;

    if (top < limiteSuperior) {
      top = rectChip.bottom + separacion;
      abajo = true;
    }

    const centroChip = rectChip.left + rectChip.width / 2;
    let left = centroChip - rectTip.width / 2;
    left = Math.max(margenViewport, Math.min(left, window.innerWidth - rectTip.width - margenViewport));

    const flechaLeft = Math.max(12, Math.min(centroChip - left, rectTip.width - 12));

    this.tooltipEl.classList.toggle('espacio-tooltip--abajo', abajo);
    this.tooltipEl.style.top = `${Math.round(top)}px`;
    this.tooltipEl.style.left = `${Math.round(left)}px`;
    this.tooltipEl.style.setProperty('--tooltip-arrow-left', `${Math.round(flechaLeft)}px`);
  },

  ocultarTooltip() {
    if (this.chipActivo) {
      this.chipActivo.classList.remove('activo');
      this.chipActivo = null;
    }
    if (this.tooltipEl) {
      this.tooltipEl.classList.add('oculto');
    }
  },

  asegurarVisor() {
    if (this.visorEl) return;
    const visor = document.createElement('div');
    visor.id = 'modal-visor-espacio';
    visor.className = 'modal-overlay oculto';
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.setAttribute('aria-label', 'Galería de imágenes del nivel');
    visor.innerHTML = `
      <div class="visor-espacio-wrap">
        <button type="button" id="btn-cerrar-visor-espacio" class="btn-cerrar-visor-espacio" aria-label="Cerrar imagen">&times;</button>
        <div class="visor-espacio-contenido">
          <button type="button" id="btn-visor-prev" class="btn-visor-nav btn-visor-nav--prev" aria-label="Imagen anterior">&lsaquo;</button>
          <img id="visor-espacio-img" src="" alt="" class="visor-espacio-img">
          <button type="button" id="btn-visor-next" class="btn-visor-nav btn-visor-nav--next" aria-label="Siguiente imagen">&rsaquo;</button>
        </div>
        <div class="visor-espacio-pie">
          <span id="visor-espacio-titulo" class="visor-espacio-titulo"></span>
          <span id="visor-espacio-contador" class="visor-espacio-contador"></span>
        </div>
      </div>
    `;
    document.body.appendChild(visor);
    this.visorEl = visor;
  },

  abrirVisor(nivelIndex, imgIndex) {
    const imagenes = ModeloEspacios.obtenerImagenesNivel(nivelIndex);
    if (!imagenes.length) return;

    this.asegurarVisor();
    const indiceSeguro = (imgIndex + imagenes.length) % imagenes.length;
    ModeloEspacios.visorActual = { nivelIndex, imgIndex: indiceSeguro };

    const nivel = ModeloEspacios.niveles[nivelIndex];
    const foto = imagenes[indiceSeguro];

    const imgEl = document.getElementById('visor-espacio-img');
    const tituloEl = document.getElementById('visor-espacio-titulo');
    const contadorEl = document.getElementById('visor-espacio-contador');
    const btnPrev = document.getElementById('btn-visor-prev');
    const btnNext = document.getElementById('btn-visor-next');

    imgEl.src = foto.src;
    imgEl.alt = foto.titulo || nivel.nivel;
    tituloEl.textContent = `${nivel.nivel} — ${foto.titulo || `Vista ${indiceSeguro + 1}`}`;
    contadorEl.textContent = `${indiceSeguro + 1} / ${imagenes.length}`;

    const ocultarFlechas = imagenes.length <= 1;
    btnPrev.classList.toggle('oculto', ocultarFlechas);
    btnNext.classList.toggle('oculto', ocultarFlechas);

    this.visorEl.classList.remove('oculto');
    document.body.style.overflow = 'hidden';
  },

  cerrarVisor() {
    if (!this.visorEl) return;
    this.visorEl.classList.add('oculto');
    document.body.style.overflow = '';
  }
};

/* ==========================================
   CONTROLADOR: Eventos de acordeón, tooltips y visor
   ========================================== */
const ControladorEspacios = {
  esToqueReciente: false,

  iniciar() {
    VistaEspacios.renderizar(ModeloEspacios.obtenerTodos());
    this.configurarAcordeonExclusivo();
    this.vincularEventosTooltips();
    this.vincularEventosVisor();
  },

  configurarAcordeonExclusivo() {
    const acordeones = document.querySelectorAll('.dropdown-nivel');
    if (!acordeones.length) return;

    acordeones.forEach(acordeonActual => {
      acordeonActual.addEventListener('toggle', () => {
        VistaEspacios.ocultarTooltip();
        if (!acordeonActual.open) return;

        acordeones.forEach(otroAcordeon => {
          if (otroAcordeon !== acordeonActual) {
            otroAcordeon.open = false;
          }
        });
      });
    });
  },

  vincularEventosTooltips() {
    const contenedor = VistaEspacios.contenedor;
    if (!contenedor) return;

    // Detectar interacción táctil para evitar doble disparo con hover emulado
    contenedor.addEventListener('touchstart', () => {
      this.esToqueReciente = true;
      setTimeout(() => { this.esToqueReciente = false; }, 500);
    }, { passive: true });

    // Hover en escritorio
    contenedor.addEventListener('mouseover', (e) => {
      if (this.esToqueReciente) return;
      const chip = e.target.closest('.espacio-chip[data-tooltip]');
      if (chip) VistaEspacios.mostrarTooltip(chip);
    });

    contenedor.addEventListener('mouseout', (e) => {
      if (this.esToqueReciente) return;
      const chip = e.target.closest('.espacio-chip[data-tooltip]');
      if (!chip) return;
      const haciaOtro = e.relatedTarget && chip.contains(e.relatedTarget);
      if (!haciaOtro) VistaEspacios.ocultarTooltip();
    });

    // Navegación accesible por teclado (ignorar foco generado por toque táctil)
    contenedor.addEventListener('focusin', (e) => {
      if (this.esToqueReciente) return;
      const chip = e.target.closest('.espacio-chip[data-tooltip]');
      if (chip) VistaEspacios.mostrarTooltip(chip);
    });

    contenedor.addEventListener('focusout', () => {
      if (this.esToqueReciente) return;
      VistaEspacios.ocultarTooltip();
    });

    // Toque en móvil o clic directo
    document.addEventListener('click', (e) => {
      const chip = e.target.closest('.espacio-chip[data-tooltip]');
      if (!chip) {
        VistaEspacios.ocultarTooltip();
        return;
      }

      if (this.esToqueReciente || window.matchMedia('(hover: none)').matches) {
        if (VistaEspacios.chipActivo === chip) {
          VistaEspacios.ocultarTooltip();
        } else {
          VistaEspacios.mostrarTooltip(chip);
        }
      }
    });

    // Ocultar al hacer scroll o cambiar tamaño para no desalinear el tooltip
    window.addEventListener('scroll', () => VistaEspacios.ocultarTooltip(), { passive: true });
    window.addEventListener('resize', () => VistaEspacios.ocultarTooltip(), { passive: true });
  },

  vincularEventosVisor() {
    const contenedor = VistaEspacios.contenedor;
    if (contenedor) {
      contenedor.addEventListener('click', (e) => {
        const tarjeta = e.target.closest('.espacio-foto-card');
        if (!tarjeta) return;
        const nivelIndex = Number(tarjeta.dataset.nivelIndex);
        const imgIndex = Number(tarjeta.dataset.imgIndex);
        VistaEspacios.ocultarTooltip();
        VistaEspacios.abrirVisor(nivelIndex, imgIndex);
      });
    }

    document.addEventListener('click', (e) => {
      if (!VistaEspacios.visorEl || VistaEspacios.visorEl.classList.contains('oculto')) return;

      if (e.target.closest('#btn-cerrar-visor-espacio') || e.target === VistaEspacios.visorEl) {
        VistaEspacios.cerrarVisor();
      } else if (e.target.closest('#btn-visor-prev')) {
        const { nivelIndex, imgIndex } = ModeloEspacios.visorActual;
        VistaEspacios.abrirVisor(nivelIndex, imgIndex - 1);
      } else if (e.target.closest('#btn-visor-next')) {
        const { nivelIndex, imgIndex } = ModeloEspacios.visorActual;
        VistaEspacios.abrirVisor(nivelIndex, imgIndex + 1);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        VistaEspacios.ocultarTooltip();
        VistaEspacios.cerrarVisor();
        return;
      }

      if (!VistaEspacios.visorEl || VistaEspacios.visorEl.classList.contains('oculto')) return;
      const { nivelIndex, imgIndex } = ModeloEspacios.visorActual;

      if (e.key === 'ArrowLeft') {
        VistaEspacios.abrirVisor(nivelIndex, imgIndex - 1);
      } else if (e.key === 'ArrowRight') {
        VistaEspacios.abrirVisor(nivelIndex, imgIndex + 1);
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => ControladorEspacios.iniciar());
