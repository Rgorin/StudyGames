/**
 * StudyGames Google Sheets backend.
 * Bind this Apps Script project to the StudyGames Database spreadsheet.
 * Deploy as a Web App: execute as Me, access Anyone.
 *
 * SECURITY: Do not make the spreadsheet public. PINs are HMAC-hashed with a
 * secret pepper kept in Script Properties, and never stored as plaintext.
 * Anyone who knows the web-app URL can make auth attempts; rate-limits apply.
 */
const STUDYGAMES_SHEET_ID = "1wapyKMdMsJfMON22GdYltHOJ23T88ckgwVYEKCTQyN0";
const PIN_LENGTH = 8;
const SESSION_DAYS = 30;
function _db(){return SpreadsheetApp.openById(STUDYGAMES_SHEET_ID);}
function _sheet(name){const s=_db().getSheetByName(name);if(!s)throw Error("missing_sheet");return s;}
function _rows(s){const n=s.getLastRow();return n>1?s.getRange(2,1,n-1,s.getLastColumn()).getValues():[];}
function _json(value){return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);}
function _name(value){const n=String(value||"").trim().replace(/\s+/g," ");return /^[\p{L}\p{N} ._-]{2,32}$/u.test(n)?n:null;}
function _pin(value){return typeof value==="string"&&/^[0-9]{8}$/.test(value)?value:null;}
function _pepper(){
 const props=PropertiesService.getScriptProperties();let p=props.getProperty("STUDYGAMES_SECRET");
 if(p)return p;
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{p=props.getProperty("STUDYGAMES_SECRET");if(!p){p=Utilities.getUuid()+Utilities.getUuid()+Utilities.getUuid();props.setProperty("STUDYGAMES_SECRET",p);}return p;}
 finally{lock.releaseLock();}
}
function _hash(value){const bytes=Utilities.computeHmacSha256Signature(String(value),_pepper());return bytes.map(b=>("0"+((b+256)%256).toString(16)).slice(-2)).join("");}
function _playerByName(name){const key=name.toLocaleLowerCase();const data=_rows(_sheet("Players"));for(let i=0;i<data.length;i++)if(String(data[i][4])===key)return {row:i+2,data:data[i]};return null;}
function _session(token){
 if(typeof token!=="string"||token.length>180||token.length<60)return null;
 const hash=_hash(token),rows=_rows(_sheet("Sessions"));
 for(let i=0;i<rows.length;i++)if(String(rows[i][1])===hash&&Date.parse(String(rows[i][2]))>Date.now())return {id:String(rows[i][0]),row:i+2};
 return null;
}
function _record(id){
 const rows=_rows(_sheet("GameSaves"));
 for(let i=0;i<rows.length;i++)if(String(rows[i][0])===id)return {row:i+2,values:rows[i]};
 return null;
}
function _profile(id){const data=_rows(_sheet("Players"));for(let i=0;i<data.length;i++)if(String(data[i][0])===id)return {row:i+2,name:String(data[i][1])};return null;}
function _sessionToken(id){
 const token=Utilities.getUuid()+"-"+Utilities.getUuid()+"-"+Utilities.getUuid();
 const created=new Date();const expires=new Date(created.getTime()+SESSION_DAYS*86400000);
 _sheet("Sessions").appendRow([id,_hash(token),expires.toISOString(),created.toISOString(),created.toISOString()]);
 return token;
}
function _validateSave(value){
 if(!value||typeof value!=="object"||Array.isArray(value)||value.version!==1)return null;
 const packed=JSON.stringify(value);
 if(packed.length>180000||packed.length<20||!Number.isFinite(value.coins)||value.coins<0||value.coins>1e15)return null;
 if(!value.learning||typeof value.learning!=="object")value.learning={};
 return value;
}
function _writeSave(id,save,revision,existing){
 const s=_sheet("GameSaves"),values=[
 id,Number(save.coins)||0,Number(save.xp)||0,Number(save.answered)||0,
 Number(save.correct)||0,Number(save.streak)||0,
 JSON.stringify(save.buildings||{}),JSON.stringify(save.staff||{}),
 JSON.stringify(save.questionHistory||[]),new Date().toISOString(),
 JSON.stringify(save),revision,JSON.stringify(save.learning||{})
 ];
 if(existing)s.getRange(existing.row,1,1,13).setValues([values]);
 else s.appendRow(values);
}
function _rateLimit(key,failed){
 const cache=CacheService.getScriptCache(),id="auth:"+_hash(key),count=Number(cache.get(id)||0);
 if(failed){cache.put(id,String(count+1),900);return count+1>5;}
 return count>=5;
}
function doGet(){
 try{
  const data=_rows(_sheet("Questions"));
  const questions=data.filter(r=>String(r[0]).trim()&&String(r[11]).toUpperCase()==="TRUE")
   .map(r=>{
    const answers=[r[5],r[6],r[7],r[8]].map(v=>String(v||"").trim()).filter(Boolean);
    const correct="ABCD".indexOf(String(r[9]||"").trim().toUpperCase());
    return {id:String(r[0]).trim(),topic:String(r[2]||"English"),difficulty:["Easy","Medium","Hard"].includes(String(r[3]))?String(r[3]):"Medium",text:String(r[4]||""),answers,correct,explanation:String(r[10]||"")};
   }).filter(q=>q.text&&q.answers.length>=2&&q.correct>=0&&q.correct<q.answers.length);
  return _json({questions});
 }catch(e){return _json({error:"questions_unavailable"});}
}
function doPost(e){
 try{
  if(!e||!e.postData||!e.postData.contents||e.postData.contents.length>190000)return _json({ok:false,error:"invalid_request"});
  const p=JSON.parse(e.postData.contents),action=String(p.action||"");
  if(action==="check"){
   const pin=_pin(p.pin);if(!pin)return _json({ok:false,error:"invalid_pin"});
   const taken=_rows(_sheet("Players")).some(r=>String(r[7])===_hash(pin));
   return _json({ok:true,available:!taken});
  }
  if(action==="create"){
   const name=_name(p.name),pin=_pin(p.pin),save=_validateSave(p.save);
   if(!name||!pin||!save)return _json({ok:false,error:"invalid_profile"});
   const pinLookup=_hash(pin),lock=LockService.getScriptLock();lock.waitLock(20000);
   try{
    if(_playerByName(name))return _json({ok:false,error:"name_taken"});
    if(_rows(_sheet("Players")).some(r=>String(r[7])===pinLookup))return _json({ok:false,error:"pin_taken"});
    const id=Utilities.getUuid(),now=new Date().toISOString(),salt=Utilities.getUuid();
    _sheet("Players").appendRow([id,name,now,now,name.toLocaleLowerCase(),_hash(salt+":"+pin),salt,pinLookup]);
    _writeSave(id,save,1,null);
    return _json({ok:true,id,name,token:_sessionToken(id),revision:1,save});
   }finally{lock.releaseLock();}
  }
  if(action==="login"){
   const name=_name(p.name),pin=_pin(p.pin);
   if(!name||!pin)return _json({ok:false,error:"invalid_profile"});
   const key=name.toLocaleLowerCase();
   if(_rateLimit(key,false))return _json({ok:false,error:"try_later"});
   const player=_playerByName(name);
   if(!player||String(player.data[5])!==_hash(String(player.data[6])+":"+pin)){
    _rateLimit(key,true);return _json({ok:false,error:"invalid_credentials"});
   }
   CacheService.getScriptCache().remove("auth:"+_hash(key));
   const id=String(player.data[0]),rec=_record(id);
   if(!rec)return _json({ok:false,error:"missing_save"});
   _sheet("Players").getRange(player.row,4).setValue(new Date().toISOString());
   return _json({ok:true,id,name:String(player.data[1]),token:_sessionToken(id),revision:Number(rec.values[11])||1,save:JSON.parse(String(rec.values[10]))});
  }
  const session=_session(p.token);
  if(!session)return _json({ok:false,error:"session_expired"});
  if(action==="resume"){
   const player=_profile(session.id),rec=_record(session.id);
   if(!player||!rec)return _json({ok:false,error:"missing_save"});
   return _json({ok:true,id:session.id,name:player.name,revision:Number(rec.values[11])||1,save:JSON.parse(String(rec.values[10]))});
  }
  if(action==="save"){
   const save=_validateSave(p.save);
   if(!save)return _json({ok:false,error:"invalid_save"});
   const lock=LockService.getScriptLock();lock.waitLock(20000);
   try{
    const rec=_record(session.id),revision=rec?(Number(rec.values[11])||1):0;
    if(revision!==Number(p.revision))return _json({ok:false,error:"conflict"});
    _writeSave(session.id,save,revision+1,rec);
    return _json({ok:true,revision:revision+1});
   }finally{lock.releaseLock();}
  }
  if(action==="logout"){
   const rows=_sheet("Sessions");rows.deleteRow(session.row);
   return _json({ok:true});
  }
  return _json({ok:false,error:"unknown_action"});
 }catch(e){return _json({ok:false,error:"server_error"});}
}
