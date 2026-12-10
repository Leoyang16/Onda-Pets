// Navegación, sesión PHP, carrito local, citas médicas, carnet digital y catálogo MXN.
const $ = s => document.querySelector(s);
const main = $('#contenido');
const modal = $('#modal');

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const heading = (label, title, desc) => `<div class="eyebrow">${label}</div><h1>${title}</h1><p>${desc}</p>`;
const field = (name, type = 'text', full = false, value = '', labelText = name) =>
  `<label class="${full ? 'full' : ''}">${esc(labelText)}<input name="${esc(name)}" type="${type}" value="${esc(value)}"></label>`;

const ICONS = {
  carnet: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
  consulta: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z"/><path d="M12 9v4M10 11h4"/></svg>`,
  productos: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><circle cx="12" cy="16.5" r=".7" fill="currentColor"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L21 7H6"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-7.5-10.6A4.3 4.3 0 0 1 12 6.8a4.3 4.3 0 0 1 7.5 3.1c0 5.9-7.5 10.6-7.5 10.6z"/></svg>`
};

// Datos de la clínica: sustituir los valores vacíos por información real.
const clinica = {
  telefono: '55 4123 8910',
  whatsapp: '55 4123 8910',
  correo: 'citas@ondapets.mx',
  direccion: 'Av. Álvaro Obregón 185, Roma Norte',
  horario: 'Lun a Sáb · 9:00 a 20:00 hrs'
};

// Horarios disponibles para el selector de cita.
const HORARIOS_DISPONIBLES = [
  'Hoy · 13:15 hrs · Dra. Sofía Méndez',
  'Hoy · 16:30 hrs · Dr. Andrés Navarro',
  'Hoy · 18:00 hrs · Dra. Valeria Ruiz',
  'Mañana · 09:30 hrs · Dra. Sofía Méndez',
  'Mañana · 11:00 hrs · Dr. Andrés Navarro',
  'Mañana · 17:15 hrs · Dra. Valeria Ruiz'
];

// Agenda clínica de referencia para la sección "Citas médicas actuales".
const citasActuales = [
  {
    hora: '09:30',
    mascota: 'Luna',
    raza: 'Golden Retriever',
    iniciales: 'LU',
    avatarBg: '#DFF0DE',
    propietario: 'Mariana Torres',
    motivo: 'Control de vacunación anual',
    veterinario: 'Dra. Sofía Méndez',
    estado: 'Completada'
  },
  {
    hora: '10:15',
    mascota: 'Milo',
    raza: 'Gato Siamés',
    iniciales: 'MI',
    avatarBg: '#FCECC9',
    propietario: 'Carlos Herrera',
    motivo: 'Revisión dermatológica',
    veterinario: 'Dr. Andrés Navarro',
    estado: 'En consulta'
  },
  {
    hora: '10:45',
    mascota: 'Kira',
    raza: 'Border Collie',
    iniciales: 'KI',
    avatarBg: '#E3EDE1',
    propietario: 'Elena Ramírez',
    motivo: 'Chequeo preventivo y desparasitación',
    veterinario: 'Dra. Sofía Méndez',
    estado: 'En consulta'
  },
  {
    hora: '11:10',
    mascota: 'Rocky',
    raza: 'Bulldog Francés',
    iniciales: 'RO',
    avatarBg: '#F4E3D7',
    propietario: 'Diego Morales',
    motivo: 'Control respiratorio y oído',
    veterinario: 'Dra. Valeria Ruiz',
    estado: 'En sala de espera'
  },
  {
    hora: '11:30',
    mascota: 'Nala',
    raza: 'Gato Europeo Común',
    iniciales: 'NA',
    avatarBg: '#E8E6DC',
    propietario: 'Lucía Paredes',
    motivo: 'Retiro de puntos postoperatorios',
    veterinario: 'Dr. Andrés Navarro',
    estado: 'En sala de espera'
  },
  {
    hora: '12:00',
    mascota: 'Toby',
    raza: 'Beagle',
    iniciales: 'TO',
    avatarBg: '#ECECE8',
    propietario: 'Javier Ortega',
    motivo: 'Limpieza dental y valoración',
    veterinario: 'Dra. Valeria Ruiz',
    estado: 'Confirmada'
  },
  {
    hora: '12:40',
    mascota: 'Coco',
    raza: 'Caniche Toy',
    iniciales: 'CO',
    avatarBg: '#EFECE2',
    propietario: 'Paula Jiménez',
    motivo: 'Primera vacuna cachorro',
    veterinario: 'Dra. Sofía Méndez',
    estado: 'Confirmada'
  }
];

// Datos precargados de ejemplo para el Carnet Veterinario Digital.
const CARNET_EJEMPLO = {
  Número: 'OP-2026-0148',
  Nombre: 'Max',
  Especie: 'Perro',
  Raza: 'Golden Retriever',
  'Fecha de nacimiento': '2022-04-14',
  Sexo: 'Macho',
  'Microchip / identificación': '981098107654321',
  'Nombre y apellidos': 'Laura Mendoza García',
  Teléfono: '55 4123 8910',
  'Correo electrónico': 'laura.mendoza@ondapets.mx',
  Dirección: 'Calle Colima 124, Roma Norte',
  foto: '',
  v00: 'Polivalente (DHPPI-L)',
  v01: '2025-11-10',
  v02: '2026-11-10',
  v03: 'LT-4820A',
  v04: 'Dra. Sofía Méndez',
  v10: 'Tos de las perreras (KC)',
  v11: '2026-02-18',
  v12: '2027-02-18',
  v13: 'KC-9104B',
  v14: 'Dr. Andrés Navarro',
  v20: 'Antirrábica anual',
  v21: '2025-12-14',
  v22: '2026-12-14',
  v23: 'RB-7731C',
  v24: 'Dra. Sofía Méndez'
};

let citaFilter = 'Todas';
let citaQuery = '';
let presetMotivo = '';

function statusClass(estado) {
  if (estado === 'En consulta') return 'status-consulta';
  if (estado === 'En sala de espera') return 'status-espera';
  if (estado === 'Confirmada') return 'status-confirmada';
  return 'status-completada';
}

function matchesCitaFilter(c) {
  if (citaFilter === 'En consulta') return c.estado === 'En consulta';
  if (citaFilter === 'En espera') return c.estado === 'En sala de espera';
  if (citaFilter === 'Completadas') return c.estado === 'Completada';
  return true;
}

function renderCitasRows() {
  const tbody = $('#citasBody');
  const summary = $('#citasSummary');
  if (!tbody) return;
  const q = citaQuery.trim().toLowerCase();
  const rows = citasActuales.filter(c => {
    if (!matchesCitaFilter(c)) return false;
    if (!q) return true;
    return [c.hora, c.mascota, c.raza, c.propietario, c.motivo, c.veterinario, c.estado]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  tbody.innerHTML = rows.map(c => `
    <tr>
      <td class="hora-cell">${esc(c.hora)}</td>
      <td>
        <div class="pet-cell">
          <span class="pet-avatar" style="background:${esc(c.avatarBg)}">${esc(c.iniciales)}</span>
          <div class="pet-meta">
            <strong>${esc(c.mascota)}</strong>
            <span>${esc(c.raza)}</span>
          </div>
        </div>
      </td>
      <td>${esc(c.propietario)}</td>
      <td>${esc(c.motivo)}</td>
      <td>${esc(c.veterinario)}</td>
      <td><span class="status-badge ${statusClass(c.estado)}">${esc(c.estado)}</span></td>
    </tr>
  `).join('') || `
    <tr>
      <td colspan="6" style="text-align:center;padding:28px;color:var(--texto-suave);">
        No hay citas que coincidan con tu búsqueda o filtro actual.
      </td>
    </tr>
  `;

  if (summary) {
    summary.textContent = `Mostrando ${rows.length} de ${citasActuales.length} citas del día`;
  }
}

function setCitaFilter(filter) {
  citaFilter = filter;
  document.querySelectorAll('.filter-pills .pill').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.filter === filter);
  });
  renderCitasRows();
}

function goAgendarCita() {
  presetMotivo = 'Consulta general';
  go('contacto');
}

function goVerCarnet() {
  if (user() && pets().length) go('mascotas');
  else go('carnet');
}

function inicio(scrollToCitas = false) {
  const enConsulta = citasActuales.filter(c => c.estado === 'En consulta').length;
  const enEspera = citasActuales.filter(c => c.estado === 'En sala de espera').length;
  const confirmadas = citasActuales.filter(c => c.estado === 'Confirmada').length;

  main.innerHTML = `
    <section class="hero">
      <div>
        <span class="hero-badge">Clínica veterinaria integral</span>
        <h1>Cuidamos a quienes más quieres con calma y cercanía</h1>
        <p class="hero-sub">
          Agenda tu próxima consulta, mantén al día el carnet digital de vacunación de tu mascota y sigue el estado de atención clínica en tiempo real.
        </p>
        <div class="hero-actions">
          <button type="button" class="btn-primary" onclick="goAgendarCita()">Agendar cita ahora</button>
          <button type="button" class="btn-secondary" onclick="goVerCarnet()">Ver mi carnet</button>
        </div>
      </div>
      <aside class="hero-card" aria-label="Resumen de actividad clínica">
        <h3>Actividad de la clínica hoy</h3>
        <div class="hero-metrics">
          <div class="hero-metric">
            <span>Pacientes en consulta</span>
            <strong>${enConsulta}</strong>
          </div>
          <div class="hero-metric">
            <span>En sala de espera</span>
            <strong>${enEspera}</strong>
          </div>
          <div class="hero-metric">
            <span>Citas confirmadas</span>
            <strong>${confirmadas}</strong>
          </div>
        </div>
      </aside>
    </section>

    <section class="services-section" aria-label="Servicios principales">
      <div class="grid three">
        <a class="tile" href="#carnet">
          <span class="symbol" aria-hidden="true">${ICONS.carnet}</span>
          <h3>Carnet digital</h3>
          <p>Conserva los datos médicos de tu mascota, su microchip y el historial completo de vacunas y próximas dosis.</p>
          <span class="tile-cta">Abrir carnet →</span>
        </a>
        <a class="tile" href="#contacto" onclick="presetMotivo='Consulta general'">
          <span class="symbol" aria-hidden="true">${ICONS.consulta}</span>
          <h3>Atención veterinaria</h3>
          <p>Solicita consultas preventivas, revisiones dermatológicas, vacunación y seguimiento clínico personalizado.</p>
          <span class="tile-cta">Solicitar cita →</span>
        </a>
        <a class="tile" href="#productos">
          <span class="symbol" aria-hidden="true">${ICONS.productos}</span>
          <h3>Productos seleccionados</h3>
          <p>Explora alimentos, higiene, juguetes y accesorios elegidos por nuestro equipo para cada etapa de su vida.</p>
          <span class="tile-cta">Ver productos →</span>
        </a>
      </div>
    </section>

    <section class="live-section" id="citas-actuales" aria-labelledby="titulo-citas">
      <div class="live-head">
        <div>
          <span class="eyebrow">Tablero clínico</span>
          <h2 id="titulo-citas" style="margin-top:4px;">Citas médicas actuales</h2>
          <p class="live-subtitle">Consulta el orden de atención de pacientes en clínica y sala de espera.</p>
        </div>
        <div class="live-indicator" role="status" aria-live="polite">
          <span class="live-dot" aria-hidden="true"></span>
          <span>En tiempo real · Actualizado hace 1 min</span>
        </div>
      </div>

      <div class="live-controls">
        <div class="search-box">
          ${ICONS.search}
          <input id="citaSearch" type="search" value="${esc(citaQuery)}" placeholder="Buscar mascota, propietario, motivo o veterinario..." aria-label="Buscar citas médicas actuales">
        </div>
        <div class="filter-pills" role="group" aria-label="Filtrar citas por estado">
          ${['Todas', 'En consulta', 'En espera', 'Completadas'].map(f => `
            <button type="button" class="pill ${citaFilter === f ? 'selected' : ''}" data-filter="${esc(f)}" onclick="setCitaFilter('${esc(f)}')">${esc(f)}</button>
          `).join('')}
        </div>
      </div>

      <div class="table-card">
        <div class="tablewrap">
          <table>
            <thead>
              <tr>
                <th>Hora</th>
                <th>Mascota</th>
                <th>Propietario</th>
                <th>Motivo de consulta</th>
                <th>Veterinario</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody id="citasBody"></tbody>
          </table>
        </div>
        <div class="table-footer">
          <span id="citasSummary"></span>
          <span>Horario sujeto a urgencias médicas</span>
        </div>
      </div>
    </section>
  `;

  $('#citaSearch').oninput = e => {
    citaQuery = e.target.value;
    renderCitasRows();
  };
  renderCitasRows();

  if (scrollToCitas) {
    requestAnimationFrame(() => {
      $('#citas-actuales')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function contacto() {
  const motivoInicial = presetMotivo || 'Consulta general';
  presetMotivo = '';

  main.innerHTML =
    heading(
      'CITAS Y CONTACTO',
      'Agenda tu cita veterinaria',
      'Completa los datos del propietario y de tu mascota para reservar un horario disponible con nuestro equipo clínico.'
    ) +
    `<form id="contact" class="booking-card">
      <div class="booking-grid">
        <section>
          <h2 class="booking-col-title">Datos del propietario</h2>
          <div class="fields">
            <label class="full">Nombre completo
              <input name="Nombre completo" required maxlength="120" autocomplete="name" placeholder="Ej. Mariana Torres López" value="${esc(user()?.name || '')}">
            </label>
            <label>Teléfono
              <input name="Teléfono" type="tel" required maxlength="30" autocomplete="tel" placeholder="Ej. 55 4123 8910">
            </label>
            <label>Correo electrónico
              <input name="Correo electrónico" type="email" required maxlength="180" autocomplete="email" placeholder="Ej. mariana@correo.com" value="${esc(user()?.email || '')}">
            </label>
            <label class="full">Ciudad
              <input name="Ciudad" required maxlength="80" placeholder="Ej. Ciudad de México">
            </label>
          </div>
        </section>

        <section>
          <h2 class="booking-col-title">Datos de la mascota y cita</h2>
          <div class="fields">
            <label>Nombre de la mascota
              <input name="Nombre de la mascota" required maxlength="80" placeholder="Ej. Max">
            </label>
            <label>Especie
              <select name="Especie" required>
                <option value="Perro">Perro</option>
                <option value="Gato">Gato</option>
                <option value="Ave">Ave</option>
                <option value="Conejo">Conejo / Pequeño mamífero</option>
                <option value="Otra">Otra</option>
              </select>
            </label>
            <label>Motivo de consulta
              <select name="Motivo de consulta" id="motivoCita" required>
                ${['Consulta general', 'Vacunación', 'Estética', 'Urgencia']
                  .map(o => `<option ${motivoInicial === o ? 'selected' : ''}>${o}</option>`)
                  .join('')}
              </select>
            </label>
            <label>Fecha y hora disponible
              <select name="Fecha y hora disponible" id="horarioCita" required>
                ${HORARIOS_DISPONIBLES.map(h => `<option value="${esc(h)}">${esc(h)}</option>`).join('')}
              </select>
            </label>
            <label class="full">Notas adicionales
              <textarea name="Notas adicionales" maxlength="2000" placeholder="Comparte síntomas, edad aproximada o indicaciones especiales para el veterinario..."></textarea>
            </label>
          </div>
        </section>
      </div>

      <div class="booking-footer">
        <div class="availability-summary" id="availabilitySummary">
          <strong>Disponibilidad confirmada · ${esc(HORARIOS_DISPONIBLES[0])}</strong>
          <span>Motivo: ${esc(motivoInicial)} · Tiempo estimado de consulta: 30 min · ${HORARIOS_DISPONIBLES.length} horarios disponibles hoy y mañana.</span>
        </div>
        <button type="submit" class="booking-submit">Confirmar y agendar cita</button>
      </div>
      <p id="status" role="status" aria-live="polite" style="margin:14px 0 0;font-weight:600;"></p>
    </form>

    <div class="booking-contact-strip" aria-label="Información de contacto de la clínica">
      <div class="booking-contact-item"><small>Teléfono</small><span>${esc(clinica.telefono)}</span></div>
      <div class="booking-contact-item"><small>Correo</small><span>${esc(clinica.correo)}</span></div>
      <div class="booking-contact-item"><small>Ubicación</small><span>${esc(clinica.direccion)}</span></div>
      <div class="booking-contact-item"><small>Horario</small><span>${esc(clinica.horario)}</span></div>
    </div>`;

  const updateSummary = () => {
    const horario = $('#horarioCita')?.value || HORARIOS_DISPONIBLES[0];
    const motivo = $('#motivoCita')?.value || 'Consulta general';
    const box = $('#availabilitySummary');
    if (box) {
      box.innerHTML = `
        <strong>Disponibilidad confirmada · ${esc(horario)}</strong>
        <span>Motivo: ${esc(motivo)} · Tiempo estimado: ${motivo === 'Estética' ? '60 min' : motivo === 'Urgencia' ? 'Atención prioritaria' : '30 min'} · ${HORARIOS_DISPONIBLES.length} espacios abiertos.</span>
      `;
    }
  };
  $('#horarioCita').onchange = updateSummary;
  $('#motivoCita').onchange = updateSummary;

  $('#contact').onsubmit = async e => {
    e.preventDefault();
    const form = e.target;
    const status = $('#status');
    const btn = form.querySelector('button[type="submit"]');
    const d = Object.fromEntries(new FormData(form));
    if (!d['Nombre completo'].trim() || !d['Teléfono'].trim() || !d['Nombre de la mascota'].trim()) {
      status.textContent = 'Completa los campos requeridos para agendar tu cita.';
      return;
    }
    btn.disabled = true;
    status.textContent = 'Registrando cita…';
    try {
      await sync('contact', d);
      const partes = String(d['Fecha y hora disponible'] || '').split('·').map(s => s.trim());
      const hora = (partes[1] || '13:15').replace(' hrs', '');
      const vet = partes[2] || 'Dra. Sofía Méndez';
      const mascota = d['Nombre de la mascota'].trim();
      citasActuales.push({
        hora,
        mascota,
        raza: d.Especie || 'Mascota',
        iniciales: mascota.slice(0, 2).toUpperCase(),
        avatarBg: '#DFF0DE',
        propietario: d['Nombre completo'].trim(),
        motivo: d['Motivo de consulta'],
        veterinario: vet,
        estado: 'Confirmada'
      });
      status.textContent = `Cita registrada para ${mascota} (${d['Fecha y hora disponible']}).`;
      toast('Cita agendada correctamente');
      form.reset();
      updateSummary();
    } catch (err) {
      status.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  };
}

function getVaccineRows(d) {
  let maxIndex = 2;
  for (const key of Object.keys(d)) {
    const m = /^v(\d+)[0-4]$/.exec(key);
    if (m) maxIndex = Math.max(maxIndex, Number(m[1]));
  }
  const rows = [];
  for (let i = 0; i <= maxIndex; i++) {
    rows.push([
      d['v' + i + '0'] || '',
      d['v' + i + '1'] || '',
      d['v' + i + '2'] || '',
      d['v' + i + '3'] || '',
      d['v' + i + '4'] || ''
    ]);
  }
  return rows;
}

function descargarCarnetPDF() {
  window.print();
}

function carnet() {
  const savedDemo = read('carnet_demo', null);
  const currentPet = user() ? (petIndex >= 0 ? pets()[petIndex] : pets()[0]) : savedDemo;
  const d = currentPet
    ? { ...CARNET_EJEMPLO, ...currentPet }
    : {
        ...CARNET_EJEMPLO,
        ...(user() ? { 'Nombre y apellidos': user().name, 'Correo electrónico': user().email } : {})
      };

  const vaccineRows = getVaccineRows(d);
  let nextVaccineIndex = vaccineRows.length;
  const photoSrc = d.foto || 'golden-retriever.svg';

  main.innerHTML = `
    <div class="carnet-header">
      <div>
        <span class="eyebrow">Expediente clínico</span>
        <h1>Carnet Veterinario Digital</h1>
        <p>Consulta, actualiza o descarga el historial médico y calendario de vacunación de tu mascota.</p>
      </div>
      <div class="carnet-header-actions">
        <button type="submit" form="carnet" class="btn-primary">Guardar cambios</button>
        <button type="button" class="btn-secondary" onclick="descargarCarnetPDF()">Descargar PDF</button>
      </div>
    </div>

    <form id="carnet" class="carnet-card">
      <div class="carnet-card-head">
        <div>
          <h2>Onda Pets · Cartilla de Salud</h2>
        </div>
        <label class="carnet-folio">
          <span>N.º de carnet</span>
          <input name="Número" value="${esc(d.Número)}" aria-label="Número de carnet">
        </label>
      </div>

      <div class="carnet-body">
        <div class="carnet-top-grid">
          <section>
            <h3 class="carnet-col-title">Datos de la mascota</h3>
            <div class="carnet-pet-top">
              <label class="carnet-photo" id="photo" title="Cambiar fotografía de la mascota">
                <img src="${esc(photoSrc)}" alt="${esc(d.Nombre || 'Golden Retriever')}">
                <span class="carnet-photo-hint">Cambiar foto</span>
                <input type="file" id="upload" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
              </label>
              <div class="fields" style="flex:1;">
                ${field('Nombre', 'text', true, d.Nombre)}
                ${field('Especie', 'text', false, d.Especie)}
                ${field('Raza', 'text', false, d.Raza)}
              </div>
            </div>
            <div class="fields">
              ${field('Fecha de nacimiento', 'date', false, d['Fecha de nacimiento'])}
              ${field('Sexo', 'text', false, d.Sexo)}
              ${field('Microchip / identificación', 'text', true, d['Microchip / identificación'], 'Microchip')}
            </div>
          </section>

          <section>
            <h3 class="carnet-col-title">Datos del responsable</h3>
            <div class="fields">
              ${field('Nombre y apellidos', 'text', true, d['Nombre y apellidos'], 'Nombre')}
              ${field('Teléfono', 'tel', false, d.Teléfono)}
              ${field('Correo electrónico', 'email', false, d['Correo electrónico'], 'Correo')}
              ${field('Dirección', 'text', true, d.Dirección)}
            </div>
          </section>
        </div>

        <div class="amber-alert" role="status">
          <div class="amber-alert-main">
            ${ICONS.alert}
            <span>Próxima vacuna: Antirrábica en 15 días</span>
          </div>
          <span class="amber-alert-badge">Recordatorio preventivo</span>
        </div>

        <div class="vaccine-section-head">
          <div>
            <h3>Registro de vacunas</h3>
            <small>Registro personal; requiere validación veterinaria en consulta.</small>
          </div>
          <button type="button" id="addVaccineBtn" class="pill">+ Añadir vacuna</button>
        </div>

        <div class="vaccine-table-wrap">
          <div class="tablewrap">
            <table class="vaccines">
              <thead>
                <tr>
                  <th>Vacuna</th>
                  <th>Fecha de aplicación</th>
                  <th>Próxima dosis</th>
                  <th>Lote</th>
                  <th>Firma profesional</th>
                </tr>
              </thead>
              <tbody id="vaccinesBody">
                ${vaccineRows
                  .map(
                    (vals, i) =>
                      `<tr>${[0, 1, 2, 3, 4]
                        .map(
                          j =>
                            `<td><input aria-label="Vacuna ${i + 1}, campo ${j + 1}" name="v${i}${j}" type="${j === 1 || j === 2 ? 'date' : 'text'}" value="${esc(vals[j] || '')}"></td>`
                        )
                        .join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </form>
  `;

  let foto = d.foto || '';
  $('#upload').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 2000000) return alert('Selecciona una imagen menor a 2 MB.');
    const r = new FileReader();
    r.onload = () => {
      foto = r.result;
      const img = $('#photo img');
      if (img) img.src = foto;
    };
    r.readAsDataURL(f);
  };

  $('#addVaccineBtn').onclick = () => {
    const tbody = $('#vaccinesBody');
    const tr = document.createElement('tr');
    tr.innerHTML = [0, 1, 2, 3, 4]
      .map(
        j =>
          `<td><input aria-label="Vacuna ${nextVaccineIndex + 1}, campo ${j + 1}" name="v${nextVaccineIndex}${j}" type="${j === 1 || j === 2 ? 'date' : 'text'}" value=""></td>`
      )
      .join('');
    tbody.appendChild(tr);
    nextVaccineIndex++;
    tr.querySelector('input')?.focus();
  };

  $('#carnet').onsubmit = async e => {
    e.preventDefault();
    const data = { ...Object.fromEntries(new FormData(e.target)), foto };
    if (!data.Nombre.trim() || !data.Especie.trim()) {
      return alert('Ingresa el nombre y la especie de la mascota.');
    }

    if (user()) {
      const list = pets();
      const targetIndex = petIndex >= 0 ? petIndex : list.length ? 0 : -1;
      if (targetIndex < 0) list.push(data);
      else list[targetIndex] = data;
      try {
        await sync('pets', { pets: list });
        petIndex = targetIndex < 0 ? list.length - 1 : targetIndex;
        toast('Cambios guardados en tu cuenta');
      } catch (err) {
        alert(err.message);
      }
    } else {
      save('carnet_demo', data);
      toast('Cambios guardados en este dispositivo');
    }
  };
}

