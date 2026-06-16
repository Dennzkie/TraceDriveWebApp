const icons = {
  dashboard: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="8" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>',
  car: '<svg viewBox="0 0 24 24"><path d="M7 17h10M5 17H3v-5l2-6h14l2 6v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M6 12h12"/></svg>',
  folder: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16V9"/><path d="M12 16V6"/><path d="M16 16v-4"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 5 6v6c0 4.6 2.9 8 7 9 4.1-1 7-4.4 7-9V6Z"/><path d="m9 12 2 2 4-5"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
};

const incidents = [
  { id: 'TRD-2025-0184', plate: 'NCP 4821', driver: 'Arnel Santos', owner: 'Luzviminda Santos', vehicle: 'Toyota Vios', location: 'Quezon Avenue', date: '2025-05-21', status: 'Under Review', severity: 'High', evidence: 6, officer: 'PO2 D. Castillo', summary: 'Two-vehicle collision near an intersection during heavy traffic.' },
  { id: 'TRD-2025-0172', plate: 'KLM 7308', driver: 'Mara Villanueva', owner: 'Jose Villanueva', vehicle: 'Honda Click', location: 'EDSA Northbound', date: '2025-05-14', status: 'Open', severity: 'Medium', evidence: 4, officer: 'PO1 R. Mendoza', summary: 'Motorcycle sideswipe with minor injuries and dashboard footage attached.' },
  { id: 'TRD-2025-0155', plate: 'BGT 2219', driver: 'Paolo Rivera', owner: 'Northline Logistics', vehicle: 'Isuzu Truck', location: 'Commonwealth Ave', date: '2025-04-30', status: 'Resolved', severity: 'High', evidence: 8, officer: 'PO3 A. Gomez', summary: 'Truck and private vehicle crash with completed investigation report.' },
  { id: 'TRD-2024-0301', plate: 'VXN 9942', driver: 'Kimberly Ramos', owner: 'Kimberly Ramos', vehicle: 'Mitsubishi Mirage', location: 'Aurora Blvd', date: '2024-11-08', status: 'Archived', severity: 'Low', evidence: 2, officer: 'PO2 E. Cruz', summary: 'Minor collision with signed settlement and archived documentation.' },
  { id: 'TRD-2024-0267', plate: 'ZDA 6420', driver: 'Renato Lim', owner: 'BlueCab Transport', vehicle: 'Hyundai Accent', location: 'Katipunan Ave', date: '2024-09-18', status: 'Open', severity: 'Medium', evidence: 5, officer: 'PO1 L. Reyes', summary: 'Passenger vehicle collision under follow-up review.' },
  { id: 'TRD-2023-0192', plate: 'JHP 1187', driver: 'Selene Cruz', owner: 'Selene Cruz', vehicle: 'Nissan Almera', location: 'Taft Avenue', date: '2023-07-02', status: 'Resolved', severity: 'Low', evidence: 3, officer: 'PO2 V. Aquino', summary: 'Rear-end accident with completed insurance documentation.' },
];

const monthly = {
  2025: [12, 18, 21, 16, 28, 24, 17, 20, 26, 19, 22, 25],
  2024: [9, 13, 16, 15, 20, 17, 19, 14, 21, 18, 16, 20],
  2023: [7, 11, 10, 12, 14, 13, 16, 15, 17, 13, 12, 15],
};

const users = [
  ['Cpt. Helena Cruz', 'Administrator', 'Active now'],
  ['PO2 Daniel Castillo', 'Investigator', 'Last active 12 min ago'],
  ['Rina Marcelo', 'Records Officer', 'Last active today'],
  ['PO1 Luis Reyes', 'Investigator', 'Access review pending'],
];

let selectedCase = incidents[0].id;
let currentYear = '2025';

document.querySelectorAll('.icon').forEach((node) => {
  node.innerHTML = icons[node.dataset.icon] || '';
});

