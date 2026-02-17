const baseData = {
  sites: [
    {
      key: 'docklands',
      name: 'Docklands Tower (Liffey Quay)',
      pm: 'Liam Kavanagh',
      scope: '40-storey residential core + slipform',
      burn: '€42k/week formwork',
      needs: ['Peri MAXIMO 300 panels x 18', 'Jump form brackets x 6', 'Tie rods 15m x 60'],
      risk: 'Core jump pour every Thursday',
      status: 'On schedule'
    },
    {
      key: 'greenline',
      name: 'Green Line Depot (Sandyford)',
      pm: 'Grace Dunne',
      scope: 'LUAS maintenance pit slabs + station box',
      burn: '€18k/week formwork',
      needs: ['Framax 270x120 panels x 20', 'Heavy-duty props x 40', 'Timber infill packs x 12'],
      risk: 'Night shifts only – deliveries by 20:00',
      status: 'High night logistics'
    },
    {
      key: 'harbour',
      name: 'Harbour Tanks (Dublin Port)',
      pm: 'Rory Clancy',
      scope: 'Twin 16m dia. water tanks',
      burn: '€24k/week formwork',
      needs: ['PERI RUNDFLEX arcs x 14', 'MK ties x 160', 'Vibration pokers x 3'],
      risk: 'Corrosive salt air – extra maintenance',
      status: 'Watch corrosion'
    }
  ],
  inventory: [
    {
      id: 'frm270x90',
      name: 'Doka Framax Xlife 270×90',
      category: 'Wall panels',
      supplier: 'Doka',
      unitCost: 335,
      unit: 'panel',
      stock: { yard: 56, docklands: 22, greenline: 8, harbour: 0, transit: 10 }
    },
    {
      id: 'frm270x120',
      name: 'Doka Framax Xlife 270×120',
      category: 'Wall panels',
      supplier: 'Doka',
      unitCost: 365,
      unit: 'panel',
      stock: { yard: 34, docklands: 28, greenline: 10, harbour: 6, transit: 0 }
    },
    {
      id: 'periMax300',
      name: 'PERI MAXIMO 300×240',
      category: 'Wall panels',
      supplier: 'PERI',
      unitCost: 420,
      unit: 'panel',
      stock: { yard: 18, docklands: 12, greenline: 0, harbour: 0, transit: 14 }
    },
    {
      id: 'trioColumn',
      name: 'PERI TRIO Column Set 90',
      category: 'Column systems',
      supplier: 'PERI',
      unitCost: 520,
      unit: 'set',
      stock: { yard: 12, docklands: 10, greenline: 6, harbour: 4, transit: 0 }
    },
    {
      id: 'rundflexArc',
      name: 'PERI RUNDFLEX Arc 500',
      category: 'Circular formwork',
      supplier: 'PERI',
      unitCost: 610,
      unit: 'panel',
      stock: { yard: 8, docklands: 0, greenline: 0, harbour: 12, transit: 6 }
    },
    {
      id: 'heavyProp',
      name: 'Doka Eurex 60 4.50 Prop',
      category: 'Shoring',
      supplier: 'Doka',
      unitCost: 145,
      unit: 'prop',
      stock: { yard: 140, docklands: 60, greenline: 45, harbour: 38, transit: 30 }
    },
    {
      id: 'mkTie',
      name: 'MK Tension Rod 15.0',
      category: 'Hardware',
      supplier: 'PERI',
      unitCost: 48,
      unit: 'rod',
      stock: { yard: 260, docklands: 120, greenline: 80, harbour: 150, transit: 60 }
    },
    {
      id: 'timberPack',
      name: '19mm WBP Plywood Pack',
      category: 'Infill timber',
      supplier: 'Irish Timber',
      unitCost: 38,
      unit: 'sheet',
      stock: { yard: 180, docklands: 40, greenline: 56, harbour: 20, transit: 18 }
    }
  ],
  transit: [
    {
      item: 'PERI MAXIMO 300×240',
      qty: 14,
      from: 'Main Yard',
      to: 'Docklands Tower',
      eta: '2026-02-18 06:00',
      mode: 'Low-loader',
      status: 'On the M50'
    },
    {
      item: 'RUNDFLEX arcs',
      qty: 6,
      from: 'PERI Rental Limerick',
      to: 'Harbour Tanks',
      eta: '2026-02-19 11:00',
      mode: 'Artic + escort',
      status: 'Loaded / awaiting ferry slot'
    }
  ],
  ledger: [
    {
      date: '2026-02-12',
      type: 'Purchase',
      vendor: 'Doka Ireland - PO2744',
      description: 'Framax Xlife refacing kit + ties',
      site: 'Yard',
      amount: 18650
    },
    {
      date: '2026-02-14',
      type: 'Hire',
      vendor: 'PERI Rental',
      description: 'RUNDFLEX arcs 16wk hire',
      site: 'Harbour Tanks',
      amount: 7420
    },
    {
      date: '2026-02-15',
      type: 'Transport',
      vendor: 'OReilly Haulage',
      description: 'Night delivery Docklands',
      site: 'Docklands Tower',
      amount: 980
    }
  ]
};

