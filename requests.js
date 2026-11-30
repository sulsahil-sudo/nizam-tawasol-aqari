function loadRequestCities() {

  const region =
    document.getElementById(
      "r_region"
    ).value;

  const citySelect =
    document.getElementById(
      "r_city"
    );

  citySelect.innerHTML =
    `<option value="">
      المدينة
    </option>`;

  const cities =

    [...new Set(

      locationsData

        .filter(
          x =>
            x.region === region
        )

        .map(
          x => x.city
        )

    )];

  cities.forEach(city => {

    citySelect.innerHTML +=

      `<option value="${city}">
        ${city}
      </option>`;

  });
}

function loadRequestDistricts() {

  const region =
    document.getElementById(
      "r_region"
    ).value;

  const city =
    document.getElementById(
      "r_city"
    ).value;

  const districtSelect =
    document.getElementById(
      "r_district"
    );

  districtSelect.innerHTML =
    `<option value="">
      الحي
    </option>`;

  const districts =

    locationsData.filter(

      x =>

        x.region === region &&

        x.city === city

    );

  districts.forEach(item => {

    districtSelect.innerHTML +=

      `<option value="${item.district}">
        ${item.district}
      </option>`;

  });
}

async function saveRequest() {

  const row = {

    client_id:
      v("r_client"),

    property_type:
      v("r_property_type"),

    region:
      v("r_region"),

    city:
      v("r_city"),

    district:
      v("r_district"),

    budget_min:
      n("r_budget_min"),

    budget_max:
      n("r_budget_max"),

    area_min:
      n("r_area_min"),

    rooms:
      n("r_rooms"),

    notes:
      v("r_notes")

  };

  if (

    !row.client_id ||

    !row.property_type ||

    !row.region ||

    !row.city

  ) {

    alert(
      "أكمل البيانات المطلوبة"
    );

    return;
  }

  const { error } =

    await supabaseClient

      .from("requests")

      .insert([row]);

  if (error) {

    alert(
      error.message
    );

    return;
  }

  clearRequestForm();

  await loadData();
}

function clearRequestForm() {

  [
    "r_client",
    "r_property_type",
    "r_region",
    "r_city",
    "r_district",
    "r_budget_min",
    "r_budget_max",
    "r_area_min",
    "r_rooms",
    "r_notes"
  ]

  .forEach(id => {

    const el =
      document.getElementById(id);

    if (!el) return;

    if (
      el.tagName === "SELECT"
    ) {

      el.selectedIndex = 0;

    } else {

      el.value = "";

    }

  });
}

function renderRequests() {

  const table =

    document.getElementById(
      "t-requests"
    );

  if (!table) return;

  table.innerHTML =

    DB.requests.map(

      (r,index)=>`

      <tr>

        <td>${index + 1}</td>

        <td>${r.client_id || ""}</td>

        <td>${r.property_type || ""}</td>

        <td>${r.region || ""}</td>

        <td>${r.city || ""}</td>

        <td>${r.district || ""}</td>

        <td>

          ${r.budget_min || 0}

          -

          ${r.budget_max || 0}

        </td>

        <td>${r.rooms || 0}</td>

        <td>

          <button
            class="btn-del"
            onclick="deleteRequest(${r.id})">

            حذف

          </button>

        </td>

      </tr>

      `

    ).join("");
}

async function deleteRequest(id) {

  if (
    !confirm(
      "حذف الطلب؟"
    )
  ) return;

  const { error } =

    await supabaseClient

      .from("requests")

      .delete()

      .eq(
        "id",
        id
      );

  if (error) {

    alert(
      error.message
    );

    return;
  }

  await loadData();
}