const products = [
  ['Alimentación', 'Alimento para perro adulto', 'Pollo y arroz · Bolsa de 3 kg', 490],
  ['Higiene', 'Champú de cuidado suave', 'Para perros · Botella de 250 ml', 245],
  ['Juguetes', 'Cuerda de algodón', 'Para perros · Tamaño mediano', 175],
  ['Accesorios', 'Cama de descanso', 'Perros y gatos · 60 × 45 cm', 780]
];
let cart = read('carrito', {});
let category = 'Todos';
const money = n => '$' + Number(n).toFixed(2) + ' MXN';

function productos() {
  main.innerHTML =
    heading(
      'CATÁLOGO VETERINARIO',
      'Todo para su bienestar',
      'Productos seleccionados para su nutrición, higiene y descanso. Pedidos disponibles para recoger en clínica.'
    ) +
    `<div class="catalog-controls">
      <div class="catalog-cats" id="cats" role="group" aria-label="Filtrar productos por categoría">
        ${['Todos', 'Alimentación', 'Higiene', 'Juguetes', 'Accesorios']
          .map(
            c =>
              `<button type="button" class="pill ${c === category ? 'selected' : ''}" data-category="${esc(c)}" onclick="filterCat(this.dataset.category)">${esc(c)}</button>`
          )
          .join('')}
      </div>
      <div class="search-box">
        ${ICONS.search}
        <input id="search" type="search" placeholder="Buscar productos..." aria-label="Buscar productos">
      </div>
    </div>

    <div class="grid four" id="products"></div>

    <div class="vet-advice-banner">
      <div class="vet-advice-left">
        <span class="vet-advice-icon">${ICONS.heart}</span>
        <div>
          <strong>Cada mascota tiene necesidades únicas</strong>
          <span>Consulta con nuestro equipo antes de cambiar su alimentación o rutina de cuidado.</span>
        </div>
      </div>
      <a class="vet-advice-link" href="#contacto" onclick="presetMotivo='Consulta general'">¿Necesitas orientación veterinaria? →</a>
    </div>`;

  $('#search').oninput = renderProducts;
  renderProducts();
}