const STORAGE_KEY = 'jobdone-logistics';

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return baseData;
  try {
    const parsed = JSON.parse(stored);
    return {
      ...baseData,
      inventory: parsed.inventory || baseData.inventory,
      ledger: parsed.ledger || baseData.ledger
    };
  } catch (err) {
    console.warn('Failed to parse stored data', err);
    return baseData;
  }
}

let data = loadState();

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ inventory: data.inventory, ledger: data.ledger })
  );
}

const overviewEl = document.getElementById('overview');
const projectsEl = document.getElementById('projects');
const inventoryTableBody = document.querySelector('#inventoryTable tbody');
const categoryFilter = document.getElementById('categoryFilter');
const transitList = document.getElementById('transitList');
const ledgerList = document.getElementById('ledgerList');
const lastSync = document.getElementById('last-sync');
const transferForm = document.getElementById('transferForm');
const ledgerForm = document.getElementById('ledgerForm');
const transferMsg = document.getElementById('transferMsg');
const ledgerMsg = document.getElementById('ledgerMsg');
const transferItemSelect = document.getElementById('transferItem');

function formatEUR(value) {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(value);
}

function refreshTimestamp() {
  const now = new Date();
  lastSync.textContent = now.toLocaleString('en-IE', {
    hour12: false
  });
}

function renderOverview() {
  const totalValue = data.inventory.reduce((acc, item) => {
    const totalQty = Object.values(item.stock).reduce((s, q) => s + q, 0);
    return acc + totalQty * item.unitCost;
  }, 0);

  const transitQty = data.inventory.reduce((acc, item) => acc + item.stock.transit, 0);
  const hireSpend = data.ledger
    .filter((entry) => entry.type === 'Hire')
    .reduce((acc, entry) => acc + entry.amount, 0);

  const lowItems = data.inventory.filter((item) => item.stock.yard < 15);

  const cards = [
    {
      label: 'Inventory value',
      value: formatEUR(totalValue),
      note: 'Owned + on hire'
    },
    {
      label: 'Units in transit',
      value: transitQty,
      note: 'Deliveries booked'
    },
    {
      label: 'Hire spend (MTD)',
      value: formatEUR(hireSpend),
      note: 'PERI / Doka rental'
    },
    {
      label: 'Low yard stock',
      value: lowItems.length,
      note: 'Below 15 units in yard'
    }
  ];

  overviewEl.innerHTML = cards
    .map(
      (card) => `
      <article class="card">
        <span class="label">${card.label}</span>
        <strong>${card.value}</strong>
        <small>${card.note}</small>
      </article>
    `
    )
    .join('');
}

function renderProjects() {
  projectsEl.innerHTML = data.sites
    .map(
      (site) => `
      <article class="project-card">
        <h3>${site.name}</h3>
        <div class="meta">${site.scope}</div>
        <div class="meta">PM: ${site.pm} • ${site.burn}</div>
        <ul class="requirements">
          ${site.needs.map((n) => `<li>${n}</li>`).join('')}
        </ul>
        <p class="meta">Risk: ${site.risk}</p>
        <span class="badge">${site.status}</span>
      </article>
    `
    )
    .join('');
}

