function toggleListingFields() {

  const t = v('l_type');

  document.getElementById(
    'offerPriceGroup'
  ).style.display =
    t === 'offer'
      ? 'block'
      : 'none';

  document.getElementById(
    'requestBudgetGroup'
  ).style.display =
    t === 'request'
      ? 'grid'
      : 'none';
}

function checkListingForm() {

  const type =
    v('l_type');

  const client =
    v('l_client');

  const propType =
    v('l_property_type');

  const city =
    v('l_city');

  const district =
    v('l_district');

  let valid =
    !!(
      type &&
      client &&
      propType &&
      city &&
      district
    );

  if (type === 'offer') {

    valid =
      valid &&
      !!n('l_price');

  } else {

    valid =
      valid &&
      !!n('l_budget_min') &&
      !!n('l_budget_max');

  }

  document.getElementById(
    'btn-save-listing'
  ).disabled = !valid;
}

async function saveListing() {

  const type =
    v('l_type');

  const row = {

    type,

    client_id:
      v('l_client'),

    property_type:
      v('l_property_type'),

    city:
      v('l_city'),

    district:
      v('l_district'),

    rooms:
      n('l_rooms') || null,

    area:
      n('l_area') || null

  };

  if (type === 'offer') {

    row.price =
      n('l_price');

  } else {

    row.budget_min =
      n('l_budget_min');

    row.budget_max =
      n('l_budget_max');

  }

  const { data, error } =
    await supabaseClient
      .from('listings')
      .insert([row])
      .select()
      .single();

  if (error)
    return msg(
      'listings',
      '❌ ' + error.message,
      false
    );

  console.log(data);

  await loadData();

  [
    'l_city',
    'l_district',
    'l_rooms',
    'l_area',
    'l_price',
    'l_budget_min',
    'l_budget_max'
  ].forEach(f => {

    const el =
      document.getElementById(f);

    if (el) el.value = '';

  });

  document.getElementById(
    'btn-save-listing'
  ).disabled = true;

  msg(
    'listings',
    '✅ تم الحفظ'
  );
}

function loadListingCities() {

  const region =
    document.getElementById(
      'l_region'
    ).value;

  const citySelect =
    document.getElementById(
      'l_city'
    );

  citySelect.innerHTML =
    '<option value="">اختر المدينة</option>';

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
      'l_region'
    ).value;

  const city =
    document.getElementById(
      'l_city'
    ).value;

  const districtSelect =
    document.getElementById(
      'l_district'
    );

  districtSelect.innerHTML =
    '<option value="">اختر الحي</option>';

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

async function delListing(id) {

  if (!confirm('حذف؟'))
    return;

  await supabaseClient
    .from('listings')
    .delete()
    .eq('id', id);

  await loadData();
}
