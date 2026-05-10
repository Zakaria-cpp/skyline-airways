let selectedPayment = "card";

window.addEventListener("DOMContentLoaded", function () {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "index.html";
    return;
  }

  const trip = JSON.parse(localStorage.getItem("selectedTrip"));
  const infoEl = document.getElementById("tripInfo");

  if (!trip) {
    window.location.href = "search.html";
    return;
  }

  infoEl.innerHTML = `
    <div class="trip-card" style="margin-bottom:20px;">
      <p><strong>Route</strong>   <span>${trip.from} → ${trip.to}</span></p>
      <p><strong>Date</strong>    <span>${trip.date}</span></p>
      <p><strong>Flight</strong>  <span>${trip.airline} • ${trip.depart} – ${trip.arrive}</span></p>
      <p><strong>Total</strong>   <span style="color:var(--accent); font-weight:600; font-size:16px;">$${trip.price}</span></p>
    </div>
  `;
});

function selectPay(el, method) {
  document.querySelectorAll(".pay-option").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  selectedPayment = method;

  const cardForm = document.getElementById("card-form");
  cardForm.classList.toggle("active", method === "card");
}

function formatCard(input) {
  let val = input.value.replace(/\D/g, "").substring(0, 16);
  input.value = val.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(input) {
  let val = input.value.replace(/\D/g, "").substring(0, 4);
  if (val.length >= 2) val = val.substring(0, 2) + "/" + val.substring(2);
  input.value = val;
}

function processPayment() {
  const trip = JSON.parse(localStorage.getItem("selectedTrip"));

  // Validation للكارت
  if (selectedPayment === "card") {
    const name   = document.getElementById("card-name").value.trim();
    const number = document.getElementById("card-number").value.replace(/\s/g, "");
    const expiry = document.getElementById("card-expiry").value.trim();
    const cvv    = document.getElementById("card-cvv").value.trim();

    if (!name) {
      showMsg("Please enter cardholder name.", "error"); return;
    }
    if (number.length !== 16) {
      showMsg("Please enter a valid 16-digit card number.", "error"); return;
    }
    if (expiry.length !== 5) {
      showMsg("Please enter a valid expiry date (MM/YY).", "error"); return;
    }
    if (cvv.length !== 3) {
      showMsg("Please enter a valid 3-digit CVV.", "error"); return;
    }
  }

  // تغيير الزرار
  const btn = document.getElementById("pay-btn");
  btn.disabled = true;
  btn.value = "Processing...";
  btn.style.opacity = "0.7";

  // محاكاة عملية الدفع
  setTimeout(() => {
    const ref = generateRef();

    // حفظ الحجز
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.push({
      ...trip,
      paymentMethod: selectedPayment,
      ref: ref,
      bookedAt: new Date().toISOString()
    });
    localStorage.setItem("bookings", JSON.stringify(bookings));
    localStorage.removeItem("selectedTrip");

    // إظهار شاشة التأكيد
    document.getElementById("main-content").style.display = "none";
    const confirmScreen = document.getElementById("confirm-screen");
    confirmScreen.classList.add("active");

    document.getElementById("booking-ref-num").textContent = ref;
    document.getElementById("confirm-trip-info").innerHTML = `
      <div class="trip-card">
        <p><strong>Route</strong>  <span>${trip.from} → ${trip.to}</span></p>
        <p><strong>Date</strong>   <span>${trip.date}</span></p>
        <p><strong>Flight</strong> <span>${trip.airline} • ${trip.depart} – ${trip.arrive}</span></p>
        <p><strong>Paid</strong>   <span style="color:var(--success);">$${trip.price} ✓</span></p>
      </div>
    `;
  }, 1800);
}

function generateRef() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let ref = "SKY-";
  for (let i = 0; i < 6; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

function showMsg(text, type) {
  const el = document.getElementById("pay-msg");
  el.textContent = text;
  el.className = "msg " + type;
}