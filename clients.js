function loadClientCities() {

  const region =
    document.getElementById(
      "c_region"
    ).value;

  const citySelect =
    document.getElementById(
      "c_city"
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

async function saveClient() {

  const row = {

    name:
      v("c_name"),

    phone:
      v("c_phone"),

    region:
      v("c_region"),

    city:
      v("c_city"),

    gender:
      v("c_gender")

  };

  if(
    !row.name ||
    !row.phone ||
    !row.region ||
    !row.city ||
    !row.gender
  ){

    alert(
      "أكمل جميع الحقول"
    );

    return;
  }

  const { error } =

    await supabaseClient

      .from("clients")

      .insert([row]);

  if(error){

    alert(
      error.message
    );

    return;
  }

  document.getElementById(
    "c_name"
  ).value = "";

  document.getElementById(
    "c_phone"
  ).value = "";

  document.getElementById(
    "c_region"
  ).value = "";

  document.getElementById(
    "c_city"
  ).innerHTML =

    `<option value="">
      المدينة
    </option>`;

  document.getElementById(
    "c_gender"
  ).value = "";

  await loadData();
}

function renderClients(){

  const table =

    document.getElementById(
      "t-clients"
    );

  if(!table) return;

  table.innerHTML =

    DB.clients.map(

      (c,index)=>`

      <tr>

        <td>
          ${index+1}
        </td>

        <td>
          ${c.name || ""}
        </td>

        <td>
          ${c.phone || ""}
        </td>

        <td>
          ${c.region || ""}
        </td>

        <td>
          ${c.city || ""}
        </td>

        <td>
          ${c.gender || ""}
        </td>

      </tr>

      `

    ).join("");
}

async function deleteClient(id){

  if(
    !confirm(
      "حذف العميل؟"
    )
  ) return;

  await supabaseClient

    .from("clients")

    .delete()

    .eq(
      "id",
      id
    );

  await loadData();
}
