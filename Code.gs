const SHEET_NAME = "Abashyigikiye";
const HEADERS = ["Itariki", "Amazina", "Amafaranga (Frw)"];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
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
  const callback = (e && e.parameter && e.parameter.callback) || "";
  const sheet = getSheet_();
  const rows = sheet.getLastRow() > 1
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 3).getValues()
    : [];
  const supporters = rows
    .filter(row => String(row[1]).trim() && Number(row[2]) > 0)
    .map(row => ({name: String(row[1]), amount: Number(row[2])}));
  const result = {
    ok: true,
    supporters: supporters,
    total: supporters.reduce((sum, person) => sum + person.amount, 0)
  };
  const json = JSON.stringify(result);
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const params = (e && e.parameter) || {};
    if (params.action !== "add") throw new Error("Invalid action");
    const name = String(params.name || "").trim().replace(/\s+/g, " ");
    const amount = Number(params.amount);
    if (!name || name.length > 80 || !Number.isSafeInteger(amount) || amount < 1) {
      throw new Error("Invalid details");
    }
    getSheet_().appendRow([new Date(), name, amount]);
    return ContentService.createTextOutput("OK");
  } catch (error) {
    return ContentService.createTextOutput("ERROR: " + error.message);
  }
}
