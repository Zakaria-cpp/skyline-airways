// حماية الصفحة — لو مش logged in يرجع للـ login
window.addEventListener("DOMContentLoaded", function () {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "index.html";
  }

  // حط تاريخ النهارده كـ minimum
  const dateInput = document.getElementById("travel-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
  dateInput.value = today;
});

function swapCities() {
  const f = document.getElementById("from");
  const t = document.getElementById("to");
  const tmp = f.value;
  f.value = t.value;
  t.value = tmp;
}

function searchTrips(e) {
  e.preventDefault();

  const from = document.getElementById("from").value.trim();
  const to   = document.getElementById("to").value.trim();
  const date = document.getElementById("travel-date").value;

  if (!from || !to || !date) {
    showMsg("search-msg", "Please fill in all fields.", "error");
    return;
  }

  if (from.toLowerCase() === to.toLowerCase()) {
    showMsg("search-msg", "From and To cannot be the same city.", "error");
    return;
  }

  // حفظ بيانات البحث
  localStorage.setItem("searchData", JSON.stringify({ from, to, date }));

  window.location.href = "results.html";
}

function showMsg(id, text, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = "msg " + type;
}