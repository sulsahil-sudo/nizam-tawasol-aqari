async function saveDeal() {

  const row = {

    listing_id:
      v("d_listing"),

    type:
      v("d_type"),

    amount:
      n("d_amount"),

    commission:
      n("d_commission"),

    date:
      new Date()
        .toISOString()
        .split("T")[0]

  };

  if (

    !row.listing_id ||

    !row.amount

  ) {

    alert(
      "أكمل البيانات المطلوبة"
    );

    return;
  }

  const { error } =

    await supabaseClient

      .from("deals")

      .insert([row]);

  if (error) {

    alert(
      error.message
    );

    return;
  }

  clearDealForm();

  await loadData();
}

function clearDealForm() {

  const amount =
    document.getElementById(
      "d_amount"
    );

  const commission =
    document.getElementById(
      "d_commission"
    );

  if (amount)
    amount.value = "";

  if (commission)
    commission.value = "";
}

function renderDeals() {

  const table =
    document.getElementById(
      "t-deals"
    );

  if (!table) return;

  table.innerHTML =

    DB.deals.map(

      (deal, index) =>

      `

      <tr>

        <td>
          ${index + 1}
        </td>

        <td>
          ${deal.listing_id || ""}
        </td>

        <td>
          ${deal.type || ""}
        </td>

        <td>
          ${deal.amount || 0}
        </td>

        <td>
          ${deal.commission || 0}
        </td>

        <td>
          ${deal.date || ""}
        </td>

        <td>

          <button

            class="btn-del"

            onclick="deleteDeal(${deal.id})">

            حذف

          </button>

        </td>

      </tr>

      `

    ).join("");
}

async function deleteDeal(id) {

  if (
    !confirm(
      "حذف الصفقة؟"
    )
  ) return;

  const { error } =

    await supabaseClient

      .from("deals")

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

function fillDealListings() {

  const select =
    document.getElementById(
      "d_listing"
    );

  if (!select) return;

  select.innerHTML =

    `<option value="">
      اختر السجل
    </option>`;

  DB.listings.forEach(item => {

    select.innerHTML +=

      `<option value="${item.id}">

        #${item.id}

        -

        ${item.city || ""}

      </option>`;

  });
}
