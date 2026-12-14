// Deploy as Web App: Execute as Me; access Anyone. Keep Sheet sharing restricted.
const TAB = 'Leads';
function doPost(e) {
 const lock=LockService.getScriptLock(); lock.waitLock(10000);
 try { const ss=SpreadsheetApp.getActiveSpreadsheet(); let sh=ss.getSheetByName(TAB); if(!sh) sh=ss.insertSheet(TAB);
 if(sh.getLastRow()===0){sh.appendRow(['Timestamp','Name','Phone','Email','Business','Industry','Interest','Requirement','Source']);sh.setFrozenRows(1)}
 const d=JSON.parse((e&&e.postData&&e.postData.contents)||'{}'); const clean=v=>String(v==null?'':v).slice(0,5000);
 sh.appendRow([clean(d.timestamp||new Date().toISOString()),clean(d.name),clean(d.phone),clean(d.email),clean(d.business),clean(d.industry),clean(d.interest),clean(d.message),clean(d.source||'Website')]);
 return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
 } finally {lock.releaseLock()}
}