function statusClass(status) {
  if (status === 'Under Review') return 'review';
  if (status === 'Resolved') return 'resolved';
  if (status === 'Archived') return 'archived';
  return 'open';
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderMetrics() {
  const open = incidents.filter((item) => item.status === 'Open' || item.status === 'Under Review').length;
  const high = incidents.filter((item) => item.severity === 'High').length;
  const evidence = incidents.reduce((sum, item) => sum + item.evidence, 0);
  const metrics = [
    ['file', 'Total records', '1,284', 'Three-year accident dataset'],
    ['search', 'Active monitoring', open, 'Cases requiring follow-up'],
    ['chart', 'High severity', high, 'Priority incidents this cycle'],
    ['folder', 'Evidence files', evidence, 'Photos, reports, documents'],
  ];

  document.getElementById('metrics').innerHTML = metrics.map(([icon, label, value, text]) => `
    <article class="metric">
      <span class="icon">${icons[icon]}</span>
      <strong>${value}</strong>
      <span>${label}</span>
      <p>${text}</p>
    </article>
  `).join('');
}

function renderChart() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const values = monthly[currentYear];
  const max = Math.max(...values);
  document.getElementById('barChart').innerHTML = values.map((value, index) => `
    <div class="bar" title="${months[index]}: ${value} incidents">
      <span style="height:${Math.round((value / max) * 100)}%"></span>
      <span>${months[index]}</span>
    </div>
  `).join('');
}

function renderStatusList() {
  const statuses = ['Under Review', 'Open', 'Resolved', 'Archived'];
  document.getElementById('statusList').innerHTML = statuses.map((status) => {
    const count = incidents.filter((item) => item.status === status).length;
    const percent = Math.round((count / incidents.length) * 100);
    return `
      <div class="status-row">
        <header><strong>${status}</strong><span>${count} cases</span></header>
        <div class="progress"><span style="width:${percent}%"></span></div>
      </div>
    `;
  }).join('');
}

function renderActivity() {
  document.getElementById('activityList').innerHTML = incidents.slice(0, 4).map((item) => `
    <div class="activity">
      <header><strong>${item.id}</strong><span class="pill ${statusClass(item.status)}">${item.status}</span></header>
      <span>${item.evidence} evidence files linked by ${item.officer}</span>
    </div>
  `).join('');
}

function getFilteredIncidents() {
  const query = document.getElementById('globalSearch').value.trim().toLowerCase();
  const status = document.getElementById('statusFilter')?.value || 'all';
  const severity = document.getElementById('severityFilter')?.value || 'all';

  return incidents.filter((item) => {
    const matchesQuery = !query || [item.id, item.plate, item.driver, item.owner, item.location].some((value) => value.toLowerCase().includes(query));
    const matchesStatus = status === 'all' || item.status === status;
    const matchesSeverity = severity === 'all' || item.severity === severity;
    return matchesQuery && matchesStatus && matchesSeverity;
  });
}

function renderIncidentRows() {
  const rows = getFilteredIncidents();
  document.getElementById('incidentRows').innerHTML = rows.map((item) => `
    <tr data-case="${item.id}" class="${item.id === selectedCase ? 'selected' : ''}">
      <td><strong>${item.id}</strong><br><span>${item.date}</span></td>
      <td>${item.plate}</td>
      <td>${item.driver}</td>
      <td>${item.location}</td>
      <td><span class="pill ${statusClass(item.status)}">${item.status}</span></td>
      <td>${item.severity}</td>
      <td>${item.evidence} files</td>
    </tr>
  `).join('');

  document.querySelectorAll('#incidentRows tr').forEach((row) => {
    row.addEventListener('click', () => {
      selectedCase = row.dataset.case;
      renderIncidentRows();
      renderCaseDetail();
    });
  });
}

function renderCaseDetail() {
  const item = incidents.find((caseItem) => caseItem.id === selectedCase) || incidents[0];
  document.getElementById('caseDetail').innerHTML = `
    <div class="panel-heading">
      <div>
        <span class="mini-label">Selected case</span>
        <h3>${item.id}</h3>
      </div>
      <span class="pill ${statusClass(item.status)}">${item.status}</span>
    </div>
    <div class="detail-stack">
      <p>${item.summary}</p>
      <div class="detail-item"><span>Plate number</span><strong>${item.plate}</strong></div>
      <div class="detail-item"><span>Vehicle</span><strong>${item.vehicle}</strong></div>
      <div class="detail-item"><span>Owner</span><strong>${item.owner}</strong></div>
      <div class="detail-item"><span>Driver</span><strong>${item.driver}</strong></div>
      <div class="detail-item"><span>Location</span><strong>${item.location}</strong></div>
      <div class="detail-item"><span>Assigned officer</span><strong>${item.officer}</strong></div>
      <button class="primary-btn wide" type="button" onclick="showToast('Case timeline opened in frontend demo mode.')">Open timeline</button>
    </div>
  `;
}

