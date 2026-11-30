function doSearch() {

  const q =

    document
      .getElementById(
        "searchInput"
      )
      ?.value
      ?.toLowerCase()
      ?.trim();

  const resultsBox =
    document.getElementById(
      "searchResults"
    );

  if (!resultsBox) return;

  if (!q) {

    resultsBox.innerHTML =

      `<div class="empty">

        اكتب كلمة للبحث

      </div>`;

    return;
  }

  let html = "";

  let total = 0;

  /* العملاء */

  const clients =

    DB.clients.filter(client =>

      Object.values(client)

        .join(" ")

        .toLowerCase()

        .includes(q)

    );

  if (clients.length) {

    total += clients.length;

    html += `

      <h3>

        العملاء
        (${clients.length})

      </h3>

      <div class="table-container">

      <table>

        <thead>

          <tr>

            <th>#</th>

            <th>الاسم</th>

            <th>الجوال</th>

            <th>المنطقة</th>

            <th>المدينة</th>

          </tr>

        </thead>

        <tbody>

          ${clients.map(c => `

          <tr>

            <td>${c.id || ""}</td>

            <td>${c.name || ""}</td>

            <td>${c.phone || ""}</td>

            <td>${c.region || ""}</td>

            <td>${c.city || ""}</td>

          </tr>

          `).join("")}

        </tbody>

      </table>

      </div>

    `;
  }

  /* العروض */

  const listings =

    DB.listings.filter(listing =>

      Object.values(listing)

        .join(" ")

        .toLowerCase()

        .includes(q)

    );

  if (listings.length) {

    total += listings.length;

    html += `

      <h3>

        العروض والطلبات
        (${listings.length})

      </h3>

      <div class="table-container">

      <table>

        <thead>

          <tr>

            <th>#</th>

            <th>النوع</th>

            <th>المنطقة</th>

            <th>المدينة</th>

            <th>الحي</th>

          </tr>

        </thead>

        <tbody>

          ${listings.map(l => `

          <tr>

            <td>${l.id || ""}</td>

            <td>${l.type || ""}</td>

            <td>${l.region || ""}</td>

            <td>${l.city || ""}</td>

            <td>${l.district || ""}</td>

          </tr>

          `).join("")}

        </tbody>

      </table>

      </div>

    `;
  }

  /* الصفقات */

  const deals =

    DB.deals.filter(deal =>

      Object.values(deal)

        .join(" ")

        .toLowerCase()

        .includes(q)

    );

  if (deals.length) {

    total += deals.length;

    html += `

      <h3>

        الصفقات
        (${deals.length})

      </h3>

      <div class="table-container">

      <table>

        <thead>

          <tr>

            <th>#</th>

            <th>النوع</th>

            <th>المبلغ</th>

            <th>العمولة</th>

          </tr>

        </thead>

        <tbody>

          ${deals.map(d => `

          <tr>

            <td>${d.id || ""}</td>

            <td>${d.type || ""}</td>

            <td>${d.amount || 0}</td>

            <td>${d.commission || 0}</td>

          </tr>

          `).join("")}

        </tbody>

      </table>

      </div>

    `;
  }

  if (!total) {

    resultsBox.innerHTML =

      `<div class="empty">

        لا توجد نتائج

      </div>`;

    return;
  }

  resultsBox.innerHTML =

    `

    <div
      style="
      margin-bottom:15px;
      font-weight:bold;
      color:#27ae60;">

      ✅ عدد النتائج:
      ${total}

    </div>

    ${html}

    `;
}
