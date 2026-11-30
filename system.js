const SUPABASE_URL =
'https://jlvtkghpbdssrjyeeeim.supabase.co';

const SUPABASE_KEY =
'ضع مفتاحك الحالي هنا';

const supabaseClient =
window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

let DB = {
  clients: [],
  listings: [],
  deals: []
};

let locationsData = [];

function go(name) {

  document
    .querySelectorAll('.view')
    .forEach(v =>
      v.classList.remove('active')
    );

  document
    .getElementById('v-' + name)
    .classList.add('active');
}

function v(id) {

  return document
    .getElementById(id)
    .value
    .trim();
}

function n(id) {

  return Math.abs(

    Number(

      document
        .getElementById(id)
        .value

    )

  );
}

function msg(
  key,
  text,
  ok = true
) {

  const el =
    document.getElementById(
      'm-' + key
    );

  el.textContent = text;

  el.className =
    'msg ' +
    (ok ? 'ok' : 'err');

  setTimeout(() => {

    el.className = 'msg';

  }, 3000);
}

function getClientName(id) {

  const c =
    DB.clients.find(
      c =>
      String(c.id) ===
      String(id)
    );

  return c
    ? c.name
    : '⚠️';
}

async function loadData() {

  const { data: c } =
    await supabaseClient
      .from('clients')
      .select('*')
      .order('id');

  const { data: l } =
    await supabaseClient
      .from('listings')
      .select('*')
      .order('id');

  const { data: d } =
    await supabaseClient
      .from('deals')
      .select('*')
      .order('id');

  DB.clients = c || [];
  DB.listings = l || [];
  DB.deals = d || [];

  renderAll();

  refreshSelects();

  updateDashboard();
}

function refreshSelects() {

  const clients =

    '<option value="">اختر</option>' +

    DB.clients.map(c =>

      `<option value="${c.id}">
        ${c.name}
      </option>`

    ).join('');

  document.getElementById(
    'l_client'
  ).innerHTML = clients;

  document.getElementById(
    'd_listing'
  ).innerHTML =

    '<option value="">اختر</option>' +

    DB.listings.map(l =>

      `<option value="${l.id}">
        ${
          l.type === 'offer'
          ? 'عرض'
          : 'طلب'
        }

        #${l.id}
      </option>`

    ).join('');
}

async function delDeal(id) {

  if (!confirm('حذف؟'))
    return;

  await supabaseClient
    .from('deals')
    .delete()
    .eq('id', id);

  await loadData();
}
function renderAll() {

  document.getElementById(
    't-clients'
  ).innerHTML =

  DB.clients.map((c, i) => `

  <tr>

    <td>${i+1}</td>

    <td>${c.id}</td>

    <td>${c.name}</td>

    <td>${c.phone}</td>

    <td>${c.region || '-'}</td>

    <td>${c.city}</td>

    <td>${c.gender || '—'}</td>

    <td>

      <button
        class="btn-del"
        onclick="delClient('${c.id}')">

        حذف

      </button>

    </td>

  </tr>

  `).join('');

  document.getElementById(
    't-deals'
  ).innerHTML =

  DB.deals.map((d,i)=>`

  <tr>

    <td>${i+1}</td>

    <td>#${d.listing_id}</td>

    <td>${d.type}</td>

    <td>${d.amount}</td>

    <td>${d.commission}</td>

    <td>${d.date}</td>

    <td>

      <button
        class="btn-del"
        onclick="delDeal('${d.id}')">

        حذف

      </button>

    </td>

  </tr>

  `).join('');
}

function doSearch() {

  const q =
    v('searchInput')
      .toLowerCase();

  const scope =
    v('searchScope');

  const box =
    document.getElementById(
      'searchResults'
    );

  if (!q) {

    box.innerHTML =
      '<div class="empty">اكتب كلمة للبحث</div>';

    return;
  }

  let html = '';

  let total = 0;

  if (
    scope === 'all' ||
    scope === 'clients'
  ) {

    const rows =
      DB.clients.filter(c =>

        Object.values(c).some(v =>

          String(v)
            .toLowerCase()
            .includes(q)

        )

      );

    if (rows.length) {

      total += rows.length;

      html += `
      <h3>
      العملاء (${rows.length})
      </h3>
      `;

    }
  }

  if (
    scope === 'all' ||
    scope === 'listings'
  ) {

    const rows =
      DB.listings.filter(l =>

        Object.values(l).some(v =>

          String(v)
            .toLowerCase()
            .includes(q)

        )

      );

    if (rows.length) {

      total += rows.length;

      html += `
      <h3>
      العروض والطلبات
      (${rows.length})
      </h3>
      `;

    }
  }

  if (
    scope === 'all' ||
    scope === 'deals'
  ) {

    const rows =
      DB.deals.filter(d =>

        Object.values(d).some(v =>

          String(v)
            .toLowerCase()
            .includes(q)

        )

      );

    if (rows.length) {

      total += rows.length;

      html += `
      <h3>
      الصفقات
      (${rows.length})
      </h3>
      `;

    }
  }

  box.innerHTML =

    total === 0

    ? '<div class="empty">لا توجد نتائج</div>'

    : `
      <div style="color:#27ae60;font-weight:bold">

      ✅ ${total} نتيجة

      </div>

      ${html}
      `;
}

function updateDashboard() {

  document.getElementById(
    'statClients'
  ).textContent =
    DB.clients.length;

  document.getElementById(
    'statOffers'
  ).textContent =
    DB.listings.filter(
      x => x.type === 'offer'
    ).length;

  document.getElementById(
    'statRequests'
  ).textContent =
    DB.listings.filter(
      x => x.type === 'request'
    ).length;

  document.getElementById(
    'statDeals'
  ).textContent =
    DB.deals.length;

  document.getElementById(
    'statCommission'
  ).textContent =

    DB.deals.reduce(

      (sum, d) =>

        sum +
        (
          Number(
            d.commission
          ) || 0
        ),

      0

    ).toLocaleString('ar-SA');
}

async function loadRegions() {

  const { data } =
    await supabaseClient
      .from('locations')
      .select('*');

  locationsData =
    data || [];

  const regions =

    [...new Set(

      locationsData.map(
        x => x.region
      )

    )];

  const clientRegion =
    document.getElementById(
      'c_region'
    );

  const listingRegion =
    document.getElementById(
      'l_region'
    );

  clientRegion.innerHTML =
    '<option value="">اختر المنطقة</option>';

  listingRegion.innerHTML =
    '<option value="">اختر المنطقة</option>';

  regions.forEach(region => {

    clientRegion.innerHTML +=

      `<option value="${region}">
      ${region}
      </option>`;

    listingRegion.innerHTML +=

      `<option value="${region}">
      ${region}
      </option>`;
  });
}

function exportExcel() {

  const wb =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      DB.clients
    ),
    'العملاء'
  );

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      DB.listings
    ),
    'العروض_والطلبات'
  );

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      DB.deals
    ),
    'الصفقات'
  );

  XLSX.writeFile(
    wb,
    'النظام_العقاري.xlsx'
  );
}

window.addEventListener(
  'load',
  async () => {

    await loadData();

    await loadRegions();

  }
);