function filterCat(c) {
  const q = $('#search')?.value || '';
  category = c;
  productos();
  $('#search').value = q;
  renderProducts();
}

function renderProducts() {
  const q = $('#search').value.toLowerCase();
  $('#products').innerHTML =
    products
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => (category === 'Todos' || p[0] === category) && p.join(' ').toLowerCase().includes(q))
      .map(
        ({ p, i }) => `<article class="panel product">
          <div class="product-photo-box">
            <img src="producto${i}.jpg" alt="${esc(p[1])}">
          </div>
          <div class="inside">
            <span class="product-cat-badge">${esc(p[0])}</span>
            <h3>${esc(p[1])}</h3>
            <p>${esc(p[2])}</p>
            <div class="price">${money(p[3])}</div>
            <button type="button" class="product-add-btn" onclick="addCart(${i})">+ Añadir al carrito</button>
          </div>
        </article>`
      )
      .join('') || '<p>No se encontraron productos.</p>';
  updateNavCart();
}

function addCart(i) {
  if ((cart[i] || 0) >= 99) return toast('Máximo 99 unidades por producto.');
  cart[i] = (cart[i] || 0) + 1;
  save('carrito', cart);
  updateNavCart();
  toast('Producto añadido al carrito');
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('visible');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('visible'), 2500);
}

