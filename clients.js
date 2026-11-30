function checkClientForm() {

  const name = v('c_name');
  const phone = v('c_phone');
  const city = v('c_city');
  const gender = v('c_gender');

  const validPhone =
    phone === '1111111111' ||
    (phone.length === 10 &&
     phone.startsWith('05'));

  document.getElementById(
    'btn-save-client'
  ).disabled =
    !(
      name &&
      validPhone &&
      city &&
      gender
    );
}

function openClientModal() {

  document.getElementById(
    'clientModal'
  ).style.display = 'flex';

  document.getElementById(
    'new_c_name'
  ).value = '';

  document.getElementById(
    'new_c_phone'
  ).value = '';

  document.getElementById(
    'new_c_city'
  ).value = '';

  document.getElementById(
    'new_c_gender'
  ).value = '';
}

function closeClientModal() {

  document.getElementById(
    'clientModal'
  ).style.display = 'none';
}

async function saveNewClient() {

  const name =
    document.getElementById(
      'new_c_name'
    ).value.trim();

  const gender =
    document.getElementById(
      'new_c_gender'
    ).value;

  if (!name || !gender)
    return alert(
      'اكتب الاسم واختر الجنس'
    );

  const row = {

    name,

    phone:
      document.getElementById(
        'new_c_phone'
      ).value.trim(),

    city:
      document.getElementById(
        'new_c_city'
      ).value.trim(),

    gender

  };

  const { error } =
    await supabaseClient
      .from('clients')
      .insert([row]);

  if (error)
    return alert(
      '❌ خطأ: ' +
      error.message
    );

  await loadData();

  closeClientModal();

  alert(
    '✅ تم حفظ العميل'
  );
}

async function saveClient() {

  const row = {

    name: v('c_name'),

    phone:
      v('c_phone') ||
      '1111111111',

    email:
      v('c_email'),

    region:
      v('c_region'),

    city:
      v('c_city'),

    gender:
      v('c_gender'),

    phone_verified: false,

    email_verified: false,

    client_status: 'جديد'

  };

  const { error } =
    await supabaseClient
      .from('clients')
      .insert([row]);

  if (error)
    return msg(
      'clients',
      '❌ ' + error.message,
      false
    );

  await loadData();

  [
    'c_name',
    'c_phone',
    'c_email',
    'c_city'
  ].forEach(f => {

    const el =
      document.getElementById(f);

    if (el) el.value = '';

  });

  document.getElementById(
    'c_region'
  ).value = '';

  document.getElementById(
    'c_gender'
  ).value = '';

  document.getElementById(
    'btn-save-client'
  ).disabled = true;

  msg(
    'clients',
    '✅ تم الحفظ'
  );
}

function loadClientCities() {

  const region =
    document.getElementById(
      'c_region'
    ).value;

  const citySelect =
    document.getElementById(
      'c_city'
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

  checkClientForm();
}

async function delClient(id) {

  if (!confirm('حذف؟'))
    return;

  await supabaseClient
    .from('clients')
    .delete()
    .eq('id', id);

  await loadData();
}