function renderVehicles() {
  document.getElementById('vehicleGrid').innerHTML = incidents.map((item) => `
    <article class="vehicle-card">
      <header>
        <strong>${item.plate}</strong>
        <span class="pill ${statusClass(item.status)}">${item.status}</span>
      </header>
      <div class="vehicle-visual" aria-hidden="true"></div>
      <p><strong>${item.vehicle}</strong><br>${item.owner}<br>Last linked case: ${item.id}</p>
    </article>
  `).join('');
}

function renderEvidence() {
  const types = ['Crash scene photos', 'Police blotter PDF', 'Driver statement', 'CCTV screenshot', 'Repair estimate', 'Insurance document'];
  document.getElementById('evidenceGrid').innerHTML = incidents.map((item, index) => `
    <article class="evidence-card">
      <div class="evidence-thumb"><span class="icon">${icons.folder}</span></div>
      <header>
        <strong>${types[index]}</strong>
        <span>${item.evidence} files</span>
      </header>
      <p>${item.id}<br>${item.location}</p>
    </article>
  `).join('');
}

function renderUsers() {
  document.getElementById('userList').innerHTML = users.map(([name, role, status]) => `
    <div>
      <strong>${name}</strong>
      <span>${role} - ${status}</span>
    </div>
  `).join('');
}

function switchView(view) {
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.view === view));
  document.querySelectorAll('[data-view-panel]').forEach((panel) => panel.classList.toggle('active', panel.dataset.viewPanel === view));
  const labels = {
    dashboard: 'Vehicle Accident Tracking',
    incidents: 'Incident Records',
    vehicles: 'Vehicle and Owner Records',
    evidence: 'Evidence Management',
    reports: 'Reports and Analytics',
    access: 'Authentication and Access Control',
  };
  document.getElementById('pageTitle').textContent = labels[view];
  document.querySelector('.sidebar').classList.remove('open');
}

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => switchView(item.dataset.view));
});

document.querySelectorAll('.segmented button').forEach((button) => {
  button.addEventListener('click', () => {
    currentYear = button.dataset.year;
    document.querySelectorAll('.segmented button').forEach((item) => item.classList.toggle('active', item === button));
    renderChart();
  });
});

document.getElementById('globalSearch').addEventListener('input', () => {
  renderIncidentRows();
  if (!document.querySelector('[data-view-panel="incidents"]').classList.contains('active')) {
    switchView('incidents');
  }
});

document.getElementById('statusFilter').addEventListener('change', renderIncidentRows);
document.getElementById('severityFilter').addEventListener('change', renderIncidentRows);

document.getElementById('plateForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const plate = document.getElementById('plateInput').value.trim().toLowerCase();
  const found = incidents.find((item) => item.plate.toLowerCase() === plate);
  if (found) {
    selectedCase = found.id;
    document.getElementById('globalSearch').value = found.plate;
    switchView('incidents');
    renderIncidentRows();
    renderCaseDetail();
    showToast(`${found.plate} matched to ${found.id}.`);
  } else {
    showToast('No matching plate found in the frontend sample dataset.');
  }
});

document.getElementById('newCaseBtn').addEventListener('click', () => {
  document.getElementById('caseModal').showModal();
});

document.getElementById('exportBtn').addEventListener('click', () => {
  showToast('Export prepared as a frontend-only demo action.');
});

document.getElementById('generateReportBtn').addEventListener('click', () => {
  document.getElementById('reportPreview').classList.add('report-preview');
  showToast('Report preview generated without backend storage.');
});

document.querySelector('.mobile-menu').addEventListener('click', () => {
  document.querySelector('.sidebar').classList.add('open');
});

renderMetrics();
renderChart();
renderStatusList();
renderActivity();
renderIncidentRows();
renderCaseDetail();
renderVehicles();
renderEvidence();
renderUsers();
