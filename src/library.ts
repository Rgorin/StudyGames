export type Room={id:string;name:string;x:number;y:number;w:number;h:number;cost:number;floor:string;requires?:string};
export const ROOMS:Room[]=[
{id:"reception",name:"Reception",x:12,y:21,w:10,h:7,cost:0,floor:"#d8bc91"},
{id:"collection",name:"Book Collection",x:2,y:12,w:9,h:8,cost:500,floor:"#c9aa83",requires:"reception"},
{id:"study",name:"Study Rooms",x:23,y:12,w:9,h:8,cost:1200,floor:"#b9c5a3",requires:"collection"},
{id:"writing",name:"Writing Center",x:2,y:21,w:9,h:7,cost:2500,floor:"#c2b5cb",requires:"study"},
{id:"cafe",name:"Library Café",x:23,y:21,w:9,h:7,cost:4000,floor:"#d8b59b",requires:"writing"},
{id:"store",name:"Bookstore",x:2,y:3,w:9,h:8,cost:7500,floor:"#d6b47d",requires:"cafe"},
{id:"archive",name:"Rare Archives",x:23,y:3,w:9,h:8,cost:15000,floor:"#b9a5b9",requires:"store"},
{id:"research",name:"Research Lab",x:12,y:3,w:10,h:8,cost:30000,floor:"#a6c2c7",requires:"archive"},
{id:"hall",name:"Grand Hall",x:12,y:12,w:10,h:8,cost:75000,floor:"#d8c795",requires:"research"}];
export type Item={id:string;name:string;room:string;cost:number;w:number;h:number;income:number;bonus:number;style:string};
export const ITEMS:Item[]=[];
const add=(room:string,items:[string,string,number,number,number,number,number,string][])=>items.forEach(([id,name,cost,w,h,income,bonus,style])=>ITEMS.push({id,name,room,cost,w,h,income,bonus,style}));
add("reception",[["desk","Reception desk",100,2,1,3,0,"desk"],["terminal","Checkout computer",220,1,1,6,0,"computer"],["return","Return bin",150,1,1,4,0,"box"],["chair","Waiting chair",70,1,1,0,.01,"chair"]]);
add("collection",[["shelf","Bookshelf",180,2,1,5,0,"shelf"],["cart","Book cart",140,1,1,4,0,"box"],["display","Book display",300,2,1,9,0,"shelf"],["catalog","Catalog computer",350,1,1,12,0,"computer"]]);
add("study",[["studyDesk","Study desk",250,2,1,0,.05,"desk"],["flash","Flashcard station",450,1,1,0,.1,"computer"],["tutor","Tutoring table",800,2,2,0,.15,"table"],["lamp","Reading lamp",100,1,1,0,.02,"plant"]]);
add("writing",[["writer","Writing desk",500,2,1,0,.12,"desk"],["printer","Printer",600,1,1,15,0,"computer"],["editor","Editing station",900,2,1,0,.2,"computer"]]);
add("cafe",[["coffee","Coffee machine",650,1,1,24,0,"computer"],["counter","Service counter",500,2,1,18,0,"desk"],["table","Café table",300,2,2,10,0,"table"],["pastry","Pastry display",800,2,1,30,0,"box"]]);
add("store",[["register","Cash register",1000,1,1,45,0,"computer"],["rack","Merchandise rack",850,2,1,35,0,"shelf"],["sales","Book display",1200,2,1,55,0,"shelf"]]);
add("archive",[["rare","Rare book cabinet",1800,2,1,0,.25,"shelf"],["manuscript","Manuscript table",2200,2,2,0,.3,"table"],["case","Display case",1500,2,1,65,0,"box"]]);
add("research",[["researchPC","Research computer",3500,2,1,0,.4,"computer"],["server","Digital archive",4500,1,2,100,.2,"computer"],["analysis","Analysis desk",5000,2,1,0,.5,"desk"]]);
add("hall",[["grand","Grand bookshelf",8000,3,1,200,.25,"shelf"],["statue","Statue",3000,1,1,0,.1,"plant"],["stage","Presentation stage",10000,3,2,300,.3,"table"]]);
add("*",[["plant","Potted plant",90,1,1,0,.01,"plant"],["bench","Bench",160,2,1,0,.02,"chair"],["rug","Rug",120,2,2,0,.01,"rug"]]);
add("reception",[["kiosk","Self-checkout kiosk",280,1,1,8,0,"computer"],["sign","Welcome sign",90,1,1,0,0.01,"sign"],["locker","Visitor lockers",190,2,1,5,0,"box"]]);
add("collection",[["ladder","Rolling library ladder",130,1,2,3,0,"ladder"],["readingChair","Reading armchair",160,1,1,2,0.01,"chair"],["atlas","Atlas stand",320,1,1,8,0,"desk"]]);
add("study",[["whiteboard","Whiteboard",180,2,1,0,0.03,"board"],["cubicle","Study carrel",350,1,2,0,0.07,"desk"],["notebook","Notebook station",200,1,1,0,0.04,"desk"]]);
add("writing",[["typewriter","Typewriter",350,1,1,0,0.06,"computer"],["paper","Paper cabinet",250,1,1,8,0,"box"],["press","Binding press",850,2,1,20,0,"computer"],["draft","Drafting table",650,2,2,0,0.14,"table"]]);
add("cafe",[["fridge","Drinks fridge",550,1,1,18,0,"box"],["sink","Wash station",280,1,1,5,0,"desk"],["vending","Vending machine",900,1,1,32,0,"computer"]]);
add("store",[["till","Checkout counter",750,2,1,25,0,"desk"],["postcard","Postcard spinner",450,1,1,18,0,"shelf"],["bag","Gift wrapping station",600,2,1,22,0,"desk"],["stock","Stock cabinet",650,1,1,20,0,"box"]]);
add("archive",[["vault","Manuscript vault",2400,2,1,45,0,"box"],["scanner","Document scanner",1900,1,1,0,0.18,"computer"],["globe","Antique globe",1100,1,1,0,0.08,"decor"],["preserve","Preservation station",2800,2,1,0,0.3,"desk"]]);
add("research",[["microscope","Microscope bench",2500,2,1,0,0.2,"desk"],["terminalLab","Data terminal",2800,1,1,0,0.25,"computer"],["network","Network rack",3200,1,1,75,0,"computer"],["projector","Research projector",3800,2,1,0,0.3,"computer"]]);
add("hall",[["chandelier","Grand chandelier",2400,2,2,0,0.08,"decor"],["podium","Speaker podium",1600,1,1,0,0.1,"desk"],["exhibit","Exhibition plinth",2800,2,1,90,0,"box"],["piano","Grand piano",5000,2,2,120,0,"decor"]]);
export type Furniture={uid:string;kind:string;x:number;y:number;level:number;rot:boolean};
export type Library={rooms:string[];items:Furniture[]};
export const starter=():Library=>({rooms:["reception"],items:[{uid:"starter",kind:"desk",x:14,y:23,level:1,rot:false}]});
export const itemDef=(f:Furniture)=>ITEMS.find(i=>i.id===f.kind)!;
export const size=(f:Furniture)=>{const d=itemDef(f);return f.rot?[d.h,d.w]:[d.w,d.h]};
export const upgradeCost=(f:Furniture)=>Math.round(itemDef(f).cost*Math.pow(1.8,f.level));
export const roomAt=(x:number,y:number)=>ROOMS.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h);
export function canPlace(l:Library,f:Furniture){const d=itemDef(f);if(!d)return false;const [w,h]=size(f);if(f.x<0||f.y<0||f.x+w>34||f.y+h>31)return false;for(let y=f.y;y<f.y+h;y++)for(let x=f.x;x<f.x+w;x++){const r=roomAt(x,y);if(r&&!l.rooms.includes(r.id))return false;}return !l.items.some(o=>{if(o.uid===f.uid)return false;const rug=d.style==="rug",otherRug=itemDef(o).style==="rug";if(rug!==otherRug)return false;const [ow,oh]=size(o);return f.x<o.x+ow&&f.x+w>o.x&&f.y<o.y+oh&&f.y+h>o.y});}
export const furnitureIncome=(l:Library)=>l.items.reduce((n,f)=>n+itemDef(f).income*Math.pow(1.7,f.level-1),0)/60;
export const furnitureBonus=(l:Library)=>l.items.reduce((n,f)=>n+itemDef(f).bonus*f.level,0);