// Sesión y datos gestionados por PHP/MySQL (con fallback automático para hosting estático como Vercel).
let server = { user: null, pets: [], orders: [], csrf: '' };
let staticDemoMode = false;
const user = () => server.user;
const pets = () => structuredClone(server.pets);

const DEMO_PRODUCTS = [
  { id: 0, categoria: 'Alimentación', nombre: 'Alimento para perro adulto', descripcion: 'Pollo y arroz · Bolsa de 3 kg', precio: '490.00' },
  { id: 1, categoria: 'Higiene', nombre: 'Champú de cuidado suave', descripcion: 'Para perros · Botella de 250 ml', precio: '245.00' },
  { id: 2, categoria: 'Juguetes', nombre: 'Cuerda de algodón', descripcion: 'Para perros · Tamaño mediano', precio: '175.00' },
  { id: 3, categoria: 'Accesorios', nombre: 'Cama de descanso', descripcion: 'Perros y gatos · 60 × 45 cm', precio: '780.00' }
];

const DEMO_INV = [
  { id: 1, sku: 'MED-001', nombre: 'Amoxicilina 250mg', categoria: 'Medicamentos', cantidad: 48, umbral_bajo: 10, caducidad: '2027-06-15' },
  { id: 2, sku: 'MED-002', nombre: 'Meloxicam 1.5mg/mL', categoria: 'Medicamentos', cantidad: 12, umbral_bajo: 10, caducidad: '2027-03-20' },
  { id: 3, sku: 'MED-003', nombre: 'Metronidazol 500mg', categoria: 'Medicamentos', cantidad: 3, umbral_bajo: 10, caducidad: '2027-01-10' },
  { id: 4, sku: 'VAC-001', nombre: 'Vacuna Polivalente DHPPI', categoria: 'Vacunas', cantidad: 22, umbral_bajo: 8, caducidad: '2027-02-28' },
  { id: 5, sku: 'VAC-002', nombre: 'Vacuna Antirrábica', categoria: 'Vacunas', cantidad: 0, umbral_bajo: 8, caducidad: '2026-12-31' },
  { id: 6, sku: 'VAC-003', nombre: 'Vacuna KC (Tos de perreras)', categoria: 'Vacunas', cantidad: 15, umbral_bajo: 8, caducidad: '2027-05-15' },
  { id: 7, sku: 'INS-001', nombre: 'Jeringas 3mL estériles (caja)', categoria: 'Insumos', cantidad: 6, umbral_bajo: 5, caducidad: null },
  { id: 8, sku: 'INS-002', nombre: 'Guantes de nitrilo M (caja)', categoria: 'Insumos', cantidad: 2, umbral_bajo: 5, caducidad: null },
  { id: 9, sku: 'INS-003', nombre: 'Gasas estériles (paquete)', categoria: 'Insumos', cantidad: 0, umbral_bajo: 5, caducidad: null },
  { id: 10, sku: 'ALI-001', nombre: 'Dieta renal canina 3kg', categoria: 'Nutrición clínica', cantidad: 9, umbral_bajo: 4, caducidad: '2027-08-01' },
  { id: 11, sku: 'ALI-002', nombre: 'Dieta hepática felina 1.5kg', categoria: 'Nutrición clínica', cantidad: 7, umbral_bajo: 4, caducidad: '2027-07-20' },
  { id: 12, sku: 'INS-004', nombre: 'Suturas absorbibles 3-0', categoria: 'Insumos', cantidad: 18, umbral_bajo: 5, caducidad: null }
];

function demoApi(action, data = {}) {
  const store = read('onda_demo_db', {
    user: null,
    pets: [],
    orders: [],
    inventario: DEMO_INV,
    expedientes: [],
    solicitudes: 0
  });
  const persist = () => save('onda_demo_db', store);
  const stateResp = () => ({ user: store.user, pets: store.pets, orders: store.orders, csrf: 'demo', products: DEMO_PRODUCTS });

  if (action === 'state') return stateResp();
  if (action === 'login') {
    const email = String(data.email || '').trim().toLowerCase();
    const pass = String(data.password || '');
    if (email === 'admin@ondapets.com' && pass === 'OndaPets123') {
      store.user = { id: 2, name: 'Dra. Sofía Ruiz', email, role: 'admin' };
      persist();
      return stateResp();
    }
    if ((email === 'demo@ondapets.com' && pass === 'OndaPets123') || (email && pass.length >= 6)) {
      store.user = { id: 1, name: email === 'demo@ondapets.com' ? 'Cliente de prueba' : email.split('@')[0], email, role: 'cliente' };
      persist();
      return stateResp();
    }
    throw Error('Correo o contraseña incorrectos.');
  }
  if (action === 'register') {
    const email = String(data.email || '').trim().toLowerCase();
    store.user = { id: Date.now(), name: String(data.name || 'Cliente').trim(), email, role: 'cliente' };
    persist();
    return stateResp();
  }
  if (action === 'logout') { store.user = null; persist(); return stateResp(); }
  if (action === 'pets') { store.pets = data.pets || []; persist(); return stateResp(); }
  if (action === 'contact') { store.solicitudes = (store.solicitudes || 0) + 1; persist(); return stateResp(); }
  if (action === 'order') {
    const items = data.items || {};
    const total = Object.keys(items).reduce((s, i) => s + Number(DEMO_PRODUCTS[i]?.precio || 0) * items[i], 0);
    const folio = 'OP-' + Math.random().toString(16).slice(2, 10).toUpperCase();
    store.orders.unshift({ id: folio, date: new Date().toISOString().slice(0, 16).replace('T', ' '), items, total });
    persist();
    return { id: folio, total };
  }
  if (action === 'admin_state') return { inventario: store.inventario, expedientes: store.expedientes, solicitudes: store.solicitudes };
  if (action === 'inv_update') {
    const it = store.inventario.find(x => Number(x.id) === Number(data.id));
    if (it) it.cantidad = Math.max(0, Number(data.cantidad));
    persist();
    return { ok: true };
  }
  if (action === 'inv_add') {
    store.inventario.push({ id: Date.now(), ...data });
    persist();
    return { ok: true };
  }
  if (action === 'inv_delete') {
    store.inventario = store.inventario.filter(x => Number(x.id) !== Number(data.id));
    persist();
    return { ok: true };
  }
  if (action === 'exp_add') {
    store.expedientes.unshift({ id: Date.now(), ...data });
    persist();
    return { ok: true };
  }
  if (action === 'exp_delete') {
    store.expedientes = store.expedientes.filter(x => Number(x.id) !== Number(data.id));
    persist();
    return { ok: true };
  }
  return stateResp();
}

async function api(action, data) {
  if (staticDemoMode) return demoApi(action, data);
  try {
    const r = await fetch(
      'api.php?action=' + action,
      data === undefined
        ? {}
        : { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': server.csrf }, body: JSON.stringify(data) }
    );
    const ct = r.headers.get('content-type') || '';
    if (!ct.includes('application/json')) {
      staticDemoMode = true;
      return demoApi(action, data);
    }
    const v = await r.json();
    if (!r.ok) throw Error(v.error || 'Error de conexión');
    return v;
  } catch (err) {
    if (err instanceof SyntaxError || err.name === 'TypeError') {
      staticDemoMode = true;
      return demoApi(action, data);
    }
    throw err;
  }
}

async function sync(action, data) {
  server = await api(action, data);
  return server;
}

let petIndex = -1;
function openModal(html) {
  modal.innerHTML = '<button class="modal-close" type="button" aria-label="Cerrar ventana" onclick="modal.close()">×</button>' + html;
  if (!modal.open) modal.showModal();
}

let afterLogin = null;
function login(register = false) {
  openModal(`
    <h2>${register ? 'Crear cuenta' : 'Iniciar sesión'}</h2>
    <p>Accede al carnet digital de tus mascotas y consulta tus pedidos.</p>
    <form id="auth">
      <div class="fields">
        ${register ? '<label class="full">Nombre<input name="name" required></label>' : ''}
        <label class="full">Correo<input name="email" type="email" required></label>
        <label class="full">Contraseña<input name="password" type="password" minlength="6" required></label>
      </div>
      <div class="actions">
        <button class="btn-primary" style="border-radius:10px;">${register ? 'Registrarme' : 'Entrar'}</button>
        <button type="button" onclick="login(${!register})">${register ? 'Ya tengo cuenta' : 'Crear cuenta'}</button>
        <button type="button" class="pill" onclick="modal.close()">Cancelar</button>
      </div>
      <p id="authError" role="alert"></p>
    </form>
  `);
  $('#auth').onsubmit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
      await sync(register ? 'register' : 'login', d);
      modal.close();
      const target = afterLogin || 'mascotas';
      afterLogin = null;
      go(target);
    } catch (err) {
      $('#authError').textContent = err.message;
    }
  };
}

