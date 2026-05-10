// بيانات رحلات وهمية للتجربة
const MOCK_FLIGHTS = [
  { airline: "SkyLine Air",  depart: "08:00", arrive: "11:30", duration: "3h 30m", price: 120 },
  { airline: "Gulf Express", depart: "11:15", arrive: "15:00", duration: "3h 45m", price: 95  },
  { airline: "SkyLine Air",  depart: "14:30", arrive: "17:45", duration: "3h 15m", price: 140 },
  { airline: "NileJet",      depart: "18:00", arrive: "21:30", duration: "3h 30m", price: 85  },
  { airline: "SkyLine Air",  depart: "22:00", arrive: "01:30", duration: "3h 30m", price: 75  },
];

window.addEventListener("DOMContentLoaded", function () {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "index.html";
    return;
  }

  const search = JSON.parse(localStorage.getItem("searchData"));
  if (!search) {
    window.location.href = "search.html";
    return;
  }

  // عرض ملخص البحث
  const summary = document.getElementById("search-summary");
  summary.textContent = `${search.from}  →  ${search.to}  |  ${formatDate(search.date)}`;

  // عرض الرحلات
  const resultsEl = document.getElementById("results");
  resultsEl.innerHTML = "";

  MOCK_FLIGHTS.forEach((flight, index) => {
    const item = document.createElement("div");
    item.className = "result-item";
    item.innerHTML = `
      <div class="result-info">
        <strong style="display:block; font-size:14px; margin-bottom:4px;">${flight.airline}</strong>
        <span>${flight.depart} → ${flight.arrive}  •  ${flight.duration}</span>
      </div>
      <div style="display:flex; align-items:center;">
        <span class="result-price">$${flight.price}</span>
        <button class="result-btn" onclick="selectFlight(${index})">Book</button>
      </div>
    `;
    resultsEl.appendChild(item);
  });
});

function selectFlight(index) {
  const search = JSON.parse(localStorage.getItem("searchData"));
  const flight = MOCK_FLIGHTS[index];

  const trip = {
    from:     search.from,
    to:       search.to,
    date:     formatDate(search.date),
    airline:  flight.airline,
    depart:   flight.depart,
    arrive:   flight.arrive,
    duration: flight.duration,
    price:    flight.price,
  };

  localStorage.setItem("selectedTrip", JSON.stringify(trip));
  window.location.href = "booking.html";
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}