
const SHEET_NAME = "Abashyigikiye";
const HEADERS = ["Itariki", "Amazina", "Amafaranga (Frw)"];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Google Sheet not connected");

  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.appendRow([new Date(), "Asma Um Al khair", 5000]);

    sheet.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
    sheet.getRange("C:C").setNumberFormat("#,##0");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function doGet(e) {
  try {
    const callback = (e && e.parameter && e.parameter.callback) || "";
    const sheet = getSheet_();

    const lastRow = sheet.getLastRow();

    const rows = lastRow > 1
      ? sheet.getRange(2, 1, lastRow - 1, 3).getValues()
      : [];

    const supporters = rows
      .filter(row => String(row[1]).trim() && Number(row[2]) > 0)
      .map(row => ({
        name: String(row[1]),
        amount: Number(row[2])
      }));

  const result = {
  ok: true,
  supporters: supporters,
  total: supporters.reduce((sum, person) => sum + person.amount, 0)
};

    const json = JSON.stringify(result);

    if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
      return ContentService
        .createTextOutput(callback + "(" + json + ");")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }

    return ContentService
      .createTextOutput(json)
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ok: false, error: error.message})
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    const params = (e && e.parameter) || {};

    if (params.action !== "add") {
      throw new Error("Invalid action");
    }

    const name = String(params.name || "")
      .trim()
      .replace(/\s+/g, " ");

    const amount = Number(params.amount);

    if (!name || name.length > 80 ||
        !Number.isSafeInteger(amount) || amount < 1) {
      throw new Error("Invalid details");
    }

    lock.waitLock(10000);

    getSheet_().appendRow([new Date(), name, amount]);

    return ContentService.createTextOutput("OK");

  } catch (error) {
    return ContentService.createTextOutput("ERROR: " + error.message);

  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
