import {useEffect,useRef,useState} from "react";
import {ArrowLeft,BookOpen,Check,ChevronRight,Coins,GraduationCap,HelpCircle,Home,Lock,Maximize2,Minus,Plus,RotateCcw,Settings2,ShoppingBag,Star,Users,Volume2,VolumeX,X,Zap} from "lucide-react";
import {BUILDINGS,STAFF,QUESTIONS,WORLD_INFO,loadSave,rate,price,nextQuestion,type Save,type Building,type Staff,type Question} from "./game";

type Screen="worlds"|"library";type Panel="build"|"staff"|"study"|"settings"|null;
const fmt=(n:number)=>Math.floor(n).toLocaleString("en-US");
function PixelWorld({save,zoom}:{save:Save;zoom:number}) {
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const el=canvas.current;if(!el)return;const ctx=el.getContext("2d");if(!ctx)return;
  const W=800,H=560,T=24;
  const rand=(x:number,y:number)=>((x*928371+y*12377+9157)%97)/97;
  const rect=(x:number,y:number,w:number,h:number,color:string)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
  ctx.clearRect(0,0,W,H);rect(0,0,W,H,"#8fbd80");
  // Pixel grass with a subtle living texture.
  for(let y=0;y<H;y+=12)for(let x=0;x<W;x+=12){const v=rand(x,y);if(v>.70)rect(x+4,y+3,5,4,v>.87?"#a4cc8f":"#80ae74");if(v<.07)rect(x+6,y+3,3,3,"#e9d08a");}
  // Walkways lead from the gate into the library.
  rect(365,0,70,560,"#d8c59a");rect(0,270,800,60,"#d8c59a");
  for(let y=0;y<560;y+=24)rect(390,y+7,20,3,"#bca880");
  for(let x=0;x<800;x+=28)rect(x+9,295,14,3,"#bca880");
  // Outer grounds and a walled rectangular library floor, with layered walls.
  rect(106,80,588,392,"#56614f");rect(112,72,576,388,"#e6d1aa");
  rect(120,87,560,360,"#bd936a");
  for(let y=95;y<441;y+=24)for(let x=126;x<674;x+=24)rect(x,y,22,22,(Math.floor(x/24)+Math.floor(y/24))%2?"#e2c7a0":"#e9d2af");
  rect(112,74,576,18,"#7d5545");rect(112,74,576,6,"#b87958");rect(112,74,18,374,"#865e49");rect(670,74,18,374,"#865e49");
  rect(112,435,246,16,"#825944");rect(444,435,244,16,"#825944");
  rect(358,440,86,14,"#b98961");rect(369,454,64,20,"#f7e6bd");
  // Windows with deep blue glass.
  for(let x=165;x<=625;x+=115){rect(x,75,45,12,"#efd9a7");rect(x+4,75,37,8,"#8ec4c7");rect(x+21,75,3,10,"#f7e5c5");}
  for(let y=135;y<418;y+=116){rect(113,y,12,48,"#f7e3b6");rect(116,y+4,7,40,"#79bdc1");rect(676,y,10,48,"#f7e3b6");rect(677,y+4,7,40,"#79bdc1");}
  // Decorative outside vegetation, trees and lanterns.
  const tree=(x:number,y:number)=>{rect(x+10,y+23,9,18,"#76563c");rect(x+1,y+8,28,27,"#386e4a");rect(x+4,y+1,22,26,"#4d8d5d");rect(x+8,y+4,8,7,"#73ad70");};
  [[25,25],[740,25],[27,482],[741,483],[30,147],[744,160],[34,370],[745,367]].forEach(([x,y])=>tree(x,y));
  for(const b of BUILDINGS){const level=save.buildings[b.id];const x=130+b.x*24,y=95+b.y*19,w=b.w*24,h=b.h*20;
   if(!level){rect(x+2,y+3,w,h,"#cfb58f");ctx.strokeStyle="#bba17e";ctx.setLineDash([6,5]);ctx.strokeRect(x+2,y+3,w,h);ctx.setLineDash([]);continue;}
   rect(x+3,y+7,w,h,"#785b45");rect(x,y,w,h,b.color);
   rect(x,y,w,7,"#e6c398");rect(x+5,y+11,w-10,h-18,"#563c37");
   if(b.id==="shelf"||b.id==="archive"||b.id==="wing"){
    for(let i=0;i<Math.max(2,Math.floor(w/14));i++){const c=["#b6d2a5","#e6a579","#90b4c7","#e3d68e","#bb94b7"][i%5];rect(x+9+i*12,y+17,9,21,c);}
    rect(x+6,y+39,w-12,4,"#aa7953");
   }else if(b.id==="desk"){rect(x+7,y+22,w-14,18,"#dcb47d");rect(x+13,y+16,14,9,"#f8e7bb");}
   else if(b.id==="reading"){rect(x+12,y+15,25,25,"#71a796");rect(x+17,y+18,16,13,"#f6dbad");rect(x+44,y+21,23,16,"#db9b78");}
   else if(b.id==="printing"){rect(x+12,y+14,w-24,24,"#b0b6ba");rect(x+17,y+7,w-34,12,"#f5e7bf");}
   rect(x+1,y+h-7,w-2,7,"#a27852");
   ctx.font="bold 10px monospace";ctx.textAlign="center";ctx.fillStyle="#fff6de";ctx.fillText("LV "+level,x+w/2,y+h-10);
  }
  // Moving-people silhouettes, using subtle deterministic positions by hired count.
  const employeeCount=STAFF.reduce((n,s)=>n+save.staff[s.id],0);
  for(let i=0;i<Math.min(employeeCount,20);i++){const x=159+(i*79)%480,y=170+(i*61)%245;rect(x+1,y+12,10,4,"#6f5a50");rect(x+3,y,7,7,["#f0c59a","#d49d74","#eac9ac"][i%3]);rect(x+1,y+7,11,10,["#648db2","#a16b86","#689275","#bb9869"][i%4]);rect(x+2,y+18,3,4,"#4b4f62");rect(x+9,y+18,3,4,"#4b4f62");}
  // Entrance and signage.
  rect(320,15,160,34,"#654a40");rect(326,21,148,22,"#eacb93");ctx.fillStyle="#5e463c";ctx.font="bold 13px monospace";ctx.textAlign="center";ctx.fillText("GRAND LIBRARY",400,37);
  rect(360,473,80,20,"#936e53");rect(368,480,64,5,"#e2d1aa");
 },[save.buildings,save.staff]);
 return <div className="pixel-wrap"><canvas ref={canvas} width={800} height={560} style={{transform:`scale(${zoom})`}} role="img" aria-label="Top-down pixel-art library with purchased rooms, trees, paths and staff"/><div className="canvas-vignette"/></div>;
}
function App(){
 const [save,setSave]=useState<Save>(loadSave),[screen,setScreen]=useState<Screen>("worlds"),[panel,setPanel]=useState<Panel>(null),[zoom,setZoom]=useState(1),[sound,setSound]=useState(false),[q,setQ]=useState<Question>(()=>nextQuestion([])),[chosen,setChosen]=useState<number|null>(null),[earned,setEarned]=useState<number|null>(null),[toast,setToast]=useState("");
 const latest=useRef(save);latest.current=save;
 useEffect(()=>{const id=setInterval(()=>{setSave(old=>({...old,coins:old.coins+rate(old)}));},1000);return()=>clearInterval(id)},[]);
 useEffect(()=>{localStorage.setItem("studyworlds-save-v1",JSON.stringify({...save,lastSaved:Date.now()}));},[save]);
 useEffect(()=>{if(!toast)return;const timeout=setTimeout(()=>setToast(""),2800);return()=>clearTimeout(timeout)},[toast]);
 const notify=(t:string)=>setToast(t);
 const purchase=(b:Building)=>{const lv=save.buildings[b.id];const cost=price(b,lv);if(lv>=b.max)return notify("Fully upgraded!");if(b.requires&&!save.buildings[b.requires])return notify("Unlock the previous room first.");if(save.coins<cost)return notify("Not enough coins yet.");setSave(s=>({...s,coins:s.coins-cost,buildings:{...s.buildings,[b.id]:s.buildings[b.id]+1}}));notify(lv===0?`${b.name} built!`:`${b.name} upgraded!`);};
 const hire=(staff:Staff)=>{const count=save.staff[staff.id],cost=Math.floor(staff.cost*Math.pow(1.5,count));if(staff.required&&!save.buildings[staff.required])return notify("Build the required room first.");if(save.coins<cost)return notify("Not enough coins yet.");setSave(s=>({...s,coins:s.coins-cost,staff:{...s.staff,[staff.id]:s.staff[staff.id]+1}}));notify(`${staff.name} hired!`);};
 const answer=(i:number)=>{if(chosen!==null)return;const right=i===q.correct;const reward=right?(q.difficulty==="Hard"?180:q.difficulty==="Medium"?120:80)+Math.min(save.streak,10)*15:0;setChosen(i);setEarned(reward);setSave(s=>({...s,coins:s.coins+reward,xp:s.xp+(right?25:5),answered:s.answered+1,correct:s.correct+(right?1:0),streak:right?s.streak+1:0,questionHistory:[...s.questionHistory.slice(-30),q.id]}));};
 const next=()=>{setQ(nextQuestion(save.questionHistory,q.id));setChosen(null);setEarned(null);};
 const lvl=Math.floor(save.xp/250)+1;
 return <div className="app">
  <header className="topbar"><div className="brand" onClick={()=>{setScreen("worlds");setPanel(null)}} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"){setScreen("worlds");setPanel(null)}}}><div className="brand-icon">✦</div><div><strong>STUDY<span>WORLDS</span></strong><small>LEARN · BUILD · GROW</small></div></div><div className="top-stats"><div className="stat-pill gold"><Coins size={17}/><b>{fmt(save.coins)}</b><small>COINS</small></div><div className="stat-pill"><Zap size={17}/><b>+{fmt(rate(save))}/s</b><small>INCOME</small></div><div className="stat-pill"><Star size={17}/><b>LVL {lvl}</b><small>{save.xp%250}/250 XP</small></div></div><button className="iconbtn" onClick={()=>setPanel("settings")} aria-label="Settings"><Settings2 size={21}/></button></header>
  {screen==="worlds"?<main className="hub"><div className="eyebrow">YOUR ADVENTURE STARTS HERE</div><h1>Choose your <em>world.</em></h1><p>Every subject is a new world to build. Answer questions, earn coins, hire workers and grow something amazing.</p><div className="world-grid">{WORLD_INFO.map(w=><button key={w.id} className={w.status==="Open"?"world-card active":"world-card locked"} onClick={()=>{if(w.id==="english"){setScreen("library");setPanel(null)}else notify("This world is coming soon!")}}><div className={"world-scene "+w.id}><span className="world-art">{w.icon}</span><span className="world-shine"/><div className="pixel-cloud c1"/><div className="pixel-cloud c2"/></div><div className="world-details"><span className="world-subject">{w.id.toUpperCase()} WORLD</span><h2>{w.name}</h2><p>{w.subtitle}</p><span className="world-action">{w.status==="Open"?<>ENTER WORLD <ChevronRight size={17}/></>:<><Lock size={13}/> COMING SOON</>}</span></div></button>)}</div><div className="hub-foot"><BookOpen size={16}/> English is ready to play. Your progress saves automatically on this device.</div></main>:
  <main className="game-layout">
    <aside className="leftbar"><button className="backlink" onClick={()=>{setScreen("worlds");setPanel(null)}}><ArrowLeft size={16}/> ALL WORLDS</button><div className="library-heading"><div className="eyebrow">ENGLISH WORLD · CHAPTER 01</div><h1>The Grand<br/><em>Library</em></h1><p>Build a legendary home for stories, one answer at a time.</p></div><div className="progress-card"><div className="side-row"><span>LIBRARY REPUTATION</span><b>LVL {lvl}</b></div><div className="bar"><span style={{width:`${save.xp%250/2.5}%`}}/></div><small>{save.xp%250} / 250 XP to next level</small></div><div className="mini-grid"><div><b>{BUILDINGS.filter(b=>save.buildings[b.id]>0).length}/{BUILDINGS.length}</b><small>ROOMS</small></div><div><b>{STAFF.reduce((n,s)=>n+save.staff[s.id],0)}</b><small>STAFF</small></div><div><b>{save.answered?Math.round(save.correct/save.answered*100):0}%</b><small>ACCURACY</small></div><div><b>{save.streak} 🔥</b><small>STREAK</small></div></div><div className="menu-label">LIBRARY MANAGEMENT</div><button className={panel==="build"?"nav-action selected":"nav-action"} onClick={()=>setPanel(panel==="build"?null:"build")}><ShoppingBag size={18}/> Build & Upgrade <ChevronRight size={16}/></button><button className={panel==="staff"?"nav-action selected":"nav-action"} onClick={()=>setPanel(panel==="staff"?null:"staff")}><Users size={18}/> Hire Staff <ChevronRight size={16}/></button><button className={panel==="study"?"nav-action selected":"nav-action"} onClick={()=>setPanel(panel==="study"?null:"study")}><GraduationCap size={18}/> Study Center <ChevronRight size={16}/></button><div className="sidebar-bottom"><div className="tip-icon">✦</div><div><strong>BOOKWORM TIP</strong><p>Each correct answer earns coins and XP. Spend them to grow your library!</p></div></div></aside>
    <section className="main-game"><div className="game-heading"><div><div className="eyebrow">YOUR LIBRARY · LIVE VIEW</div><h2>Library Grounds <span className="live-indicator">● LIVE</span></h2></div><div className="view-controls"><button onClick={()=>setZoom(z=>Math.max(.8,Math.round((z-.1)*10)/10))} aria-label="Zoom out"><Minus size={17}/></button><span>{Math.round(zoom*100)}%</span><button onClick={()=>setZoom(z=>Math.min(1.5,Math.round((z+.1)*10)/10))} aria-label="Zoom in"><Plus size={17}/></button><button onClick={()=>setZoom(1)} aria-label="Reset zoom"><Maximize2 size={17}/></button></div></div><div className="game-frame"><PixelWorld save={save} zoom={zoom}/><div className="game-corner-label"><span className="blinking-dot"/> LIBRARY IS OPEN</div><div className="map-caption">TOP-DOWN VIEW · LIBRARY DISTRICT</div></div><div className="bottom-bar"><span><span className="success-dot"/> EARNING <b>+{fmt(rate(save))} COINS/SEC</b></span><span>{fmt(save.coins)} AVAILABLE TO SPEND</span></div><div className="action-row"><button className="primary-action" onClick={()=>setPanel("study")}><GraduationCap size={20}/> ANSWER QUESTIONS <ChevronRight size={18}/></button><button className="secondary-action" onClick={()=>setPanel("build")}><Plus size={19}/> BUILD A ROOM</button><button className="secondary-action" onClick={()=>setPanel("staff")}><Users size={19}/> HIRE WORKERS</button></div></section>
  </main>}
  {panel&&<div className="panel-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setPanel(null)}}><section className="drawer" role="dialog" aria-modal="true" aria-label={panel==="build"?"Build rooms":panel==="staff"?"Hire staff":panel==="study"?"Study center":"Settings"}><div className="drawer-head"><div><div className="eyebrow">{panel==="build"?"LIBRARY EXPANSION":panel==="staff"?"YOUR TEAM":panel==="study"?"EARN COINS & XP":"PREFERENCES"}</div><h2>{panel==="build"?"Build & Upgrade":panel==="staff"?"Hire Your Team":panel==="study"?"Study Center":"Settings"}</h2></div><button className="iconbtn" onClick={()=>setPanel(null)} aria-label="Close"><X size={21}/></button></div>
  {panel==="build"&&<><p className="drawer-intro">Add new rooms and upgrade existing spaces to increase your passive income.</p><div className="shop-list">{BUILDINGS.map(b=>{const lv=save.buildings[b.id],cost=price(b,lv),locked=!!b.requires&&!save.buildings[b.requires];return <div className="shop-item" key={b.id}><div className="item-icon">{b.emoji}</div><div className="shop-copy"><div className="shop-title">{b.name} <span>LV {lv}/{b.max}</span></div><p>{b.description}</p><small>+{b.income} coins/sec per level</small></div><button disabled={lv>=b.max||locked||save.coins<cost} onClick={()=>purchase(b)}>{lv>=b.max?"MAX":locked?<Lock size={14}/>:<><Coins size={13}/>{fmt(cost)}</>}</button></div>})}</div></>}
  {panel==="staff"&&<><p className="drawer-intro">Hire workers to keep the library running. Every employee earns additional coins each second.</p><div className="shop-list">{STAFF.map(s=>{const count=save.staff[s.id],cost=Math.floor(s.cost*Math.pow(1.5,count)),locked=!!s.required&&!save.buildings[s.required];return <div className="shop-item" key={s.id}><div className="item-icon staff-icon">{s.emoji}</div><div className="shop-copy"><div className="shop-title">{s.name} <span>HIRED: {count}</span></div><p>{s.description}</p><small>+{s.income} coins/sec per employee</small></div><button disabled={locked||save.coins<cost} onClick={()=>hire(s)}>{locked?<Lock size={14}/>:<><Coins size={13}/>{fmt(cost)}</>}</button></div>})}</div></>}
  {panel==="study"&&<><p className="drawer-intro">Read carefully, answer correctly, and earn rewards to invest in your library.</p><div className="quiz-card"><div className="quiz-meta"><span>{q.topic.toUpperCase()}</span><span className={"difficulty "+q.difficulty.toLowerCase()}>{q.difficulty}</span></div><h3>{q.text}</h3><div className="answers">{q.answers.map((a,i)=><button key={i} disabled={chosen!==null} className={chosen===null?"":i===q.correct?"right":chosen===i?"wrong":"muted"} onClick={()=>answer(i)}><span>{String.fromCharCode(65+i)}</span>{a}{chosen!==null&&i===q.correct&&<Check size={18}/>}</button>)}</div>{chosen!==null&&<div className={chosen===q.correct?"feedback right":"feedback wrong"}><b>{chosen===q.correct?`Correct! +${earned} coins and +25 XP`:"Not quite — +5 XP for trying"}</b><p>{q.explanation}</p><button onClick={next}>NEXT QUESTION <ChevronRight size={16}/></button></div>}</div><div className="study-foot"><Star size={16}/> Correct answers reward 80–180 coins plus streak bonuses. Learn as you build!</div></>}
  {panel==="settings"&&<><p className="drawer-intro">Your library saves automatically in this browser using local storage.</p><div className="settings-row"><div><strong>Sound effects</strong><small>Audio is not implemented in this base version.</small></div><button disabled className="switch-btn">{sound?<Volume2/>:<VolumeX/>}</button></div><div className="settings-row"><div><strong>Reset progress</strong><small>Start the English library from scratch.</small></div><button className="danger-btn" onClick={()=>{if(window.confirm("Reset all Study Worlds progress on this device?")){localStorage.removeItem("studyworlds-save-v1");window.location.reload()}}}><RotateCcw size={16}/> Reset</button></div><div className="settings-note"><HelpCircle size={18}/> More worlds and account-based saves are planned for later versions.</div></>}
  </section></div>}
  {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}
export default App;
