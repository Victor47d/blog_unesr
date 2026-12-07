/**
 * Blog UNESR - Núcleo Palo Verde
 * Módulo: Oficinas y Horarios de Atención (Modelo - Vista - Controlador)
 * Patrón Maestro-Detalle con información oficial del Núcleo Palo Verde
 */

'use strict';

/* ==========================================
   MODELO: Datos oficiales de oficinas
   ========================================== */
const ModeloOficinas = {
  oficinaActual: null,
  oficinas: typeof DATOS_OFICINAS !== 'undefined' ? DATOS_OFICINAS : [],

  obtenerTodas() {
    return [...this.oficinas];
  },

  obtenerPorId(id) {
    return this.oficinas.find(oficina => oficina.id === id) || null;
  }
};

/* ==========================================
   VISTA: Manipulación del DOM de Oficinas
   ========================================== */
const VistaOficinas = {
  elementos: {
    listaOficinas: document.getElementById('lista-oficinas'),
    panelDetalle: document.getElementById('panel-detalle-oficina'),
    detalleContenido: document.getElementById('detalle-oficina-contenido')
  },

  mostrarLista(oficinas) {
    const { listaOficinas, panelDetalle } = this.elementos;
    if (!listaOficinas || !panelDetalle) return;

    panelDetalle.classList.add('oculto');
    listaOficinas.classList.remove('oculto');

    listaOficinas.innerHTML = oficinas.map(oficina => {
      const tienePiso = Boolean(oficina.piso);
      const tieneHorario = Boolean(oficina.horario && oficina.horario.trim());

      return `
        <article class="oficina-card" data-id="${oficina.id}">
          <div class="oficina-card__cabecera">
            <h3 class="oficina-card__nombre">${oficina.nombre}</h3>
            ${tienePiso ? `<span class="badge-piso">${oficina.piso}</span>` : ''}
          </div>
          ${tieneHorario ? `
          <div class="oficina-card__cuerpo">
            <div class="oficina-card__horario-linea">
              <span class="oficina-card__horario-label">Horario:</span>
              <span class="oficina-card__horario-valor">${oficina.horario}</span>
            </div>
          </div>` : ''}
          <div class="oficina-card__footer">
            <button type="button" class="btn-oficina-accion" data-id="${oficina.id}">
              Consultar información &rarr;
            </button>
          </div>
        </article>
      `;
    }).join('');
  },

  renderizarSeccionLista(titulo, items) {
    if (!Array.isArray(items) || items.length === 0) return '';
    return `
      <div class="oficina-seccion-bloque">
        <h3 class="oficina-seccion-titulo">${titulo}</h3>
        <ul class="oficina-lista-viñetas">
          ${items.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `;
  },

  mostrarDetalle(oficina) {
    const { listaOficinas, panelDetalle, detalleContenido } = this.elementos;
    if (!listaOficinas || !panelDetalle || !detalleContenido) return;

    listaOficinas.classList.add('oculto');
    panelDetalle.classList.remove('oculto');

    const tienePiso = Boolean(oficina.piso);
    let htmlCuerpo = '';

    // Bloque de Contactos y Responsables
    if (oficina.responsables || oficina.correo || oficina.ubicacionDetalle) {
      htmlCuerpo += `
        <div class="oficina-contacto-bloque">
          ${oficina.ubicacionDetalle ? `<p class="contacto-item"><strong>Ubicación institucional:</strong> ${oficina.ubicacionDetalle}</p>` : ''}
          ${oficina.responsables ? `<p class="contacto-item"><strong>Responsables:</strong> ${oficina.responsables}</p>` : ''}
          ${oficina.correo ? `<p class="contacto-item"><strong>Correo de contacto:</strong> <a href="mailto:${oficina.correo}">${oficina.correo}</a></p>` : ''}
        </div>
      `;
    }

    // Cronograma diario (Control de Estudio / Pasantía)
    if (Array.isArray(oficina.cronogramaDias) && oficina.cronogramaDias.length > 0) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Cronograma de atención y trámites por día</h3>
          <div class="oficina-cronograma-filas">
            ${oficina.cronogramaDias.map(item => `
              <div class="oficina-cronograma-fila">
                <span class="cronograma-dia-badge">${item.dia}</span>
                <p class="cronograma-dia-desc">${item.detalle}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Funciones y trámites de atención (ej. Administración)
    if (Array.isArray(oficina.serviciosAtencion)) {
      htmlCuerpo += this.renderizarSeccionLista('Funciones y trámites de atención', oficina.serviciosAtencion);
    }

    // Conceptos de aranceles académicos de Pregrado y SEEA sin montos (Administración)
    if (Array.isArray(oficina.arancelesPregrado) && oficina.arancelesPregrado.length > 0) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Conceptos de aranceles académicos (Pregrado y SEEA)</h3>
          <p class="arancel-nota-previa">Listado de trámites sujetos a arancel o exoneración administrativa. Selecciona una categoría para ver los conceptos:</p>
          <div class="aranceles-acordeon-lista">
            ${oficina.arancelesPregrado.map((grupo, indice) => `
              <details class="arancel-grupo" ${indice === 0 ? 'open' : ''}>
                <summary class="arancel-grupo__titulo">${grupo.categoria} <span class="arancel-grupo__conteo">(${grupo.conceptos.length})</span></summary>
                <div class="arancel-grupo__cuerpo">
                  <ul class="oficina-lista-viñetas">
                    ${grupo.conceptos.map(concepto => `<li>${concepto}</li>`).join('')}
                  </ul>
                </div>
              </details>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Organización del expediente (ej. Acreditación)
    if (oficina.organizacionExpediente) {
      htmlCuerpo += `
        <div class="oficina-alerta-info">
          <strong>Organización del expediente de acreditación:</strong> ${oficina.organizacionExpediente}
        </div>
      `;
    }

    // Secciones de listas agrupadas (ej. Acreditación)
    if (Array.isArray(oficina.seccionesLista)) {
      htmlCuerpo += oficina.seccionesLista
        .map(seccion => this.renderizarSeccionLista(seccion.titulo, seccion.items))
        .join('');
    }

    // Pago móvil oficial (ej. Acreditación)
    if (oficina.pagoMovilInfo) {
      htmlCuerpo += `
        <div class="oficina-alerta-pago">
          <span class="alerta-pago__titulo">${oficina.pagoMovilInfo.titulo}</span>
          <p class="alerta-pago__cuenta">${oficina.pagoMovilInfo.cuenta}</p>
          <p class="alerta-pago__nota">${oficina.pagoMovilInfo.nota}</p>
        </div>
      `;
    }

    // Proceso o trámite oficial destacado (ej. Administración)
    if (oficina.proceso) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <div class="oficina-aviso-destacado">
            ${oficina.proceso.etiqueta ? `<span class="aviso-etiqueta">${oficina.proceso.etiqueta}</span>` : ''}
            <h3 class="aviso-titulo">${oficina.proceso.titulo}</h3>
            ${oficina.proceso.comunicado ? `<p class="aviso-comunicado">${oficina.proceso.comunicado}</p>` : ''}
          </div>

          ${Array.isArray(oficina.proceso.pasos) && oficina.proceso.pasos.length > 0 ? `
            <div class="oficina-subseccion-bloque">
              <h4 class="oficina-subseccion-titulo">${oficina.proceso.subtituloPasos || 'Pasos obligatorios:'}</h4>
              <ol class="oficina-lista-pasos">
                ${oficina.proceso.pasos.map(item => `
                  <li>
                    <div class="paso-contenido">
                      ${item.titulo ? `<strong>${item.titulo}:</strong> ` : ''}
                      <span>${item.detalle}</span>
                    </div>
                  </li>
                `).join('')}
              </ol>
            </div>
          ` : ''}

          ${oficina.proceso.nota ? `
            <div class="oficina-alerta-info">
              <strong>Nota:</strong> ${oficina.proceso.nota}
            </div>
          ` : ''}
        </div>
      `;
    }

    // Enlace directo al sistema (Control de Estudio / Administración, posicionado a la derecha)
    if (oficina.enlaceSistema) {
      htmlCuerpo += `
        <div class="oficina-enlace-sistema">
          <a href="${oficina.enlaceSistema.url}" target="_blank" rel="noopener noreferrer" class="btn-enlace-externo">
            ${oficina.enlaceSistema.texto}
          </a>
        </div>
      `;
    }

    // Pasos para inscribir servicio comunitario
    if (Array.isArray(oficina.pasosInscripcion)) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Pasos para inscribir servicio comunitario</h3>
          <ol class="oficina-lista-pasos">
            ${oficina.pasosInscripcion.map(item => `
              <li>
                <div class="paso-contenido">
                  <span>${item.paso}</span>
                  ${Array.isArray(item.subitems) ? `
                    <ul class="oficina-sublista-checks">
                      ${item.subitems.map(sub => `<li>${sub}</li>`).join('')}
                    </ul>
                  ` : ''}
                </div>
              </li>
            `).join('')}
          </ol>
        </div>
      `;
    }

    // Requisitos generales
    if (Array.isArray(oficina.requisitos)) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Requisitos</h3>
          <ul class="oficina-lista-viñetas">
            ${oficina.requisitos.map(req => `<li>${req}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    // Casos especiales (Por reconocimiento / Si eres TSU)
    if (Array.isArray(oficina.casosEspeciales)) {
      htmlCuerpo += `
        <div class="oficina-especiales-grid">
          ${oficina.casosEspeciales.map(caso => `
            <div class="oficina-caso-card">
              <h4 class="caso-card__titulo">${caso.titulo}</h4>
              <p class="caso-card__norma">${caso.norma}</p>
              <ul class="oficina-lista-viñetas">
                ${caso.requisitos.map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Requisitos para abrir expediente (Pasantías)
    if (Array.isArray(oficina.requisitosExpediente)) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Requisitos para abrir expediente</h3>
          <ul class="oficina-lista-viñetas">
            ${oficina.requisitosExpediente.map(req => `<li>${req}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    // Formalización (Pasantías)
    if (Array.isArray(oficina.formalizacion)) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Formalización de la pasantía</h3>
          <ul class="oficina-lista-viñetas">
            ${oficina.formalizacion.map(req => `<li>${req}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    // Oferta Académica (Postgrado)
    if (Array.isArray(oficina.ofertaAcademica)) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Oferta Académica de Postgrado</h3>
          <ul class="oficina-lista-viñetas">
            ${oficina.ofertaAcademica.map(prog => `<li><strong>${prog}</strong></li>`).join('')}
          </ul>
        </div>
      `;
    }

    // Aranceles · conceptos de pago (Postgrado)
    if (Array.isArray(oficina.arancelesConceptos) && oficina.arancelesConceptos.length > 0) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Aranceles · conceptos de pago</h3>
          <div class="tabla-responsive-wrap">
            <table class="tabla-oficina">
              <thead>
                <tr>
                  <th scope="col" class="th-concepto">Concepto</th>
                  <th scope="col" class="th-monto">Monto</th>
                  <th scope="col" class="th-aplicacion">Aplicación</th>
                </tr>
              </thead>
              <tbody>
                ${oficina.arancelesConceptos.map(item => `
                  <tr>
                    <td class="td-concepto"><strong>${item.concepto}</strong></td>
                    <td class="td-monto">${item.monto}</td>
                    <td class="td-aplicacion">${item.aplicacion}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // Total general del período por programa y cohorte (Postgrado)
    if (oficina.totalesCohorte && Array.isArray(oficina.totalesCohorte.filas)) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Total general del período por programa y cohorte</h3>
          <div class="tabla-responsive-wrap">
            <table class="tabla-oficina tabla-totales">
              <thead>
                <tr>
                  <th scope="col" class="th-programa">Programa</th>
                  ${oficina.totalesCohorte.columnas.map(col => `<th scope="col" class="text-center">${col}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${oficina.totalesCohorte.filas.map(fila => `
                  <tr>
                    <td class="td-programa">${fila.programa}</td>
                    ${fila.montos.map(monto => `
                      <td class="text-center ${monto !== '—' ? 'monto-activo' : 'monto-vacio'}">${monto}</td>
                    `).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // Notas oficiales sobre aranceles y asesorías (Postgrado)
    if (Array.isArray(oficina.notasAranceles) && oficina.notasAranceles.length > 0) {
      htmlCuerpo += `
        <div class="oficina-seccion-bloque">
          <h3 class="oficina-seccion-titulo">Notas importantes sobre pagos y suficiencia</h3>
          <ul class="oficina-lista-viñetas">
            ${oficina.notasAranceles.map(nota => `<li>${nota}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    // Datos bancarios oficiales
    if (oficina.datosBancarios) {
      htmlCuerpo += `
        <div class="oficina-alerta-info">
          <strong>Modalidad y cuenta bancaria oficial:</strong> ${oficina.datosBancarios}
        </div>
      `;
    }

    detalleContenido.innerHTML = `
      <button class="btn-volver" id="btn-volver-oficinas">&larr; Volver a oficinas</button>

      <div class="oficina-detalle-panel">
        <div class="oficina-detalle__cabecera">
          <div class="oficina-detalle__titulo-wrap">
            <h2 class="oficina-detalle__titulo">${oficina.nombre}</h2>
            ${tienePiso ? `<span class="badge-piso-grande">${oficina.piso}</span>` : ''}
          </div>
          ${oficina.horario && oficina.horario.trim() ? `
          <div class="oficina-detalle__horario-caja">
            <span class="horario-caja__label">Horario de atención general</span>
            <span class="horario-caja__valor">${oficina.horario}</span>
          </div>` : ''}
        </div>

        ${htmlCuerpo ? `
          <div class="oficina-detalle__cuerpo">
            ${htmlCuerpo}
          </div>
        ` : ''}
      </div>
    `;

    const barraFijaAltura = typeof Navegacion !== 'undefined' ? Navegacion.obtenerAlturaBarraFija() : 0;
    const posicionY = panelDetalle.getBoundingClientRect().top + window.pageYOffset - barraFijaAltura - 12;
    window.scrollTo({ top: Math.max(0, posicionY), behavior: 'smooth' });
  }
};

/* ==========================================
   CONTROLADOR: Gestión de eventos y flujo
   ========================================== */
const ControladorOficinas = {
  iniciar() {
    this.verLista();
    this.vincularEventos();
  },

  verLista() {
    ModeloOficinas.oficinaActual = null;
    const oficinas = ModeloOficinas.obtenerTodas();
    VistaOficinas.mostrarLista(oficinas);
  },

  verDetalle(id) {
    const oficina = ModeloOficinas.obtenerPorId(id);
    if (!oficina) return;
    ModeloOficinas.oficinaActual = oficina;
    VistaOficinas.mostrarDetalle(oficina);
  },

  vincularEventos() {
    const { listaOficinas, panelDetalle } = VistaOficinas.elementos;

    if (listaOficinas) {
      listaOficinas.addEventListener('click', (evento) => {
        const tarjeta = evento.target.closest('.oficina-card');
        if (!tarjeta) return;
        const idOficina = Number(tarjeta.dataset.id);
        this.verDetalle(idOficina);
      });
    }

    if (panelDetalle) {
      panelDetalle.addEventListener('click', (evento) => {
        const botonVolver = evento.target.closest('#btn-volver-oficinas');
        if (botonVolver) {
          this.verLista();
        }
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ControladorOficinas.iniciar();
});
