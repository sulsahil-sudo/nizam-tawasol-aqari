const SUPABASE_URL =
'const SUPABASE_URL = 'https://dqidszdrsmozozxatzlz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_D352-8kPFwD4JJAA7QRybA_QFyEBohq'';


const supabaseClient =
window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

let DB = {

  clients: [],

  listings: [],

  requests: [],

  deals: []

};

let locationsData = [];

function v(id){

  const el =
    document.getElementById(id);

  return el
    ? el.value.trim()
    : "";
}

function n(id){

  const el =
    document.getElementById(id);

  return Number(
    el?.value || 0
  );
}

function go(name){

  document
    .querySelectorAll(".view")
    .forEach(view =>
      view.classList.remove(
        "active"
      )
    );

  document
    .getElementById(
      "v-" + name
    )
    .classList.add(
      "active"
    );

}

async function loadRegions(){

  const { data } =

    await supabaseClient

      .from("locations")

      .select("*");

  locationsData =
    data || [];

  const regions =

    [...new Set(

      locationsData.map(
        x => x.region
      )

    )];

  const ids = [

    "c_region",

    "l_region",

    "r_region"

  ];

  ids.forEach(id=>{

    const select =
      document.getElementById(id);

    if(!select) return;

    select.innerHTML =

      `<option value="">
        المنطقة
      </option>`;

    regions.forEach(region=>{

      select.innerHTML +=

      `<option value="${region}">

        ${region}

      </option>`;

    });

  });
}

async function loadData(){

  const clients =
    await supabaseClient
      .from("clients")
      .select("*")
      .order("id");

  const listings =
    await supabaseClient
      .from("listings")
      .select("*")
      .order("id");

  const requests =
    await supabaseClient
      .from("requests")
      .select("*")
      .order("id");

  const deals =
    await supabaseClient
      .from("deals")
      .select("*")
      .order("id");

  DB.clients =
    clients.data || [];

  DB.listings =
    listings.data || [];

  DB.requests =
    requests.data || [];

  DB.deals =
    deals.data || [];

  if(
    typeof renderClients ===
    "function"
  ){

    renderClients();

  }

  if(
    typeof renderListings ===
    "function"
  ){

    renderListings();

  }

  if(
    typeof renderRequests ===
    "function"
  ){

    renderRequests();

  }

  if(
    typeof renderDeals ===
    "function"
  ){

    renderDeals();

  }

  updateDashboard();

  fillClientSelects();

  fillDealSelects();
}

function updateDashboard(){

  const clients =
    document.getElementById(
      "statClients"
    );

  const listings =
    document.getElementById(
      "statListings"
    );

  const requests =
    document.getElementById(
      "statRequests"
    );

  const deals =
    document.getElementById(
      "statDeals"
    );

  const commission =
    document.getElementById(
      "statCommission"
    );

  if(clients)
    clients.textContent =
      DB.clients.length;

  if(listings)
    listings.textContent =
      DB.listings.length;

  if(requests)
    requests.textContent =
      DB.requests.length;

  if(deals)
    deals.textContent =
      DB.deals.length;

  if(commission)
    commission.textContent =

      DB.deals.reduce(

        (sum,row)=>

          sum +

          (
            Number(
              row.commission
            ) || 0
          ),

        0

      )
      .toLocaleString(
        "ar-SA"
      );
}

function fillClientSelects(){

  const ids = [

    "l_client",

    "r_client"

  ];

  ids.forEach(id=>{

    const select =
      document.getElementById(
        id
      );

    if(!select) return;

    select.innerHTML =

      `<option value="">
      اختر العميل
      </option>`;

    DB.clients.forEach(c=>{

      select.innerHTML +=

      `<option value="${c.id}">

        ${c.name}

      </option>`;

    });

  });
}

function fillDealSelects(){

  const listingSelect =
    document.getElementById(
      "d_listing"
    );

  const requestSelect =
    document.getElementById(
      "d_request"
    );

  if(listingSelect){

    listingSelect.innerHTML =

      `<option value="">
      اختر العرض
      </option>`;

    DB.listings.forEach(item=>{

      listingSelect.innerHTML +=

      `<option value="${item.id}">

        عرض #${item.id}

      </option>`;

    });

  }

  if(requestSelect){

    requestSelect.innerHTML =

      `<option value="">
      اختر الطلب
      </option>`;

    DB.requests.forEach(item=>{

      requestSelect.innerHTML +=

      `<option value="${item.id}">

        طلب #${item.id}

      </option>`;

    });

  }
}

window.addEventListener(

  "load",

  async ()=>{

    await loadRegions();

    await loadData();

  }

);