async function logout() {
  try {
    await sync('logout', {});
    petIndex = -1;
    location.hash = 'inicio';
    route();
  } catch (err) {
    alert(err.message);
  }
}

function mascotas() {
  if (!user()) return go('login');
  main.innerHTML =
    heading('MI CUENTA', 'Mis mascotas', 'Registra a tus compañeros y consulta su carnet veterinario.') +
    `<div class="toolbar">
      <strong>${esc(user().name)}</strong>
      <button class="btn-primary" style="border-radius:10px;" onclick="editPet(-1)">＋ Registrar mascota</button>
    </div>
    <div class="grid three">
      ${pets()
        .map(
          (p, i) => `<article class="tile">
            <h3>${esc(p.Nombre)}</h3>
            <p>${esc(p.Especie)} · ${esc(p.Raza || 'Sin raza especificada')}</p>
            <div class="actions">
              <button onclick="editPet(${i})">Ver / editar carnet</button>
              <button class="pill" onclick="deletePet(${i})">Eliminar</button>
            </div>
          </article>`
        )
        .join('') || '<p>Aún no tienes mascotas registradas.</p>'}
    </div>
    <div class="actions"><a class="pill linkbtn" href="#pedidos">Mis pedidos</a></div>`;
}

function editPet(i) {
  if (!user()) return go('login');
  petIndex = i;
  go('carnet');
}

async function deletePet(i) {
  if (confirm('¿Eliminar esta mascota y su carnet?')) {
    const list = pets();
    list.splice(i, 1);
    try {
      await sync('pets', { pets: list });
      mascotas();
    } catch (err) {
      alert(err.message);
    }
  }
}

const countCart = () => Object.values(cart).reduce((a, b) => a + b, 0);
const total = () => Object.keys(cart).reduce((s, i) => s + products[i][3] * cart[i], 0);
function updateNavCart() {
  const btn = $('#navCart');
  if (btn) {
    btn.innerHTML = `${ICONS.cart}<span>Carrito de compras</span><span class="cart-count">${countCart()}</span>`;
  }
}

function changeQty(i, n) {
  cart[i] = Math.min(99, Math.max(0, (cart[i] || 0) + n));
  if (!cart[i]) delete cart[i];
  save('carrito', cart);
  updateNavCart();
  showCart();
}

function showCart() {
  openModal(`
    <h2>Carrito de compras</h2>
    ${Object.keys(cart)
      .filter(i => cart[i] > 0)
      .map(
        i => `<div class="cartrow">
          <strong>${esc(products[i][1])}</strong>
          <span>${money(products[i][3] * cart[i])}</span>
          <div><button onclick="changeQty(${i},-1)">−</button> ${cart[i]} <button onclick="changeQty(${i},1)">+</button></div>
        </div>`
      )
      .join('') || '<p>Tu carrito está vacío.</p>'}
    <h3>Total: ${money(total())}</h3>
    <div class="actions">
      ${countCart() ? '<button class="btn-primary" style="border-radius:10px;" onclick="checkout()">Continuar pedido</button>' : ''}
      <button class="pill" onclick="modal.close()">Seguir navegando</button>
    </div>
  `);
}

function checkout() {
  if (!countCart()) return showCart();
  openModal(`
    <h2>Finalizar pedido</h2>
    <p>Recogida en clínica · Pago al recoger. No se realizará un cobro en línea.</p>
    <form id="checkout">
      <div class="fields">
        <label class="full">Nombre<input name="name" required value="${esc(user()?.name || '')}"></label>
        <label>Correo<input name="email" type="email" required value="${esc(user()?.email || '')}"></label>
        <label>Teléfono<input name="phone" type="tel" required></label>
      </div>
      <h3 style="margin-top:20px">Total: ${money(total())}</h3>
      <div class="actions">
        <button class="btn-primary" style="border-radius:10px;">Confirmar pedido</button>
        <button type="button" class="pill" onclick="showCart()">Volver</button>
      </div>
    </form>
  `);
  $('#checkout').onsubmit = async e => {
    e.preventDefault();
    if (!countCart()) return;
    let order;
    const btn = e.target.querySelector('button');
    btn.disabled = true;
    try {
      order = await api('order', { items: cart, customer: Object.fromEntries(new FormData(e.target)) });
    } catch (err) {
      alert(err.message);
      btn.disabled = false;
      return;
    }
    cart = {};
    save('carrito', cart);
    updateNavCart();
    openModal(`
      <h2>Pedido registrado</h2>
      <p>Folio: <strong>${esc(order.id)}</strong></p>
      <p>Total: ${money(order.total)} · Pago al recoger</p>
      <p>El pedido se registró en MySQL. No se ha realizado un cobro.</p>
      <div class="actions">
        <button onclick="modal.close()">Aceptar</button>
        ${user() ? '<button onclick="modal.close();go(\'pedidos\')">Mis pedidos</button>' : ''}
      </div>
    `);
  };
}

async function pedidos() {
  if (!user()) return go('login');
  try {
    await sync('state');
  } catch (err) {
    toast(err.message);
  }
  if (location.hash !== '#pedidos' || !user()) return;
  const orders = server.orders;
  main.innerHTML =
    heading('MI CUENTA', 'Mis pedidos', 'Consulta tus pedidos registrados.') +
    orders
      .map(
        o => `<section class="tile white" style="margin-bottom:12px">
          <h3>${esc(o.id)} · ${esc(o.date)}</h3>
          ${Object.keys(o.items).map(i => `<p>${esc(products[i]?.[1] || 'Producto ' + i)} × ${o.items[i]}</p>`).join('')}
          <strong style="margin-top:10px;">${money(o.total)} · Pago al recoger</strong>
        </section>`
      )
      .join('') +
    (orders.length ? '' : '<p>No tienes pedidos todavía.</p>');
}

function go(k) {
  if (location.hash === '#' + k) route();
  else location.hash = k;
}

// =========================================================
// ADMIN DASHBOARD — State, Layout, Expedientes, Inventario
// =========================================================
let adminData = { inventario: [], expedientes: [], solicitudes: 0 };
let adminView = 'citas';
let expFilter = 'Todos';
let expQuery = '';
let expPage = 0;
let invFilter = 'Todos';
let invCatFilter = 'Todos';
let invQuery = '';
let invPage = 0;
const PAGE_SIZE = 8;

const isAdmin = () => (server.user?.role ?? '') === 'admin';
const adminPages = ['admin', 'admin_citas', 'admin_expedientes', 'admin_inventario'];

async function loadAdminData() {
  try { adminData = await api('admin_state'); } catch (e) { toast(e.message); }
}

const ADMIN_ICONS = {
  citas: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  expedientes: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
  inventario: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`,
  paw: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="7" cy="8.5" r="2"/><circle cx="12" cy="6.5" r="2"/><circle cx="17" cy="8.5" r="2"/><circle cx="5.2" cy="13.2" r="1.8"/><path d="M12 11.2c-3.1 0-5.4 2.4-5.4 5.1 0 1.8 1.3 2.9 3 2.9 1 0 1.6-.4 2.4-.4s1.4.4 2.4.4c1.7 0 3-1.1 3-2.9 0-2.7-2.3-5.1-5.4-5.1z"/></svg>`
};

function stockLabel(item) {
  const q = Number(item.cantidad);
  const u = Number(item.umbral_bajo);
  if (q <= 0) return { text: 'Agotado', cls: 'stock-agotado' };
  if (q <= u) return { text: 'Bajo', cls: 'stock-bajo' };
  return { text: 'Óptimo', cls: 'stock-optimo' };
}

function stockBarColor(item) {
  const q = Number(item.cantidad);
  const u = Number(item.umbral_bajo);
  if (q <= 0) return '#C95B5B';
  if (q <= u) return '#D49424';
  return '#3C8C54';
}

function countAlerts() {
  return adminData.inventario.filter(i => Number(i.cantidad) <= Number(i.umbral_bajo)).length;
}

function adminShell(activeKey) {
  document.body.classList.add('admin-mode');
  const u = server.user;
  const alerts = countAlerts();
  const navLinks = [
    ['admin_citas', 'Citas en vivo', ADMIN_ICONS.citas],
    ['admin_expedientes', 'Expedientes médicos', ADMIN_ICONS.expedientes],
    ['admin_inventario', 'Inventario de la clínica', ADMIN_ICONS.inventario]
  ];

  main.innerHTML = `
    <div class="admin-shell">
      <aside class="admin-sidebar">
        <div class="admin-brand">
          <span class="admin-brand-mark">${ADMIN_ICONS.paw}</span>
          <div><strong>Onda Pets</strong><span>Panel clínico</span></div>
        </div>
        <nav class="admin-nav" aria-label="Navegación administrativa">
          ${navLinks.map(([key, label, icon]) =>
            `<a href="#${key}" class="${activeKey === key ? 'active' : ''}">${icon}<span>${label}</span></a>`
          ).join('')}
          <div class="admin-nav-sep">
            <a href="#inicio" onclick="exitAdmin()">${ADMIN_ICONS.back}<span>Vista cliente</span></a>
            <button onclick="logout()">${ADMIN_ICONS.logout}<span>Cerrar sesión</span></button>
          </div>
        </nav>
        <div class="admin-profile">
          <span class="admin-avatar">${esc((u?.name || 'A')[0])}</span>
          <div><strong>${esc(u?.name || 'Admin')}</strong><span>Administrador</span></div>
        </div>
      </aside>
      <div class="admin-main">
        <div class="admin-topbar">
          <span class="admin-topbar-title">Panel de gestión clínica</span>
          <div class="admin-topbar-actions">
            <button class="admin-notif-btn" onclick="go('admin_inventario')" title="Alertas de inventario">
              ${ADMIN_ICONS.bell} Alertas ${alerts > 0 ? `<span class="admin-notif-badge">${alerts}</span>` : ''}
            </button>
            <button class="admin-exit-btn" onclick="exitAdmin()">Salir del panel</button>
          </div>
        </div>
        <div class="admin-content" id="adminContent"></div>
      </div>
    </div>`;
}

