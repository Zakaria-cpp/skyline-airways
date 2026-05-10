let baseFare = 0;
let classMultiplier = 1;
let selectedClass = 'economy';
let bags = 0;
const BAG_PRICE = 30;

// بيانات تجريبية لو فتحت الصفحة مباشرة
const FALLBACK_TRIP = {
  from:     "Cairo",
  to:       "Dubai",
  date:     "5 May 2026",
  airline:  "SkyLine Air",
  depart:   "08:00",
  arrive:   "11:30",
  duration: "3h 30m",
  price:    120,
};

window.addEventListener("DOMContentLoaded", function () {
  // لو مش logged in - روح للـ login
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "index.html";
    return;
  }

  // جيب الـ trip - لو مفيش استخدم الـ fallback
  let trip = null;
  try {
    trip = JSON.parse(localStorage.getItem("selectedTrip"));
  } catch(e) { trip = null; }

  if (!trip) {
    trip = FALLBACK_TRIP;
    localStorage.setItem("selectedTrip", JSON.stringify(trip));
  }

  baseFare = trip.price;

  const infoEl = document.getElementById("tripInfo");
  infoEl.innerHTML = `
    <div class="trip-card">
      <p><strong>From</strong>    <span>${trip.from}</span></p>
      <p><strong>To</strong>      <span>${trip.to}</span></p>
      <p><strong>Date</strong>    <span>${trip.date}</span></p>
      <p><strong>Airline</strong> <span>${trip.airline}</span></p>
      <p><strong>Flight</strong>  <span>${trip.depart} → ${trip.arrive} · ${trip.duration}</span></p>
    </div>
  `;

  document.getElementById("booking-form").style.display = "block";
  updateTotal();
});

function selectClass(el, cls, multiplier) {
  document.querySelectorAll(".class-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  selectedClass = cls;
  classMultiplier = multiplier;
  updateTotal();
}

function changeBags(n) {
  bags = Math.max(0, Math.min(3, bags + n));
  document.getElementById("bag-count").textContent = bags;
  updateTotal();
}

function updateTotal() {
  const classPrice  = Math.round(baseFare * classMultiplier);
  const luggageCost = bags * BAG_PRICE;
  const total       = classPrice + luggageCost;
  const classExtra  = classPrice - baseFare;

  document.getElementById("base-price").textContent   = `$${baseFare}`;
  document.getElementById("class-extra").textContent  = classExtra > 0 ? `+$${classExtra}` : "Included";
  document.getElementById("luggage-cost").textContent = luggageCost > 0 ? `$${luggageCost}` : "$0";
  document.getElementById("total-price").textContent  = `$${total}`;
}

function pay() {
  const fn    = document.getElementById("p-fn").value.trim();
  const ln    = document.getElementById("p-ln").value.trim();
  const email = document.getElementById("p-email").value.trim();
  const ppass = document.getElementById("p-pass").value.trim();

  if (!fn || !ln) {
    showMsg("Please enter your full name.", "error"); return;
  }
  if (!email || !email.includes("@")) {
    showMsg("Please enter a valid email.", "error"); return;
  }

  let trip = null;
  try { trip = JSON.parse(localStorage.getItem("selectedTrip")); } catch(e) {}
  if (!trip) trip = FALLBACK_TRIP;

  const classPrice  = Math.round(baseFare * classMultiplier);
  const luggageCost = bags * BAG_PRICE;

  const bookingData = {
    ...trip,
    passenger:   { firstName: fn, lastName: ln, email, passport: ppass },
    travelClass: selectedClass,
    bags,
    basePrice:   baseFare,
    totalPrice:  classPrice + luggageCost,
  };

  localStorage.setItem("selectedTrip", JSON.stringify(bookingData));

  const btn = document.querySelector(".button");
  btn.innerHTML = '<span class="spinner"></span> Loading...';
  btn.disabled = true;
  btn.style.opacity = "0.7";

  setTimeout(() => { window.location.href = "confirm.html"; }, 800);
}

function showMsg(text, type) {
  const el = document.getElementById("booking-msg");
  el.textContent = text;
  el.className = "msg " + type;
}