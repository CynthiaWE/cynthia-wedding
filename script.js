/*
  Shyiramo URL ya Google Apps Script Web App hano.
  Urugero: https://script.google.com/macros/s/....../exec
*/
const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";

const form = document.getElementById("signupForm");
const saveButton = document.getElementById("saveButton");
const message = document.getElementById("formMessage");
const listBody = document.getElementById("supportersList");

function money(value) {
  return new Intl.NumberFormat("en-US").format(Number(value) || 0) + " Frw";
}
function showMessage(text, isError=false) {
  message.textContent = text;
  message.style.color = isError ? "#b32645" : "#28734b";
}
function ensureConfigured() {
  return GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/") &&
         !GOOGLE_SCRIPT_URL.includes("PASTE_YOUR");
}

function loadSupporters() {
  if (!ensureConfigured()) {
    listBody.innerHTML = '<tr><td colspan="3" class="empty">Banza uhuze website na Google Sheets ukurikije amabwiriza ari muri README.</td></tr>';
    document.getElementById("peopleCount").textContent = "—";
    document.getElementById("totalAmount").textContent = "—";
    return;
  }
  const callbackName = "supportersCallback";
  window[callbackName] = function(data) {
    delete window[callbackName];
    if (!data || !data.ok) {
      listBody.innerHTML = '<tr><td colspan="3" class="empty">Ntibyashobotse gufungura urutonde. Ongera ugerageze.</td></tr>';
      return;
    }
    const supporters = data.supporters || [];
    document.getElementById("peopleCount").textContent = supporters.length;
    document.getElementById("totalAmount").textContent = money(data.total);
    if (!supporters.length) {
      listBody.innerHTML = '<tr><td colspan="3" class="empty">Nta muntu uriyandikisha.</td></tr>';
      return;
    }
    listBody.innerHTML = supporters.map((person, index) =>
      `<tr><td>${index + 1}</td><td>${escapeHtml(person.name)}</td><td>${money(person.amount)}</td></tr>`
    ).join("");
  };
  const old = document.getElementById("dataScript");
  if (old) old.remove();
  const script = document.createElement("script");
  script.id = "dataScript";
  script.src = `${GOOGLE_SCRIPT_URL}?action=list&callback=${callbackName}&_=${Date.now()}`;
  script.onerror = () => {
    listBody.innerHTML = '<tr><td colspan="3" class="empty">Habaye ikibazo cyo gufungura urutonde. Reba internet cyangwa URL.</td></tr>';
  };
  document.body.appendChild(script);
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!ensureConfigured()) {
    showMessage("Banza uhuze Google Sheets ukurikije README.", true);
    return;
  }
  const name = document.getElementById("fullName").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!name || !Number.isSafeInteger(amount) || amount < 1) {
    showMessage("Andika amazina n'amafaranga ariyo.", true);
    return;
  }
  saveButton.disabled = true;
  saveButton.textContent = "Birimo kubikwa...";
  showMessage("");
  try {
    // no-cors is used for Google's cross-origin form POST. The result is confirmed
    // by reloading the shared list after the request has been sent.
    const body = new URLSearchParams({action:"add", name, amount:String(amount)});
    await fetch(GOOGLE_SCRIPT_URL, {
      method:"POST",
      mode:"no-cors",
      headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},
      body
    });
    showMessage("Ohereje ubusabe bwo kwiyandikisha. Reba urutonde nyuma y'amasegonda make.");
    form.reset();
    setTimeout(loadSupporters, 2500);
    setTimeout(loadSupporters, 5000);
  } catch (error) {
    showMessage("Ntibyashobotse kohereza. Ongera ugerageze.", true);
  } finally {
    saveButton.disabled = false;
    saveButton.innerHTML = 'SAVE — Iyandikishe <span>♡</span>';
  }
});

document.getElementById("refreshButton").addEventListener("click", loadSupporters);
document.getElementById("shareButton").addEventListener("click", () => {
  const url = window.location.href.split("#")[0];
  const text = `Dushyigikire UWIZEYIMANA Cynthia ufite ubukwe le 23/01/2027. Iyandikishe kuri uru rubuga: ${url}`;
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
});

loadSupporters();