function exitAdmin() {
  document.body.classList.remove('admin-mode');
  go('inicio');
}

function adminLogin() {
  document.body.classList.remove('admin-mode');
  main.innerHTML = `
    <div class="admin-login-wrap">
      <div style="text-align:center;margin-bottom:18px;">
        <span class="admin-brand-mark" style="width:52px;height:52px;border-radius:16px;font-size:16px;margin:0 auto 10px;display:inline-grid;">${ADMIN_ICONS.paw}</span>
        <h2>Panel Administrativo</h2>
        <p style="margin:4px 0 0;">Acceso exclusivo para personal de la clínica.</p>
      </div>
      <form id="adminAuth">
        <div class="fields">
          <label class="full">Correo electrónico<input name="email" type="email" required value="admin@ondapets.com"></label>
          <label class="full">Contraseña<input name="password" type="password" minlength="6" required value="OndaPets123"></label>
        </div>
        <div class="actions" style="margin-top:16px;">
          <button class="btn-primary" style="border-radius:10px;width:100%;">Acceder al panel</button>
        </div>
        <p id="adminAuthError" role="alert" style="color:#C95B5B;font-weight:600;margin-top:10px;"></p>
      </form>
      <div class="admin-login-demo">
        <strong>Credenciales de prueba:</strong><br>
        Correo: <code>admin@ondapets.com</code><br>
        Contraseña: <code>OndaPets123</code>
      </div>
      <div class="actions" style="margin-top:14px;">
        <a class="pill linkbtn" href="#inicio" style="font-size:13px;">← Volver al sitio</a>
      </div>
    </div>`;

  $('#adminAuth').onsubmit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
      await sync('login', d);
      if (!isAdmin()) {
        await sync('logout', {});
        $('#adminAuthError').textContent = 'Esta cuenta no tiene permisos de administrador.';
        return;
      }
      await loadAdminData();
      go('admin_citas');
    } catch (err) {
      $('#adminAuthError').textContent = err.message;
    }
  };
}

// --- Admin: Citas en vivo (reuses existing citasActuales data) ---
function adminCitas() {
  adminShell('admin_citas');
  const ac = $('#adminContent');
  const enConsulta = citasActuales.filter(c => c.estado === 'En consulta').length;
  const enEspera = citasActuales.filter(c => c.estado === 'En sala de espera').length;
  const confirmadas = citasActuales.filter(c => c.estado === 'Confirmada').length;

  ac.innerHTML = `
    <div class="admin-head">
      <div>
        <h1>Citas en vivo</h1>
        <p>Gestiona la agenda de atención de pacientes del día.</p>
      </div>
    </div>

    <div class="kpi-grid-3">
      <div class="kpi-card kpi-green"><span class="kpi-label">En consulta</span><span class="kpi-value">${enConsulta}</span></div>
      <div class="kpi-card kpi-amber"><span class="kpi-label">En sala de espera</span><span class="kpi-value">${enEspera}</span></div>
      <div class="kpi-card"><span class="kpi-label">Confirmadas</span><span class="kpi-value">${confirmadas}</span></div>
    </div>

    <div class="admin-panel">
      <div class="admin-toolbar">
        <div class="search-box" style="max-width:340px;">
          ${ICONS.search}
          <input id="adminCitaSearch" type="search" placeholder="Buscar mascota, dueño o veterinario..." aria-label="Buscar citas">
        </div>
        <div class="filter-pills" role="group">
          ${['Todas', 'En consulta', 'En espera', 'Completadas'].map(f =>
            `<button type="button" class="pill ${citaFilter === f ? 'selected' : ''}" data-filter="${esc(f)}" onclick="setCitaFilter('${esc(f)}');adminCitas()">${esc(f)}</button>`
          ).join('')}
        </div>
      </div>
      <div class="tablewrap">
        <table class="admin-table">
          <thead><tr><th>Hora</th><th>Mascota</th><th>Propietario</th><th>Motivo</th><th>Veterinario</th><th>Estado</th></tr></thead>
          <tbody id="adminCitasBody"></tbody>
        </table>
      </div>
      <div class="admin-pagination"><span id="adminCitasSummary"></span><span></span></div>
    </div>`;

  const renderAdmin = () => {
    const q = ($('#adminCitaSearch')?.value || '').trim().toLowerCase();
    const rows = citasActuales.filter(c => {
      if (!matchesCitaFilter(c)) return false;
      if (!q) return true;
      return [c.hora, c.mascota, c.raza, c.propietario, c.motivo, c.veterinario, c.estado].join(' ').toLowerCase().includes(q);
    });
    $('#adminCitasBody').innerHTML = rows.map(c => `
      <tr>
        <td class="hora-cell">${esc(c.hora)}</td>
        <td><div class="pet-cell"><span class="pet-avatar" style="background:${esc(c.avatarBg)}">${esc(c.iniciales)}</span><div class="pet-meta"><strong>${esc(c.mascota)}</strong><span>${esc(c.raza)}</span></div></div></td>
        <td>${esc(c.propietario)}</td>
        <td>${esc(c.motivo)}</td>
        <td>${esc(c.veterinario)}</td>
        <td><span class="status-badge ${statusClass(c.estado)}">${esc(c.estado)}</span></td>
      </tr>
    `).join('') || '<tr><td colspan="6" style="text-align:center;padding:28px;">Sin resultados.</td></tr>';
    if ($('#adminCitasSummary')) $('#adminCitasSummary').textContent = `Mostrando ${rows.length} de ${citasActuales.length} citas`;
  };
  $('#adminCitaSearch').oninput = renderAdmin;
  renderAdmin();
}

// --- Admin: Expedientes Médicos ---
const EXP_SAMPLE = [
  { id: 1, mascota: 'Luna', especie: 'Canino', raza: 'Golden Retriever', dueno: 'Mariana Torres', ultima_consulta: '2026-11-28', motivo: 'Control de vacunación anual', notas: '' },
  { id: 2, mascota: 'Milo', especie: 'Felino', raza: 'Siamés', dueno: 'Carlos Herrera', ultima_consulta: '2026-11-27', motivo: 'Revisión dermatológica', notas: '' },
  { id: 3, mascota: 'Kira', especie: 'Canino', raza: 'Border Collie', dueno: 'Elena Ramírez', ultima_consulta: '2026-11-26', motivo: 'Chequeo preventivo', notas: '' },
  { id: 4, mascota: 'Rocky', especie: 'Canino', raza: 'Bulldog Francés', dueno: 'Diego Morales', ultima_consulta: '2026-11-25', motivo: 'Control respiratorio', notas: '' },
  { id: 5, mascota: 'Nala', especie: 'Felino', raza: 'Europeo Común', dueno: 'Lucía Paredes', ultima_consulta: '2026-11-25', motivo: 'Retiro de puntos', notas: '' },
  { id: 6, mascota: 'Toby', especie: 'Canino', raza: 'Beagle', dueno: 'Javier Ortega', ultima_consulta: '2026-11-24', motivo: 'Limpieza dental', notas: '' },
  { id: 7, mascota: 'Coco', especie: 'Canino', raza: 'Caniche Toy', dueno: 'Paula Jiménez', ultima_consulta: '2026-11-22', motivo: 'Primera vacuna cachorro', notas: '' },
  { id: 8, mascota: 'Simba', especie: 'Felino', raza: 'Persa', dueno: 'Andrea López', ultima_consulta: '2026-11-20', motivo: 'Control urinario', notas: '' },
  { id: 9, mascota: 'Max', especie: 'Canino', raza: 'Pastor Alemán', dueno: 'Roberto Díaz', ultima_consulta: '2026-11-18', motivo: 'Displasia cadera', notas: '' },
  { id: 10, mascota: 'Lola', especie: 'Canino', raza: 'Chihuahua', dueno: 'Fernanda Reyes', ultima_consulta: '2026-11-15', motivo: 'Estética y grooming', notas: '' }
];

function getExpedientes() {
  const db = adminData.expedientes || [];
  return db.length ? db : EXP_SAMPLE;
}

