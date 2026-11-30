async function loadListingRegions() {

  const regionSelect =
    document.getElementById(
      "l_region"
    );

  if (!regionSelect) return;

  const regions =

    [...new Set(

      locationsData.map(
        x => x.region
      )

    )];

  regionSelect.innerHTML =
    `<option value="">
      المنطقة
    </option>`;

  regions.forEach(region => {

    regionSelect.innerHTML +=

    `<option value="${region}">
      ${region}
    </option>`;

  });
}

function loadListingCities() {

  const region =
    document.getElementById(
      "l_region"
    ).value;

  const citySelect =
    document.getElementById(
      "l_city"
    );

  if (!citySelect) return;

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

function loadListingDistricts() {

  const region =
    document.getElementById(
      "l_region"
    ).value;

  const city =
    document.getElementById(
      "l_city"
    ).value;

  const districtSelect =
    document.getElementById(
      "l_district"
    );

  if (!districtSelect) return;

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

async function saveListing() {

  const row = {

    type:
      v("l_type"),

    client_id:
      v("l_client"),

    region:
      v("l_region"),

    city:
      v("l_city"),

    district:
      v("l_district"),

    price:
      n("l_price"),

    area:
      n("l_area"),

    rooms:
      n("l_rooms")

  };

  if (

    !row.type ||

    !row.client_id ||

    !row.region ||

    !row.city ||

    !row.district

  ) {

    alert(
      "أكمل البيانات"
    );

    return;
  }

  const { error } =

    await supabaseClient

      .from("listings")

      .insert([row]);

  if (error) {

    alert(
      error.message
    );

    return;
  }

  await loadData();

  clearListingForm();
}

function clearListingForm() {

  [
    "l_region",
    "l_city",
    "l_district",
    "l_price",
    "l_area",
    "l_rooms"
  ]

  .forEach(id => {

    const el =
      document.getElementById(id);

    if (!el) return;

    if (

      el.tagName ===
      "SELECT"

    ) {

      el.selectedIndex = 0;

    } else {

      el.value = "";

    }

  });
}

function renderListings() {

  const table =
    document.getElementById(
      "t-listings"
    );

  if (!table) return;

  table.innerHTML =

    DB.listings.map(

      (l, index) =>

      `

      <tr>

        <td>
          ${index + 1}
        </td>

        <td>
          ${l.type || ""}
        </td>

        <td>
          ${l.region || ""}
        </td>

        <td>
          ${l.city || ""}
        </td>

        <td>
          ${l.district || ""}
        </td>

        <td>
          ${l.price || 0}
        </td>

        <td>
          ${l.area || 0}
        </td>

        <td>
          ${l.rooms || 0}
        </td>

        <td>

          <button
            class="btn-del"
            onclick="deleteListing(${l.id})">

            حذف

          </button>

        </td>

      </tr>

      `

    ).join("");
}

async function deleteListing(id) {

  if (
    !confirm("حذف السجل؟")
  ) return;

  await supabaseClient

    .from("listings")

    .delete()

    .eq(
      "id",
      id
    );

  await loadData();
}
