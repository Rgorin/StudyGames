import {useEffect,useState,type FormEvent} from "react";
import {Check,Cloud,CloudOff,Eye,EyeOff,LockKeyhole,UserRound,ArrowLeft,X} from "lucide-react";
import {profileRequest,errorMessage,type Session,type SyncStatus} from "./cloud";

type Props={session:Session|null;status:SyncStatus;onClose:()=>void;
 onCreate:(name:string,pin:string)=>Promise<string>;onLogin:(name:string,pin:string)=>Promise<string>;
 onLogout:()=>Promise<void>;onSync:()=>Promise<boolean>;onReload:()=>Promise<boolean>;onWelcome:(message:string)=>void};
type Mode="start"|"create"|"open"|"account";
export default function ProfileDialog(p:Props){
 const [mode,setMode]=useState<Mode>(p.session?"account":"start");
 const [name,setName]=useState(""),[pin,setPin]=useState(""),[showPin,setShowPin]=useState(false);
 const [availability,setAvailability]=useState<"idle"|"checking"|"free"|"taken"|"error">("idle");
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 useEffect(()=>{if(mode!=="create"||!/^[0-9]{8}$/.test(pin)){setAvailability("idle");return;}
  setAvailability("checking");let active=true;
  const timer=setTimeout(()=>{profileRequest({action:"check",pin}).then(d=>{if(active)setAvailability(d.ok?(d.available?"free":"taken"):"error")}).catch(()=>{if(active)setAvailability("error")})},550);
  return()=>{active=false;clearTimeout(timer)};
 },[pin,mode]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="Escape"&&!busy)p.onClose()};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[busy,p.onClose]);
 const change=(next:Mode)=>{setMode(next);setError("");setAvailability("idle");setName("");setPin("");setShowPin(false)};
 const submit=async(e:FormEvent)=>{
  e.preventDefault();setError("");
  if(name.trim().length<2||name.trim().length>32){setError("Name must be 2–32 characters.");return}
  if(!/^[0-9]{8}$/.test(pin)){setError("Your PIN must have exactly 8 numbers.");return}
  if(mode==="create"&&availability==="taken"){setError("That PIN is taken. Choose another.");return}
  setBusy(true);
  try{
   const found=mode==="create"?await p.onCreate(name.trim(),pin):await p.onLogin(name.trim(),pin);
   p.onWelcome(mode==="create"?"Profile created — progress saved for "+found:"Welcome back, "+found+"!");
   p.onClose();
  }catch(err){setError(errorMessage(err instanceof Error?err.message:"server_error"))}
  finally{setBusy(false)}
 };
 return <div className="profile-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget&&!busy)p.onClose()}}>
  <section className="profile-dialog" role="dialog" aria-modal="true" aria-label="StudyGames profiles">
   <div className="profile-dialog-head"><div className="profile-symbol"><Cloud size={24}/></div><button className="profile-icon-button" onClick={p.onClose} aria-label="Close profile window"><X size={20}/></button></div>
   {mode==="start"?<>
    <h2>Save your progress</h2><p className="profile-lead">Create a profile once, then open it on any device to pick up your library and learning history where you left off.</p>
    <div className="profile-options">
     <button onClick={()=>change("open")}><span className="profile-option-icon"><UserRound/></span><strong>Open a profile</strong><small>Already have one? Enter your name and PIN.</small></button>
     <button onClick={()=>change("create")}><span className="profile-option-icon"><LockKeyhole/></span><strong>Create a profile</strong><small>Choose a name and an available 8-digit PIN.</small></button>
    </div>
    {p.session&&<button className="profile-link" onClick={()=>change("account")}>Back to {p.session.name}'s account</button>}
   </>:mode==="account"&&p.session?<>
    <h2>Welcome, {p.session.name}</h2><p className="profile-lead">Your library, coins, furniture, XP and question statuses are linked to this profile.</p>
    <div className="profile-cloud-state">{p.status==="saved"?<Check size={18}/>:p.status==="offline"||p.status==="conflict"?<CloudOff size={18}/>:<Cloud size={18}/>}
     <span>{p.status==="saved"?"Progress saved to Google Sheets":p.status==="saving"?"Saving progress…":p.status==="connecting"?"Connecting to your profile…":p.status==="conflict"?"A newer save exists on another device":p.status==="offline"?"Cloud connection interrupted":"Local progress"}</span></div>
    {p.status==="conflict"&&<p className="profile-warning">Your current device has an older version. Reloading the cloud save replaces unsynced changes on this device.</p>}
    {p.status==="offline"&&<p className="profile-warning">Your game keeps saving locally. Your browser still saves locally. Reconnecting may replace unsynced changes with the cloud version.</p>}
    <button className="profile-primary" disabled={busy||p.status==="connecting"} onClick={async()=>{setBusy(true);try{const ok=await (p.status==="conflict"?p.onReload():p.onSync());if(!ok)setError("Unable to sync right now. Your progress remains in this browser.");else setError("")}catch(e){setError(errorMessage(e instanceof Error?e.message:"server_error"))}finally{setBusy(false)}}}>{p.status==="conflict"?"Reload cloud save":p.status==="offline"?"Reconnect":"Save progress now"}</button>
    <div className="profile-account-actions"><button disabled={busy} onClick={async()=>{setBusy(true);try{if(await p.onSync())change("start");else setError(errorMessage("unsynced_changes"))}catch(e){setError(errorMessage(e instanceof Error?e.message:"server_error"))}finally{setBusy(false)}}}>Switch profile</button><button disabled={busy} onClick={async()=>{setBusy(true);try{await p.onLogout();p.onWelcome("Signed out. Local guest game started.");change("start")}catch(e){setError(errorMessage(e instanceof Error?e.message:"server_error"))}finally{setBusy(false)}}}>Sign out</button></div>{error&&<div className="profile-error" role="alert">{error}</div>}
   </>:<>
    <button className="profile-back" onClick={()=>change("start")}><ArrowLeft size={16}/> Back</button>
    <h2>{mode==="create"?"Create your profile":"Open your profile"}</h2>
    <p className="profile-lead">{mode==="create"?"Your current library progress will be uploaded when you create this profile.":"Enter the same name and PIN you used before. Your saved game will open on this device."}</p>
    <form onSubmit={submit} className="profile-form">
     <label htmlFor="profile-name">Profile name</label>
     <input id="profile-name" autoFocus autoComplete="username" value={name} onChange={e=>{setName(e.target.value);setError("")}} maxLength={32} placeholder="Your name" required/>
     <label htmlFor="profile-pin">8-digit PIN</label>
     <div className="profile-pin-field"><input id="profile-pin" type={showPin?"text":"password"} inputMode="numeric" autoComplete={mode==="create"?"new-password":"current-password"} maxLength={8} value={pin} onChange={e=>{setPin(e.target.value.replace(/\D/g,"").slice(0,8));setError("")}} placeholder="••••••••" required/>
      <button type="button" title={showPin?"Hide PIN":"Show PIN"} aria-label={showPin?"Hide PIN":"Show PIN"} onClick={()=>setShowPin(v=>!v)}>{showPin?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
     {mode==="create"&&<div className={"pin-availability "+availability} aria-live="polite">{availability==="idle"?"Enter 8 numbers to check availability.":availability==="checking"?"Checking PIN availability…":availability==="free"?"This PIN is available.":availability==="taken"?"That PIN is already in use.":"Couldn't check right now."}</div>}
     {error&&<div className="profile-error" role="alert">{error}</div>}
     <button className="profile-primary" type="submit" disabled={busy||(mode==="create"&&(availability==="checking"||availability==="taken"))}>{busy?"Connecting…":mode==="create"?"Create & save profile":"Open & load progress"}</button>
    </form>
    <p className="profile-privacy">Keep your PIN private. It is not displayed in Google Sheets, and without a recovery method a lost PIN cannot currently be reset.</p>
   </>}
  </section>
 </div>;
}