function adminExpedientes() {
  adminShell('admin_expedientes');
  const ac = $('#adminContent');
  const all = getExpedientes();
  const totalPac = all.length;
  const thisWeek = all.filter(e => { const d = new Date(e.ultima_consulta); const now = new Date(); const diff = (now - d) / 86400000; return diff <= 7 && diff >= 0; }).length;
  const vacProx = 9;

  ac.innerHTML = `
    <div class="admin-head">
      <div>
        <h1>Expedientes médicos</h1>
        <p>Gestión de historial clínico, consultas y seguimiento de pacientes.</p>
      </div>
      <div class="admin-head-actions">
        <button class="btn-primary" onclick="showExpModal()">${ADMIN_ICONS.plus} Nuevo Expediente</button>
      </div>
    </div>

    <div class="kpi-grid-3">
      <div class="kpi-card"><span class="kpi-label">Total pacientes</span><span class="kpi-value">${totalPac}</span></div>
      <div class="kpi-card kpi-green"><span class="kpi-label">Consultas esta semana</span><span class="kpi-value">${thisWeek}</span></div>
      <div class="kpi-card kpi-amber"><span class="kpi-label">Vacunas próximas</span><span class="kpi-value">${vacProx}</span></div>
    </div>

    <div class="admin-panel">
      <div class="admin-toolbar">
        <div class="search-box" style="max-width:320px;">
          ${ICONS.search}
          <input id="expSearch" type="search" value="${esc(expQuery)}" placeholder="Buscar por mascota, ID o dueño..." aria-label="Buscar expedientes">
        </div>
        <div class="filter-pills" role="group">
          ${['Todos', 'Caninos', 'Felinos'].map(f =>
            `<button type="button" class="pill ${expFilter === f ? 'selected' : ''}" onclick="expFilter='${f}';expPage=0;adminExpedientes()">${f}</button>`
          ).join('')}
        </div>
      </div>
      <div class="tablewrap">
        <table class="admin-table">
          <thead><tr><th>Mascota / ID</th><th>Dueño</th><th>Especie / Raza</th><th>Última consulta</th><th>Motivo</th><th>Acciones</th></tr></thead>
          <tbody id="expBody"></tbody>
        </table>
      </div>
      <div class="admin-pagination" id="expPagination"></div>
    </div>`;

  const render = () => {
    const q = ($('#expSearch')?.value || '').trim().toLowerCase();
    expQuery = q;
    let filtered = all.filter(e => {
      if (expFilter === 'Caninos' && e.especie !== 'Canino') return false;
      if (expFilter === 'Felinos' && e.especie !== 'Felino') return false;
      if (!q) return true;
      return [String(e.id), e.mascota, e.dueno, e.raza, e.motivo].join(' ').toLowerCase().includes(q);
    });
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (expPage >= totalPages) expPage = totalPages - 1;
    const paged = filtered.slice(expPage * PAGE_SIZE, (expPage + 1) * PAGE_SIZE);

    $('#expBody').innerHTML = paged.map(e => `
      <tr>
        <td><strong>${esc(e.mascota)}</strong><span class="id-sub">EXP-${String(e.id).padStart(4, '0')}</span></td>
        <td>${esc(e.dueno)}</td>
        <td>${esc(e.especie)} · ${esc(e.raza || '—')}</td>
        <td>${esc(e.ultima_consulta || '—')}</td>
        <td>${esc(e.motivo || '—')}</td>
        <td><div class="row-actions">
          <button class="btn-sm" onclick="showExpDetail(${e.id})">Ver historial</button>
          <button class="btn-sm danger" onclick="deleteExp(${e.id})">Eliminar</button>
        </div></td>
      </tr>
    `).join('') || '<tr><td colspan="6" style="text-align:center;padding:28px;">Sin expedientes que coincidan.</td></tr>';

    $('#expPagination').innerHTML = `
      <span>Mostrando ${paged.length} de ${filtered.length} expedientes</span>
      <div class="page-btns">
        <button class="btn-sm" ${expPage <= 0 ? 'disabled' : ''} onclick="expPage--;adminExpedientes()">← Anterior</button>
        <span>Pág. ${expPage + 1} de ${totalPages}</span>
        <button class="btn-sm" ${expPage >= totalPages - 1 ? 'disabled' : ''} onclick="expPage++;adminExpedientes()">Siguiente →</button>
      </div>`;
  };
  $('#expSearch').oninput = () => { expPage = 0; render(); };
  render();
}

function showExpModal(prefill = {}) {
  openModal(`
    <h2>${prefill.id ? 'Editar' : 'Nuevo'} Expediente</h2>
    <form id="expForm">
      <div class="fields">
        <label>Nombre de la mascota<input name="mascota" required value="${esc(prefill.mascota || '')}"></label>
        <label>Especie<select name="especie" required>
          <option ${prefill.especie === 'Canino' ? 'selected' : ''}>Canino</option>
          <option ${prefill.especie === 'Felino' ? 'selected' : ''}>Felino</option>
          <option ${prefill.especie === 'Ave' ? 'selected' : ''}>Ave</option>
          <option ${prefill.especie === 'Otro' ? 'selected' : ''}>Otro</option>
        </select></label>
        <label>Raza<input name="raza" value="${esc(prefill.raza || '')}"></label>
        <label>Dueño<input name="dueno" required value="${esc(prefill.dueno || '')}"></label>
        <label>Última consulta<input name="ultima_consulta" type="date" value="${esc(prefill.ultima_consulta || '')}"></label>
        <label>Motivo<input name="motivo" value="${esc(prefill.motivo || '')}"></label>
        <label class="full">Notas<textarea name="notas">${esc(prefill.notas || '')}</textarea></label>
      </div>
      <div class="actions" style="margin-top:16px;">
        <button class="btn-primary" style="border-radius:10px;">Guardar expediente</button>
        <button type="button" class="pill" onclick="modal.close()">Cancelar</button>
      </div>
      <p id="expFormErr" role="alert" style="color:#C95B5B;font-weight:600;margin-top:8px;"></p>
    </form>
  `);
  $('#expForm').onsubmit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
      await api('exp_add', d);
      await loadAdminData();
      modal.close();
      toast('Expediente guardado');
      adminExpedientes();
    } catch (err) {
      $('#expFormErr').textContent = err.message;
    }
  };
}

function showExpDetail(id) {
  const all = getExpedientes();
  const e = all.find(x => x.id === id);
  if (!e) return;
  openModal(`
    <h2>Expediente EXP-${String(e.id).padStart(4, '0')}</h2>
    <div class="fields" style="pointer-events:none;opacity:0.9;">
      <label>Mascota<input value="${esc(e.mascota)}" readonly></label>
      <label>Especie<input value="${esc(e.especie)}" readonly></label>
      <label>Raza<input value="${esc(e.raza || '—')}" readonly></label>
      <label>Dueño<input value="${esc(e.dueno)}" readonly></label>
      <label>Última consulta<input value="${esc(e.ultima_consulta || '—')}" readonly></label>
      <label>Motivo<input value="${esc(e.motivo || '—')}" readonly></label>
      <label class="full">Notas<textarea readonly>${esc(e.notas || 'Sin notas clínicas registradas.')}</textarea></label>
    </div>
    <div class="actions" style="margin-top:14px;">
      <button class="pill" onclick="modal.close()">Cerrar</button>
    </div>
  `);
}

async function deleteExp(id) {
  if (!confirm('¿Eliminar este expediente permanentemente?')) return;
  try {
    await api('exp_delete', { id });
    await loadAdminData();
    toast('Expediente eliminado');
    adminExpedientes();
  } catch (err) {
    toast(err.message);
  }
}

