const SUPABASE_URL =
"ضع_رابط_مشروع_سبابيس";

const SUPABASE_KEY =
"ضع_المفتاح_هنا";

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

function go(name){

  document
    .querySelectorAll(".view")
    .forEach(v =>
      v.classList.remove("active")
    );

  document
    .getElementById("v-" + name)
    .classList.add("active");

}

function v(id){

  return document
    .getElementById(id)
    .value
    .trim();

}

function n(id){

  return Number(

    document
      .getElementById(id)
      .value

  ) || 0;

}

function msg(
  key,
  text,
  ok = true
){

  const el =
    document.getElementById(
      "m-" + key
    );

  if(!el) return;

  el.textContent = text;

  el.className =
    "msg " +
    (ok ? "ok" : "err");

  setTimeout(()=>{

    el.className = "msg";

  },3000);
}

async function loadData(){

  const clientsResult =
    await supabaseClient
      .from("clients")
      .select("*")
      .order("id");

  const listingsResult =
    await supabaseClient
      .from("listings")
      .select("*")
      .order("id");

  const dealsResult =
    await supabaseClient
      .from("deals")
      .select("*")
      .order("id");

  DB.clients =
    clientsResult.data || [];

  DB.listings =
    listingsResult.data || [];

  DB.deals =
    dealsResult.data || [];

  renderClients();

  updateDashboard();
}

function updateDashboard(){

  const statClients =
    document.getElementById(
      "statClients"
    );

  const statOffers =
    document.getElementById(
      "statOffers"
    );

  const statRequests =
    document.getElementById(
      "statRequests"
    );

  const statDeals =
    document.getElementById(
      "statDeals"
    );

  if(statClients)
    statClients.textContent =
      DB.clients.length;

  if(statOffers)
    statOffers.textContent =

      DB.listings.filter(
        x => x.type === "offer"
      ).length;

  if(statRequests)
    statRequests.textContent =

      DB.listings.filter(
        x => x.type === "request"
      ).length;

  if(statDeals)
    statDeals.textContent =
      DB.deals.length;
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

  const clientRegion =
    document.getElementById(
      "c_region"
    );

  if(clientRegion){

    clientRegion.innerHTML =
      `<option value="">
        المنطقة
      </option>`;

    regions.forEach(region=>{

      clientRegion.innerHTML +=

      `<option value="${region}">
        ${region}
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