function populateFilter() {
  const categories = [...new Set(data.inventory.map((item) => item.category))];
  categoryFilter.innerHTML = '<option value="all">All categories</option>' +
    categories.map((cat) => `<option value="${cat}">${cat}</option>`).join('');
}

function renderInventory(filter = 'all') {
  const items = data.inventory.filter((item) => filter === 'all' || item.category === filter);
  inventoryTableBody.innerHTML = items
    .map((item) => {
      const total = Object.values(item.stock).reduce((acc, qty) => acc + qty, 0);
      const lowClass = item.stock.yard < 15 ? 'low' : '';
      return `
        <tr>
          <td>
            <strong>${item.name}</strong>
            <div class="meta">${item.category}</div>
          </td>
          <td>${item.supplier}</td>
          <td>${formatEUR(item.unitCost)}</td>
          <td class="${lowClass}">${item.stock.yard}</td>
          <td>${item.stock.docklands}</td>
          <td>${item.stock.greenline}</td>
          <td>${item.stock.harbour}</td>
          <td>${item.stock.transit}</td>
          <td>${total}</td>
        </tr>
      `;
    })
    .join('');
}

function renderTransit() {
  transitList.innerHTML = data.transit
    .map(
      (load) => `
      <li>
        <strong>${load.item}</strong>
        <span>${load.qty} units • ${load.mode}</span>
        <span>From ${load.from} → ${load.to}</span>
        <span>ETA ${load.eta} • ${load.status}</span>
      </li>
    `
    )
    .join('');
}

function renderLedger() {
  ledgerList.innerHTML = data.ledger
    .map(
      (entry) => `
      <li>
        <strong>${entry.type} • ${formatEUR(entry.amount)}</strong>
        <span>${entry.date} — ${entry.description}</span>
        <span>${entry.vendor} → ${entry.site}</span>
      </li>
    `
    )
    .join('');
}

function populateTransferItems() {
  transferItemSelect.innerHTML = data.inventory
    .map((item) => `<option value="${item.id}">${item.name}</option>`)
    .join('');
}

function init() {
  refreshTimestamp();
  renderOverview();
  renderProjects();
  populateFilter();
  renderInventory();
  renderTransit();
  renderLedger();
  populateTransferItems();
}

categoryFilter.addEventListener('change', (e) => {
  renderInventory(e.target.value);
});

document.getElementById('refreshSites').addEventListener('click', () => {
  const moods = ['On schedule', 'Crew request pending', 'Needs attention'];
  data.sites = data.sites.map((site) => {
    const shuffleNeeds = [...site.needs].sort(() => Math.random() - 0.5);
    return {
      ...site,
      status: moods[Math.floor(Math.random() * moods.length)],
      needs: shuffleNeeds
    };
  });
  renderProjects();
});

transferForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(transferForm);
  const itemId = formData.get('item');
  const from = formData.get('from');
  const to = formData.get('to');
  const qty = Number(formData.get('qty'));

  if (from === to) {
    transferMsg.textContent = 'Select two different locations.';
    transferMsg.style.color = 'var(--danger)';
    return;
  }

  const item = data.inventory.find((inv) => inv.id === itemId);
  if (!item) return;
  if (item.stock[from] < qty) {
    transferMsg.textContent = 'Insufficient stock at origin.';
    transferMsg.style.color = 'var(--danger)';
    return;
  }

  item.stock[from] -= qty;
  item.stock[to] += qty;
  saveState();
  renderInventory(categoryFilter.value);
  renderOverview();
  transferMsg.textContent = `Logged transfer of ${qty} ${item.unit}(s).`;
  transferMsg.style.color = 'var(--accent)';
  transferForm.reset();
});

ledgerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(ledgerForm);
  const entry = {
    date: new Date().toISOString().slice(0, 10),
    type: formData.get('type'),
    vendor: formData.get('vendor'),
    description: formData.get('description'),
    site: formData.get('site'),
    amount: Number(formData.get('amount'))
  };
  data.ledger.unshift(entry);
  saveState();
  renderLedger();
  renderOverview();
  ledgerMsg.textContent = 'Ledger updated.';
  ledgerMsg.style.color = 'var(--accent)';
  ledgerForm.reset();
});

init();
