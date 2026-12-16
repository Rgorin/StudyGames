import {useEffect,useRef,useState,type Dispatch,type SetStateAction} from "react";
import {freshSave,type Save} from "./game";
export type Session={id:string;name:string;token:string};
export type SyncStatus="local"|"connecting"|"saved"|"saving"|"offline"|"conflict";
type Reply={ok:boolean;error?:string;id?:string;name?:string;token?:string;save?:Save;revision?:number;available?:boolean};
export const errorMessage=(code?:string)=>({
not_configured:"Cloud profiles are not connected to Google Sheets yet. Check the setup instructions.",
service_unavailable:"Cloud connection unavailable. Your game still saves on this device.",
invalid_request:"Invalid request. Please try again.",
invalid_profile:"Use a 2–32 character name and an 8-digit PIN.",
invalid_pin:"Enter exactly 8 numbers.",
name_taken:"That profile name is already in use.",
pin_taken:"That PIN is already taken. Choose another.",
invalid_credentials:"Name or PIN is incorrect.",
try_later:"Too many attempts. Try again in 15 minutes.",
session_expired:"Your session expired. Open your profile again.",
conflict:"Your progress changed on another device. Reload the cloud save before continuing.",
server_error:"The profile service encountered a problem.",
invalid_save:"This save couldn't be uploaded.",
payload_too_large:"Your save is too large to sync.",
missing_save:"The profile does not have a readable game save.",
unsynced_changes:"Your latest changes could not be saved. Reconnect before switching profiles or signing out."
} as Record<string,string>)[code||""]||"Couldn't connect to your profile.";
export async function profileRequest(payload:Record<string,unknown>):Promise<Reply>{
 const response=await fetch("/api/profile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),cache:"no-store",keepalive:JSON.stringify(payload).length<60000});
 let data:Reply;
 try{data=await response.json();}
 catch{throw Error("service_unavailable");}
 if(!response.ok)throw Error(data.error||"service_unavailable");
 return data;
}
const SESSION_KEY="studygames-profile-session";
const SYNC_KEY="studygames-sync-checkpoint";
function checkpoint(id:string,revision:number,snapshot:string){try{localStorage.setItem(SYNC_KEY,JSON.stringify({id,revision,snapshot}))}catch{}}
function storedSession():Session|null{try{const s=JSON.parse(localStorage.getItem(SESSION_KEY)||"null");return s&&typeof s.id==="string"&&typeof s.name==="string"&&typeof s.token==="string"?s:null}catch{return null}}
export function useCloudProfile(save:Save,setSave:Dispatch<SetStateAction<Save>>,enabled=true){
 const [session,setSession]=useState<Session|null>(()=>enabled?storedSession():null);
 const [status,setStatus]=useState<SyncStatus>(session?"connecting":"local");
 const sessionRef=useRef(session),saveRef=useRef(save),ready=useRef(false),inFlight=useRef(false),revision=useRef(0),lastSent=useRef("");
 saveRef.current=save;sessionRef.current=session;
 const adopt=(data:Reply)=>{
  if(!data.ok||!data.id||!data.name||!data.token||!data.save||!Number.isInteger(data.revision))throw Error(data.error||"server_error");
  const s:Session={id:data.id,name:data.name,token:data.token};
  localStorage.setItem(SESSION_KEY,JSON.stringify(s));
  sessionRef.current=s;ready.current=true;revision.current=data.revision!;
  lastSent.current=JSON.stringify(data.save);checkpoint(s.id,revision.current,lastSent.current);saveRef.current=data.save;
  setSession(s);setSave(data.save);setStatus("saved");
 };
 const resume=async():Promise<boolean>=>{
  const s=sessionRef.current;if(!s)return false;
  ready.current=false;setStatus("connecting");
  try{
   const data=await profileRequest({action:"resume",token:s.token});
   if(!data.ok)throw Error(data.error||"server_error");
   if(sessionRef.current?.token!==s.token)return false;
   let cached:any=null;try{cached=JSON.parse(localStorage.getItem(SYNC_KEY)||"null")}catch{}
   if(cached?.id===s.id&&cached.revision===data.revision&&data.save){revision.current=data.revision!;lastSent.current=cached.snapshot;ready.current=true;setStatus("saving");return sync();}
   adopt({...data,token:s.token});return true;
  }catch(err){
   if(sessionRef.current?.token!==s.token)return false;
   if(err instanceof Error&&err.message==="session_expired"){
    localStorage.removeItem(SESSION_KEY);sessionRef.current=null;setSession(null);setStatus("local");
   }else setStatus("offline");
   return false;
  }
 };
 useEffect(()=>{if(sessionRef.current)void resume();},[]);
 const create=async(name:string,pin:string)=>{
  const data=await profileRequest({action:"create",name,pin,save:saveRef.current});
  if(!data.ok)throw Error(data.error||"server_error");
  adopt(data);
  return data.name||name;
 };
 const login=async(name:string,pin:string)=>{
  const data=await profileRequest({action:"login",name,pin});
  if(!data.ok)throw Error(data.error||"server_error");
  adopt(data);
  return data.name||name;
 };
 const sync=async():Promise<boolean>=>{
  const s=sessionRef.current;
  if(!s||!ready.current||inFlight.current)return false;
  const snapshot=JSON.stringify(saveRef.current);
  if(snapshot===lastSent.current)return true;
  inFlight.current=true;setStatus("saving");
  try{
   const data=await profileRequest({action:"save",token:s.token,revision:revision.current,save:saveRef.current});
   if(sessionRef.current?.token!==s.token)return false;
   if(!data.ok){
    if(data.error==="conflict"){ready.current=false;setStatus("conflict");return false;}
    throw Error(data.error||"server_error");
   }
   if(!Number.isInteger(data.revision))throw Error("server_error");
   revision.current=data.revision!;lastSent.current=snapshot;checkpoint(s.id,revision.current,snapshot);setStatus("saved");return true;
  }catch{
   if(sessionRef.current?.token===s.token)setStatus("offline");
   return false;
  }finally{inFlight.current=false;}
 };
 useEffect(()=>{
  const id=window.setInterval(()=>{void sync()},10000);
  const online=()=>{if(ready.current)void sync();else if(sessionRef.current)void resume()};
  window.addEventListener("online",online);
  window.addEventListener("pagehide",onExit);
  function onExit(){void sync()}
  const onHide=()=>{if(document.visibilityState==="hidden")void sync()};
  document.addEventListener("visibilitychange",onHide);
  return()=>{clearInterval(id);window.removeEventListener("online",online);window.removeEventListener("pagehide",onExit);document.removeEventListener("visibilitychange",onHide)};
 },[]);
 useEffect(()=>{
  if(!ready.current)return;
  const id=window.setTimeout(()=>{void sync()},1300);
  return()=>clearTimeout(id);
 },[save.space,save.answered,save.library,save.staff,save.buildings,save.rewardLevel,save.learning]);
 const retry=async():Promise<boolean>=>ready.current?sync():resume();
 const reset=async()=>{
  const fresh=freshSave(),s=sessionRef.current;
  if(s){if(!ready.current||inFlight.current)throw Error("service_unavailable");
   inFlight.current=true;
   try{const d=await profileRequest({action:"save",token:s.token,revision:revision.current,save:fresh});
    if(!d.ok){if(d.error==="conflict"){ready.current=false;setStatus("conflict")}throw Error(d.error||"server_error")}
    if(!Number.isInteger(d.revision))throw Error("server_error");revision.current=d.revision!;lastSent.current=JSON.stringify(fresh);checkpoint(s.id,revision.current,lastSent.current);setStatus("saved");
   }finally{inFlight.current=false;}
  }
  saveRef.current=fresh;setSave(fresh);
 };
 const logout=async()=>{
  const s=sessionRef.current;
  if(s){if(!(await sync()))throw Error("unsynced_changes");
   const reply=await profileRequest({action:"logout",token:s.token});if(!reply.ok)throw Error(reply.error||"service_unavailable");}
  ready.current=false;sessionRef.current=null;revision.current=0;lastSent.current="";
  localStorage.removeItem(SESSION_KEY);localStorage.removeItem(SYNC_KEY);localStorage.removeItem("studyworlds-save-v1");
  setSession(null);setStatus("local");setSave(freshSave());
 };
 return {session,status,create,login,logout,resume,sync,retry,reset};
}