// --- Admin: Inventario de la Clínica ---
function adminInventario() {
  adminShell('admin_inventario');
  const ac = $('#adminContent');
  const inv = adminData.inventario || [];
  const total = inv.length;
  const optimo = inv.filter(i => Number(i.cantidad) > Number(i.umbral_bajo)).length;
  const bajo = inv.filter(i => Number(i.cantidad) > 0 && Number(i.cantidad) <= Number(i.umbral_bajo)).length;
  const agotado = inv.filter(i => Number(i.cantidad) <= 0).length;
  const cats = ['Todos', ...new Set(inv.map(i => i.categoria))];

  ac.innerHTML = `
    <div class="admin-head">
      <div>
        <h1>Inventario de la clínica</h1>
        <p>Control de insumos, medicamentos, vacunas y suministros clínicos.</p>
      </div>
      <div class="admin-head-actions">
        <button class="btn-primary" onclick="showInvModal()">${ADMIN_ICONS.plus} Añadir producto</button>
        <button class="btn-secondary" onclick="exportInvCSV()">Exportar CSV</button>
      </div>
    </div>

    <div class="kpi-grid-4">
      <div class="kpi-card"><span class="kpi-label">Total insumos</span><span class="kpi-value">${total}</span></div>
      <div class="kpi-card kpi-green"><span class="kpi-label">Stock óptimo</span><span class="kpi-value">${optimo}</span></div>
      <div class="kpi-card kpi-amber"><span class="kpi-label">Stock bajo</span><span class="kpi-value">${bajo}</span></div>
      <div class="kpi-card kpi-red"><span class="kpi-label">Agotados</span><span class="kpi-value">${agotado}</span></div>
    </div>

    <div class="admin-panel">
      <div class="admin-toolbar">
        <div class="search-box" style="max-width:320px;">
          ${ICONS.search}
          <input id="invSearch" type="search" value="${esc(invQuery)}" placeholder="Buscar insumo, SKU o categoría..." aria-label="Buscar inventario">
        </div>
        <div class="filter-pills" role="group" style="gap:6px;">
          ${['Todos', 'Óptimo', 'Bajo', 'Agotado'].map(f =>
            `<button type="button" class="pill ${invFilter === f ? 'selected' : ''}" onclick="invFilter='${f}';invPage=0;adminInventario()">${f}</button>`
          ).join('')}
          <select id="invCatSel" onchange="invCatFilter=this.value;invPage=0;adminInventario()" style="padding:8px 12px;border-radius:999px;border:1px solid #E2E5DF;background:white;font-size:13px;font-weight:600;">
            ${cats.map(c => `<option ${invCatFilter === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="tablewrap">
        <table class="admin-table">
          <thead><tr><th>Insumo / Medicamento</th><th>Categoría</th><th>Cantidad en stock</th><th>Caducidad</th><th>Acciones</th></tr></thead>
          <tbody id="invBody"></tbody>
        </table>
      </div>
      <div class="admin-pagination" id="invPagination"></div>
    </div>`;

  const render = () => {
    const q = ($('#invSearch')?.value || '').trim().toLowerCase();
    invQuery = q;
    let filtered = inv.filter(i => {
      const st = stockLabel(i);
      if (invFilter === 'Óptimo' && st.text !== 'Óptimo') return false;
      if (invFilter === 'Bajo' && st.text !== 'Bajo') return false;
      if (invFilter === 'Agotado' && st.text !== 'Agotado') return false;
      if (invCatFilter !== 'Todos' && i.categoria !== invCatFilter) return false;
      if (!q) return true;
      return [i.sku, i.nombre, i.categoria].join(' ').toLowerCase().includes(q);
    });
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (invPage >= totalPages) invPage = totalPages - 1;
    const paged = filtered.slice(invPage * PAGE_SIZE, (invPage + 1) * PAGE_SIZE);
    const maxQty = Math.max(...inv.map(i => Number(i.cantidad)), 1);

    $('#invBody').innerHTML = paged.map(i => {
      const st = stockLabel(i);
      const q2 = Number(i.cantidad);
      const pct = Math.min(100, Math.round((q2 / maxQty) * 100));
      return `
      <tr>
        <td><strong>${esc(i.nombre)}</strong><span class="id-sub">${esc(i.sku)}</span></td>
        <td>${esc(i.categoria)}</td>
        <td>
          <div class="stock-cell">
            <div class="stock-qty-ctrl">
              <button onclick="updateStock(${i.id},${q2 - 1})" ${q2 <= 0 ? 'disabled' : ''}>−</button>
              <span>${q2}</span>
              <button onclick="updateStock(${i.id},${q2 + 1})">+</button>
            </div>
            <div class="stock-bar-wrap"><div class="stock-bar-fill" style="width:${pct}%;background:${stockBarColor(i)}"></div></div>
            <span class="status-badge ${st.cls}" style="font-size:11px;padding:3px 9px;">${st.text}</span>
          </div>
        </td>
        <td>${i.caducidad ? esc(i.caducidad) : '—'}</td>
        <td><div class="row-actions">
          <button class="btn-sm danger" onclick="deleteInv(${i.id})">Eliminar</button>
        </div></td>
      </tr>`;
    }).join('') || '<tr><td colspan="5" style="text-align:center;padding:28px;">Sin resultados.</td></tr>';

    $('#invPagination').innerHTML = `
      <span>Mostrando ${paged.length} de ${filtered.length} insumos</span>
      <div class="page-btns">
        <button class="btn-sm" ${invPage <= 0 ? 'disabled' : ''} onclick="invPage--;adminInventario()">← Anterior</button>
        <span>Pág. ${invPage + 1} de ${totalPages}</span>
        <button class="btn-sm" ${invPage >= totalPages - 1 ? 'disabled' : ''} onclick="invPage++;adminInventario()">Siguiente →</button>
      </div>`;
  };
  $('#invSearch').oninput = () => { invPage = 0; render(); };
  render();
}

async function updateStock(id, qty) {
  if (qty < 0) qty = 0;
  try {
    await api('inv_update', { id, cantidad: qty });
    const item = adminData.inventario.find(i => i.id === id || Number(i.id) === id);
    if (item) item.cantidad = qty;
    adminInventario();
  } catch (err) {
    toast(err.message);
  }
}

function showInvModal() {
  openModal(`
    <h2>Añadir producto al inventario</h2>
    <form id="invForm">
      <div class="fields">
        <label>SKU<input name="sku" required placeholder="Ej. MED-010"></label>
        <label>Nombre<input name="nombre" required placeholder="Ej. Dexametasona 4mg"></label>
        <label>Categoría<select name="categoria" required>
          <option>Medicamentos</option><option>Vacunas</option><option>Insumos</option><option>Nutrición clínica</option>
        </select></label>
        <label>Cantidad inicial<input name="cantidad" type="number" min="0" value="0" required></label>
        <label>Umbral bajo<input name="umbral_bajo" type="number" min="1" value="5" required></label>
        <label>Caducidad<input name="caducidad" type="date"></label>
      </div>
      <div class="actions" style="margin-top:16px;">
        <button class="btn-primary" style="border-radius:10px;">Guardar</button>
        <button type="button" class="pill" onclick="modal.close()">Cancelar</button>
      </div>
      <p id="invFormErr" role="alert" style="color:#C95B5B;font-weight:600;margin-top:8px;"></p>
    </form>
  `);
  $('#invForm').onsubmit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.cantidad = Number(d.cantidad);
    d.umbral_bajo = Number(d.umbral_bajo);
    try {
      await api('inv_add', d);
      await loadAdminData();
      modal.close();
      toast('Producto añadido al inventario');
      adminInventario();
    } catch (err) {
      $('#invFormErr').textContent = err.message;
    }
  };
}

async function deleteInv(id) {
  if (!confirm('¿Eliminar este insumo del inventario?')) return;
  try {
    await api('inv_delete', { id });
    await loadAdminData();
    toast('Insumo eliminado');
    adminInventario();
  } catch (err) {
    toast(err.message);
  }
}

function exportInvCSV() {
  const inv = adminData.inventario || [];
  const header = 'SKU,Nombre,Categoría,Cantidad,Umbral bajo,Caducidad,Estado\n';
  const rows = inv.map(i =>
    [i.sku, `"${i.nombre}"`, `"${i.categoria}"`, i.cantidad, i.umbral_bajo, i.caducidad || '', stockLabel(i).text].join(',')
  ).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'inventario_ondapets.csv';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('CSV descargado');
}

// =========================================================
// ROUTING (public + admin)
// =========================================================
function route() {
  let k = location.hash.slice(1) || 'inicio';

  // Admin routes
  if (adminPages.includes(k)) {
    if (!user()) { go('admin'); return; }
    if (!isAdmin()) { go('admin'); return; }
    document.body.classList.add('admin-mode');
    if (k === 'admin') k = 'admin_citas';
    const adminViews = { admin_citas: adminCitas, admin_expedientes: adminExpedientes, admin_inventario: adminInventario };
    adminViews[k]?.();
    return;
  }

  // Admin login page
  if (k === 'admin') {
    if (user() && isAdmin()) { go('admin_citas'); return; }
    document.body.classList.remove('admin-mode');
    adminLogin();
    return;
  }

  // Public routes — restore public mode
  document.body.classList.remove('admin-mode');

  const privatePages = ['mascotas', 'pedidos'];
  const validPages = ['inicio', 'citas', 'carnet', 'productos', 'catalogo', 'contacto', ...privatePages];

  if (k === 'login' || (privatePages.includes(k) && !user())) {
    afterLogin = k === 'pedidos' ? 'pedidos' : 'mascotas';
    history.replaceState(null, '', '#inicio');
    route();
    login();
    return;
  }

  if (!validPages.includes(k)) k = 'inicio';

  const navItems = [
    ['inicio', 'Inicio'],
    ['citas', 'Citas en vivo'],
    ['carnet', 'Carnet'],
    ['productos', 'Productos']
  ];

  const activeNav = k === 'catalogo' ? 'productos' : k === 'mascotas' ? 'carnet' : k;

  $('#nav').innerHTML =
    navItems
      .map(([id, label]) => `<a class="${activeNav === id ? 'active' : ''}" href="#${id}">${label}</a>`)
      .join('') +
    `<a class="nav-contacto ${k === 'contacto' ? 'active' : ''}" href="#contacto">Contacto</a>` +
    `<span class="nav-util">
      <button type="button" class="nav-pill nav-cart-btn" id="navCart" onclick="showCart()"></button>
      ${user()
        ? `${isAdmin() ? '<a class="nav-pill" href="#admin" style="font-size:12px;">Panel Admin</a>' : ''}
           <button type="button" class="nav-pill" onclick="go('mascotas')">Mi cuenta</button>
           <button type="button" class="nav-pill" onclick="logout()">Salir</button>`
        : `<button type="button" class="nav-pill" onclick="afterLogin=null;login()">Iniciar sesión</button>`}
    </span>`;

  updateNavCart();

  const views = {
    inicio: () => inicio(false),
    citas: () => inicio(true),
    productos,
    catalogo: productos,
    contacto,
    mascotas,
    carnet,
    pedidos
  };
  views[k]();

  main.classList.remove('enter');
  void main.offsetWidth;
  main.classList.add('enter');
  if (k !== 'citas') window.scrollTo(0, 0);
}

async function start() {
  try {
    server = await api('state');
    products.length = 0;
    for (const p of server.products) {
      products[Number(p.id)] = [p.categoria, p.nombre, p.descripcion, Number(p.precio)];
    }
    for (const i of Object.keys(cart)) {
      if (!products[i] || !Number.isInteger(cart[i]) || cart[i] < 1 || cart[i] > 99) delete cart[i];
    }
    save('carrito', cart);

    // If admin, preload admin data
    if (isAdmin()) {
      await loadAdminData();
    }

    window.addEventListener('hashchange', route);
    route();
  } catch (err) {
    main.innerHTML = `<section class="tile"><h2>No se pudo cargar la página</h2><p>${esc(err.message)}</p><button onclick="location.reload()">Reintentar</button></section>`;
  }
}

start();
