URUTONDE RWO GUSHYIGIKIRA UWIZEYIMANA CYNTHIA
================================================

Iyi ni website ya HTML, CSS na JavaScript. Google Sheets ikoreshwa nk'ububiko rusange kugira ngo abantu bose babone urutonde rumwe. Nta PHP cyangwa MySQL.

IBIKENEWE
- Konti ya Google.
- Internet.
- Google Sheets na Google Apps Script (ubuntu ku mikoreshereze isanzwe).

IGICE CYA 1: GUKORA GOOGLE SHEET
1. Injira kuri https://sheets.google.com
2. Kora spreadsheet nshya, uyite "Urutonde rw'ubukwe bwa Cynthia".
3. Muri menu, kanda Extensions > Apps Script.
4. Siba code iriho, ufungure dosiye Code.gs iri muri iyi project, uyikopiye yose uyishyire muri Apps Script.
5. Kanda Save.

IGICE CYA 2: GUTANGA UBURENGANZIRA NO GUSOHORA WEB APP
1. Muri Apps Script, hitamo Deploy > New deployment.
2. Kanda gear icon/Select type, uhitemo Web app.
3. "Execute as": Me.
4. "Who has access": Anyone.
5. Kanda Deploy.
6. Google ishobora kugusaba kwemeza uburenganzira. Kurikiza amabwiriza.
7. Kopiya Web app URL irangira na /exec.

ICYITONDERWA CY'UMUTEKANO:
Iyi URL ni iya rubanda. Abantu bose bashobora kureba urutonde no kongeraho amazina n'amafaranga. Ntushyiremo amakuru y'ibanga. Iyi demo ntifite admin login, guhindura cyangwa gusiba amazina.

IGICE CYA 3: GUHUZA WEBSITE NA GOOGLE SHEETS
1. Fungura script.js.
2. Shaka umurongo utangira na:
   const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
3. Simbuza PASTE... URL wakopiye muri Deploy, usigeho utwugarizo " ".
   Urugero:
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/XXXXX/exec";
4. Save dosiye.

IGICE CYA 4: GUTANGIZA KURI PC
- Kanda kabiri kuri index.html kugira ngo urebe design.
- Kugira ngo uyishyire online, shyira index.html, style.css na script.js kuri static hosting nka GitHub Pages cyangwa Netlify.
- Code.gs iguma muri Google Apps Script; ntuyishyire kuri hosting ya website.

URUTONDE RWA MBERE
Iyo spreadsheet itangiye ubusa, Code.gs ihita ishyiramo:
Asma Um Al khair — 5,000 Frw
Ntukande Run kuri doGet/doPost. Fungura website nyuma yo gukora deployment; spreadsheet izaremwa/igashyirwamo umurongo wa mbere igihe website ibajije urutonde.

KUVUGURURA CODE YA APPS SCRIPT
Nuhindura Code.gs nyuma yo kuyishyira online, jya kuri Deploy > Manage deployments > Edit (ikaramu) > Version: New version > Deploy.

IBYITONDERWA
- Amafaranga yandikwa ni ayo umuntu yiyemeje gutanga; website ntigenzura ko yoherejwe.
- Buri wese ashobora kwiyandikisha inshuro zirenze imwe; nta kwemeza cyangwa kwishyura biri muri iyi website.
- Urutonde rusangirwa n'abantu bose bafite link.
- WhatsApp share ishyiramo link y'urubuga. Ugomba kuba waramaze kuyishyira online kugira ngo abandi bayifungure.
- Niba Google Apps Script ikwereka ikibazo cyo kwinjira/uburenganzira, genzura ko deployment ari "Anyone" kandi ko ukoresha URL ya /exec, atari /dev.
