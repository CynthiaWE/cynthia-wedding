
/*
  Google Apps Script Web App URL
*/
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwyuLB1hRx5apEbyTR7A5NGBHaaWYIwIpTafmfVtNKCke2d4cwiN2JhpmIHVdp3AGNp/exec";

const form = document.getElementById("signupForm");
const saveButton = document.getElementById("saveButton");
const message = document.getElementById("formMessage");
const listBody = document.getElementById("supportersList");

function money(value) {
  return new Intl.NumberFormat("en-US").format(Number(value) || 0) + " Frw";
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? "#b32645" : "#28734b";
}

function ensureConfigured() {
  return GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/macros/s/") &&
         GOOGLE_SCRIPT_URL.endsWith("/exec");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function loadSupporters() {
  if (!ensureConfigured()) {
    showMessage("Google Sheets ntabwo ihujwe.", true);
    return;
  }

  listBody.innerHTML =
    '<tr><td colspan="3" class="empty">Birimo gufungura urutonde...</td></tr>';

  const callbackName = "supportersCallback";

  window[callbackName] = function(data) {
    delete window[callbackName];

    if (!data || !data.ok) {
      listBody.innerHTML =
        '<tr><td colspan="3" class="empty">Ntibyashobotse gufungura urutonde.</td></tr>';
      return;
    }

    const supporters = data.supporters || [];

    document.getElementById("peopleCount").textContent =
      supporters.length;

    document.getElementById("totalAmount").textContent =
      money(data.total);

    if (!supporters.length) {
      listBody.innerHTML =
        '<tr><td colspan="3" class="empty">Nta muntu uriyandikisha.</td></tr>';
      return;
    }

    listBody.innerHTML = supporters.map((person, index) =>
      `<tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(person.name)}</td>
        <td>${money(person.amount)}</td>
      </tr>`
    ).join("");
  };

  const old = document.getElementById("dataScript");
  if (old) old.remove();

  const script = document.createElement("script");

  script.id = "dataScript";
  script.src =
    `${GOOGLE_SCRIPT_URL}?action=list&callback=${callbackName}&_=${Date.now()}`;

  script.onerror = () => {
    delete window[callbackName];

    listBody.innerHTML =
      '<tr><td colspan="3" class="empty">Habaye ikibazo. Reba URL na Code.gs.</td></tr>';
  };

  document.body.appendChild(script);
}

form.addEventListener("submit", async event => {
  event.preventDefault();

  if (!ensureConfigured()) {
    showMessage("Google Sheets ntabwo ihujwe.", true);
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
    const body = new URLSearchParams({
      action: "add",
      name: name,
      amount: String(amount)
    });

    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: body
    });

    showMessage(
      "Ubusabe bwo kwiyandikisha bwoherejwe. Tegereza gato urebe urutonde."
    );

    form.reset();

    setTimeout(loadSupporters, 3000);
    setTimeout(loadSupporters, 6000);

  } catch (error) {
    showMessage("Ntibyashobotse kohereza. Ongera ugerageze.", true);

  } finally {
    saveButton.disabled = false;
    saveButton.innerHTML = 'SAVE — Iyandikishe <span>♡</span>';
  }
});

document.getElementById("refreshButton")
  .addEventListener("click", loadSupporters);

document.getElementById("shareButton")
  .addEventListener("click", () => {

    const url = window.location.href.split("#")[0];

    const text =
      `Dushyigikire UWIZEYIMANA Cynthia ufite ubukwe le 23/01/2027. Iyandikishe kuri uru rubuga: ${url}`;

    window.open(
      "https://wa.me/?text=" + encodeURIComponent(text),
      "_blank",
      "noopener"
    );
  });

// Load supporters when website opens
loadSupporters();

// Refresh automatically every 30 seconds
setInterval(loadSupporters, 30000);
