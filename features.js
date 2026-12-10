/* Magical JOBS LINKS: application tracker, shortlist, recommendations, more job sites and career tools.
   Loaded after the main page script. Uses its globals: JOBS, SKILLS, state, render, logoAv, naukriUrl, TERMS, has, DL. */
(function(){
"use strict";
var D=document,$=function(id){return D.getElementById(id)};
function E(t,cls,txt){var e=D.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
var PATHS={
star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8l-5.4 2.8 1.1-6-4.5-4.2 6.1-.8z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
down:'<path d="m6 9 6 6 6-6"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
link:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
dl:'<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
spark:'<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8zM19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z"/>',
rupee:'<path d="M6 4h12M6 9h12M14 4c3 0 3 10-6 10l8 7"/>',
scale:'<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
cap:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
board:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'};
function svg(n){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PATHS[n]+'</svg>'}
function B(cls,html,label){var b=E("button",cls);b.type="button";b.innerHTML=html;if(label)b.setAttribute("aria-label",label);return b}
function enc(s){return encodeURIComponent(s)}
function inr(n){return"₹"+Math.round(n||0).toLocaleString("en-IN")}

/* ---------- storage, per signed-in user ---------- */
var mem={};
function lsGet(k){if(k in mem)return mem[k];try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}}
function user(){return window.MJL_USER||null}
function K(n){var u=user();return u?"mjl-"+n+":"+u.email:null}
function getJ(n,d){var k=K(n);if(!k)return d;try{var v=JSON.parse(lsGet(k)||"null");return v==null?d:v}catch(e){return d}}
function setJ(n,v){var k=K(n);if(k)lsSet(k,JSON.stringify(v))}
function prof(){var p=window.MJL_getProfile&&window.MJL_getProfile();if(p)return p;var u=user();if(!u)return null;try{return JSON.parse(lsGet("mjl-profile:"+u.email)||"null")}catch(e){return null}}

/* ---------- dates ---------- */
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function today(){return iso(new Date())}
function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return iso(d)}
function pd(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||"");return m?new Date(+m[1],m[2]-1,+m[3]):null}
function fmtD(s){var d=pd(s);return d?d.getDate()+" "+MON[d.getMonth()]+" "+d.getFullYear():""}
function daysTo(s){var d=pd(s);if(!d)return null;var t=pd(today());return Math.round((d-t)/864e5)}

/* ---------- toast ---------- */
var toastEl=E("div","fx-toast"),toastT=E("span"),toastU=B("fx-btn sm","Undo"),toastTimer=null,undoFn=null;
toastEl.setAttribute("role","status");toastEl.hidden=true;toastEl.append(toastT,toastU);D.body.appendChild(toastEl);
toastU.onclick=function(){if(undoFn)undoFn();toastEl.hidden=true};
function toast(msg,undo){toastT.textContent=msg;undoFn=undo||null;toastU.hidden=!undo;toastEl.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.hidden=true;undoFn=null},undo?7000:3200)}

/* ---------- downloads ---------- */
function save(name,text,type,done){var dl=window.DL;if(!dl){done("Downloads aren't available in this view.");return}
try{dl.save({filename:name,data:new Blob([text],{type:type||"text/plain"})}).then(function(){done("Saved "+name+".",true)},function(e){done(e&&e.code==="declined"?"The download was cancelled.":"The file could not be saved. Try again.")})}catch(e){done("The file could not be saved. Try again.")}}
function copyText(text,done){function fb(){var t=E("textarea");t.value=text;t.style.position="fixed";t.style.opacity="0";D.body.appendChild(t);t.select();var ok=false;try{ok=D.execCommand("copy")}catch(e){}t.remove();done(ok?"Copied.":"Couldn't copy here. Select the text and copy it yourself.",ok)}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done("Copied.",true)},fb);else fb()}

/* ---------- other job sites for a company ---------- */
function sites(co,role){var q=[role,co].filter(Boolean).join(" ");return[
{h:"Fresh jobs"},
{n:"LinkedIn Jobs",s:"Posted in the last 3 days",u:"https://www.linkedin.com/jobs/search/?keywords="+enc(q)+"&location=India&f_TPR=r259200",i:"in",c:"#0a66c2"},
{n:"Indeed",s:"Posted in the last 3 days",u:"https://in.indeed.com/jobs?q="+enc(q)+"&fromage=3",i:"id",c:"#2557a7"},
{n:"Foundit",s:"Search results",u:"https://www.foundit.in/srp/results?query="+enc(q),i:"f",c:"#6b2bd9"},
{h:"Referrals"},
{n:"Find employees on LinkedIn",s:"Ask someone there to refer you",u:"https://www.linkedin.com/search/results/people/?keywords="+enc(co+(role?" "+role:"")),i:"in",c:"#0a66c2"},
{h:"Reviews and salaries"},
{n:"AmbitionBox",s:"Reviews, salaries, interviews",u:"https://www.google.com/search?q="+enc(co+" reviews salaries site:ambitionbox.com"),i:"A",c:"#1e5bd8"},
{n:"Glassdoor",s:"Company reviews",u:"https://www.glassdoor.co.in/Search/results.htm?keyword="+enc(co),i:"g",c:"#0caa41"}]}
function siteMenu(co,role,id){var ul=E("ul","fx-menu");ul.id=id;ul.hidden=true;ul.setAttribute("aria-label","More job sites for "+co);
sites(co,role).forEach(function(s){var li=E("li");if(s.h){li.className="h";li.textContent=s.h;li.setAttribute("role","presentation")}else{var a=E("a");a.href=s.u;a.target="_blank";a.rel="noopener noreferrer";var i=E("i",null,s.i);i.style.background=s.c;i.setAttribute("aria-hidden","true");var sp=E("span");sp.append(E("b",null,s.n),E("small",null,s.s));a.append(i,sp);li.appendChild(a)}ul.appendChild(li)});return ul}
var openMenu=null;
function closeMenu(){if(!openMenu)return;openMenu.m.hidden=true;openMenu.b.setAttribute("aria-expanded","false");if(openMenu.c)openMenu.c.classList.remove("fx-open");openMenu=null}
D.addEventListener("click",function(e){if(openMenu&&!openMenu.m.contains(e.target)&&!openMenu.b.contains(e.target))closeMenu()});
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&openMenu){var b=openMenu.b;closeMenu();b.focus()}});

/* ---------- shortlist ---------- */
function shortlist(){return getJ("short",[])}
function isShort(co){return shortlist().indexOf(co)>-1}
function needUser(msg){if(user())return false;if(window.MJL_needLogin)window.MJL_needLogin(msg);return true}
function toggleShort(co){if(needUser("Sign in to save employers to your shortlist."))return;var s=shortlist(),i=s.indexOf(co);if(i>-1)s.splice(i,1);else s.unshift(co);setJ("short",s);toast(i>-1?co+" removed from your shortlist.":co+" added to your shortlist.");refreshJobs()}

/* ---------- tracker data ---------- */
var STAGES=[{k:"saved",n:"Saved",c:"#8b95b0"},{k:"applied",n:"Applied",c:"#3b7bff"},{k:"interview",n:"Interview",c:"#a855f7"},{k:"offer",n:"Offer",c:"#12a36b"},{k:"rejected",n:"Rejected",c:"#e5484d"}];
function stage(k){return STAGES.filter(function(s){return s.k===k})[0]||STAGES[0]}
function apps(){return getJ("track",[])}
function setApps(a){setJ("track",a);refreshAll()}
function due(){return apps().filter(function(a){var d=daysTo(a.fu);return d!==null&&d<=0&&a.st!=="offer"&&a.st!=="rejected"})}
function tracked(co){return apps().some(function(a){return a.co===co})}
function JOB(co){for(var i=0;i<JOBS.length;i++)if(JOBS[i][0]===co)return JOBS[i];return null}

/* ---------- add / edit dialog ---------- */
var dlg=E("dialog","fx-dlg");dlg.setAttribute("aria-labelledby","fx-dlg-h");
dlg.innerHTML='<form class="fx-form" id="fx-dlg-f" novalidate><div><h2 id="fx-dlg-h">Track an application</h2><p class="fx-note">Saved in this browser for your account.</p></div>'+
'<div class="fx-grid2"><label>Company <input id="fd-co" list="fx-co-l" required autocomplete="off"></label><label>Job title <input id="fd-role" placeholder="e.g. Java Developer"></label></div>'+
'<div class="fx-grid2"><label>Status <select id="fd-st"></select></label><label>Date applied <input id="fd-ap" type="date"></label></div>'+
'<div class="fx-grid2"><label>Follow up on <small>A reminder shows on this site on this day</small><input id="fd-fu" type="date"></label><label>Job link <small>Optional</small><input id="fd-url" type="url" placeholder="https://"></label></div>'+
'<label>Notes <small>Recruiter name, interview round, salary discussed…</small><textarea id="fd-notes" rows="3"></textarea></label>'+
'<p class="fx-err" id="fd-err" role="alert"></p><div class="fbtn"><button type="button" class="fx-btn dan" id="fd-del" hidden>Delete</button><button type="button" class="fx-btn" id="fd-cancel">Cancel</button><button type="submit" class="fx-btn pri">Save</button></div></form>';
D.body.appendChild(dlg);
var dl=E("datalist");dl.id="fx-co-l";JOBS.forEach(function(j){dl.appendChild(new Option(j[0]))});D.body.appendChild(dl);
STAGES.forEach(function(s){$("fd-st").appendChild(new Option(s.n,s.k))});
var editId=null,lastFocus=null;
function openDlg(a,fresh){if(needUser("Sign in to track your job applications."))return;lastFocus=D.activeElement;editId=a&&a.id&&!fresh?a.id:null;a=a||{};
$("fx-dlg-h").textContent=editId?"Edit application":"Track an application";
$("fd-co").value=a.co||"";$("fd-role").value=a.role||"";$("fd-st").value=a.st||"applied";$("fd-ap").value=a.ap||(editId?"":today());$("fd-fu").value=a.fu!=null?a.fu:(editId?"":addDays(7));$("fd-url").value=a.url||"";$("fd-notes").value=a.notes||"";$("fd-err").textContent="";$("fd-del").hidden=!editId;
if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");setTimeout(function(){(a.co?$("fd-role"):$("fd-co")).focus()},30)}
function closeDlg(){if(dlg.close)dlg.close();else dlg.removeAttribute("open")}
dlg.addEventListener("close",function(){if(lastFocus&&lastFocus.isConnected)lastFocus.focus()});
$("fd-cancel").onclick=closeDlg;
$("fd-st").onchange=function(){if($("fd-st").value!=="saved"&&!$("fd-ap").value)$("fd-ap").value=today()};
$("fx-dlg-f").onsubmit=function(e){e.preventDefault();var co=$("fd-co").value.trim(),url=$("fd-url").value.trim();
if(!co){$("fd-err").textContent="Enter the company name.";$("fd-co").focus();return}
if(url&&!/^https:\/\//i.test(url)){$("fd-err").textContent="The job link must start with https://";$("fd-url").focus();return}
var list=apps(),now=Date.now(),rec={co:co,role:$("fd-role").value.trim(),st:$("fd-st").value,ap:$("fd-ap").value,fu:$("fd-fu").value,url:url,notes:$("fd-notes").value.trim(),up:now};
if(editId){list=list.map(function(a){return a.id===editId?Object.assign({},a,rec):a})}else{rec.id="a"+now.toString(36)+Math.random().toString(36).slice(2,6);rec.at=now;list.unshift(rec)}
setApps(list);closeDlg();toast(editId?"Application updated.":co+" added to your tracker.")};
$("fd-del").onclick=function(){var id=editId;closeDlg();removeApp(id)};
function removeApp(id){var list=apps(),i=-1;list.forEach(function(a,k){if(a.id===id)i=k});if(i<0)return;var gone=list.splice(i,1)[0];setApps(list);
toast("Removed "+gone.co+" from your tracker.",function(){var l=apps();l.splice(Math.min(i,l.length),0,gone);setApps(l)})}

/* ---------- calendar reminder (.ics) ---------- */
function icsEsc(s){return String(s||"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}
function ics(a){var d=a.fu.replace(/-/g,""),n=pd(a.fu);n.setDate(n.getDate()+1);var stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
var t="Follow up: "+(a.role?a.role+" at ":"")+a.co,desc="Follow up on your application"+(a.role?" for "+a.role:"")+" at "+a.co+"."+(a.notes?"\n\nNotes: "+a.notes:"")+(a.url?"\n\nJob link: "+a.url:"");
return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Magical JOBS LINKS//Tracker//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+a.id+"@mjl","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+d,"DTEND;VALUE=DATE:"+iso(n).replace(/-/g,""),"SUMMARY:"+icsEsc(t),"DESCRIPTION:"+icsEsc(desc),"BEGIN:VALARM","TRIGGER:PT9H","ACTION:DISPLAY","DESCRIPTION:"+icsEsc(t),"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")}
function fileSafe(s){return s.replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"job"}

/* ---------- nav tabs ---------- */
function badge(){var b=$("fx-tr-badge");if(!b)return;var n=due().length;b.textContent=n;b.hidden=!n;$("tab-tracker").setAttribute("aria-label","Tracker"+(n?", "+n+" follow-up"+(n>1?"s":"")+" due":""))}

/* ======================= JOBS PAGE ======================= */
/* card extras */
function decorate(){var g=$("grid");if(!g)return;var role=(state.role||"").trim(),short=shortlist(),trk=apps();
Array.prototype.forEach.call(g.querySelectorAll("article.card"),function(c,i){var h=c.querySelector(".ctitle h2"),act=c.querySelector(".cact");if(!h||!act||act.querySelector(".fx-cbar"))return;var co=h.textContent,j=JOB(co);
var bar=E("div","fx-cbar");
var st=B("fx-ib",svg("star"));var on=short.indexOf(co)>-1;st.setAttribute("aria-pressed",on);st.setAttribute("aria-label","Save "+co+" to my shortlist");st.title=on?"In your shortlist":"Save to shortlist";st.onclick=function(){toggleShort(co)};
var isT=trk.some(function(a){return a.co===co});
var tr=B("fx-ib"+(isT?" on":""),svg(isT?"check":"plus")+(isT?"Tracked":"Track"));tr.setAttribute("aria-label",(isT?"Tracked. Add another application at ":"Track an application at ")+co);
tr.onclick=function(){openDlg({co:co,role:role,url:j&&!j[6]?j[3]:"",st:"applied"},true)};
var mid="fx-m-"+i,mb=B("fx-ib",'More'+svg("down"));mb.setAttribute("aria-haspopup","true");mb.setAttribute("aria-expanded","false");mb.setAttribute("aria-controls",mid);mb.setAttribute("aria-label","More job sites for "+co);
var menu=siteMenu(co,role,mid);
mb.onclick=function(e){e.stopPropagation();var was=openMenu&&openMenu.m===menu;closeMenu();if(was)return;menu.hidden=false;mb.setAttribute("aria-expanded","true");c.classList.add("fx-open");openMenu={m:menu,b:mb,c:c};var f=menu.querySelector("a");if(f&&e.detail===0)f.focus()};
bar.append(st,tr,mb,menu);act.appendChild(bar)})}
var css=E("style");css.textContent=".card.fx-open{position:relative;z-index:20}";D.head.appendChild(css);

/* recommended + shortlist */
var CATMAP={"Java":["java","spring","spring boot","hibernate","j2ee","microservices","jsp","struts"],
"Python":["python","django","flask","fastapi","pandas","numpy"],
"Cloud":["aws","azure","gcp","google cloud","cloud","ec2","s3","lambda"],
"DevOps":["devops","docker","kubernetes","jenkins","terraform","ansible","ci/cd","linux","git","helm"],
"Data and AI":["sql","data","data analysis","data science","data engineering","machine learning","deep learning","ai","ml","nlp","power bi","tableau","spark","etl","generative ai","llm","analytics","snowflake","databricks","statistics","big data","tensorflow","pytorch"],
"Testing and QA":["testing","qa","selenium","test automation","manual testing","api testing","cypress","jmeter","postman","junit","appium"],
"Cybersecurity":["security","cybersecurity","cyber security","soc","siem","vapt","iam","firewall","penetration testing"],
"SAP and ERP":["sap","erp","abap","s/4hana","oracle ebs","oracle apps","dynamics","sap fico","sap mm"],
"Mobile":["android","ios","flutter","react native","kotlin","swift"],
"Product and Design":["product management","product","ui","ux","ux design","figma","design","html","css","javascript","react","angular"],
"Consulting":["consulting","strategy","business analysis","business analyst","stakeholder management"],
"Sales and Marketing":["sales","marketing","digital marketing","seo","sem","business development","crm","lead generation","content"],
"Finance and Accounting":["finance","accounting","tally","gst","excel","financial analysis","budgeting","audit","taxation","accounts payable","accounts receivable"],
"Banking and Risk":["banking","risk","risk management","credit","kyc","aml","compliance","treasury"],
"HR":["hr","recruitment","talent acquisition","payroll","hr operations","onboarding"],
"Operations and Supply Chain":["operations","supply chain","logistics","procurement","inventory","warehouse"],
"Mechanical and Civil":["mechanical","civil","autocad","solidworks","catia","ansys","manufacturing"],
"Electrical and Embedded":["electrical","embedded","vlsi","electronics","plc","scada","iot","matlab"]};
function hasT(text,t){if(typeof has==="function")return has(text,t);return text.toLowerCase().indexOf(t.toLowerCase())>-1}
function profCats(p){var out=[];if(!p)return out;var txt=(p.skills||[]).join(" , ")+" , "+(p.headline||"");Object.keys(CATMAP).forEach(function(c){if(CATMAP[c].some(function(t){return hasT(txt,t)}))out.push(c)});return out}
function profLevel(p){if(!p||p.ey===""||p.ey==null)return"";var y=+p.ey;return y<1?"f":y>=5?"s":"m"}
function lvText(l){return l==="f"?"Hires freshers":l==="m"?"Hires 1 to 4 years":l==="s"?"Hires 5+ years":""}
function recs(){var p=prof(),cats=profCats(p),lv=profLevel(p);if(!cats.length)return{cats:cats,rows:[]};
var rows=JOBS.map(function(j){var m=j[4].filter(function(s){return cats.indexOf(s)>-1}),fit=lv&&j[5].indexOf(lv)>-1;return{j:j,m:m,fit:fit,s:m.length*10+(fit?5:0)+(j[6]?0:1)}}).filter(function(r){return r.m.length&&(!lv||r.fit)}).sort(function(a,b){return b.s-a.s||a.j[0].localeCompare(b.j[0])});
return{cats:cats,lv:lv,rows:rows.slice(0,8)}}
var recTab="rec";
var rec=E("section","fx-rec");rec.setAttribute("aria-labelledby","fx-rec-h");
rec.innerHTML='<div class="fx-head"><div><h2 id="fx-rec-h"></h2><p id="fx-rec-p"></p></div><div class="fx-tabs2" role="tablist" aria-label="Your employers"><button type="button" role="tab" id="fx-rt-rec" aria-selected="true" aria-controls="fx-rgrid">Recommended</button><button type="button" role="tab" id="fx-rt-sl" aria-selected="false" aria-controls="fx-rgrid">My shortlist</button></div></div><div id="fx-rgrid" role="tabpanel"></div>';
var due1=E("div","fx-due");due1.hidden=true;
(function(){var w=D.querySelector("#view-jobs > .wrap"),h=w&&w.querySelector("h2.sect");if(h)w.insertBefore(rec,h);if(w)w.insertBefore(due1,w.firstChild)})();
$("fx-rt-rec").onclick=function(){recTab="rec";drawRec()};$("fx-rt-sl").onclick=function(){recTab="sl";drawRec()};
rec.querySelector("[role=tablist]").addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key==="ArrowLeft"){recTab=recTab==="rec"?"sl":"rec";drawRec();$(recTab==="rec"?"fx-rt-rec":"fx-rt-sl").focus()}});
function recCard(j,why,mt){var c=E("article","fx-rc"),t=E("div","t"),d=E("div");d.append(E("b",null,j[0]),E("small",null,j[1]));t.append(logoAv(j[0]),d);c.appendChild(t);
if(mt)c.appendChild(E("span","fx-mt",mt));var w=E("p","why");if(why)w.appendChild(why);c.appendChild(w);
var a=E("div","a"),o=E("a","p",j[6]?"Careers page":"Openings");o.href=j[3];o.target="_blank";o.rel="noopener noreferrer";o.setAttribute("aria-label",(j[6]?"Find careers page for ":"View openings at ")+j[0]);
var n=E("a",null,"Naukri");n.href=naukriUrl(j[0]);n.target="_blank";n.rel="noopener noreferrer";n.setAttribute("aria-label","Fresh Naukri jobs at "+j[0]);
var s=B("",svg("star"),"Save "+j[0]+" to my shortlist");s.style.flex="0 0 38px";var on=isShort(j[0]);s.setAttribute("aria-pressed",on);if(on){s.style.color="#d99a00";s.querySelector("svg").style.fill="currentColor"}s.onclick=function(){toggleShort(j[0])};
var tr=B("",svg("plus"),"Track an application at "+j[0]);tr.style.flex="0 0 38px";tr.onclick=function(){openDlg({co:j[0],role:(state.role||"").trim(),url:j[6]?"":j[3]},true)};
a.append(o,n,s,tr);c.appendChild(a);return c}
function drawRec(){var u=user();rec.hidden=!u;if(!u)return;var g=$("fx-rgrid");g.textContent="";g.className="";
$("fx-rt-rec").setAttribute("aria-selected",recTab==="rec");$("fx-rt-sl").setAttribute("aria-selected",recTab==="sl");
var sl=shortlist();$("fx-rt-sl").textContent="My shortlist"+(sl.length?" ("+sl.length+")":"");
if(recTab==="rec"){var r=recs();$("fx-rec-h").innerHTML=svg("spark").replace("<svg",'<svg style="width:22px;height:22px;color:var(--accent)"')+"Recommended for you";
var p=$("fx-rec-p");p.textContent="";
if(!r.cats.length){p.textContent="Based on the key skills and experience in your profile.";var em=E("div","fx-empty");em.style.marginTop="14px";em.append(E("b",null,"Add your key skills to see employers that match you"),D.createTextNode("Open My profile, add skills such as Java, SQL or Excel, and your years of experience."));var go=E("a","fx-btn pri","Go to My profile");go.href="#profile";go.style.marginTop="10px";em.append(E("br"),go);g.appendChild(em);return}
p.append(D.createTextNode("Matches your skills: "),E("b",null,r.cats.join(", ")),D.createTextNode(r.lv?". "+lvText(r.lv)+".":"."));
var ap=B("fx-btn sm","Filter the list with these skills");ap.style.cssText="display:block;width:max-content;margin-top:8px";ap.onclick=function(){applyCats(r.cats)};p.appendChild(ap);
if(!r.rows.length){var e2=E("div","fx-empty","No employer matches both your skills and experience level. Try the filters below.");e2.style.marginTop="14px";g.appendChild(e2);return}
g.className="fx-rgrid";r.rows.forEach(function(x){var w=D.createDocumentFragment();w.append(E("b",null,x.m.length+" skill"+(x.m.length>1?"s":"")+": "),D.createTextNode(x.m.join(", ")));g.appendChild(recCard(x.j,w,x.fit?lvText(r.lv):""))})}
else{$("fx-rec-h").innerHTML=svg("star").replace("<svg",'<svg style="width:22px;height:22px;color:#d99a00;fill:currentColor"')+"My shortlist";$("fx-rec-p").textContent="Employers you starred. Check their openings often.";
if(!sl.length){var e3=E("div","fx-empty");e3.style.marginTop="14px";e3.append(E("b",null,"Nothing saved yet"),D.createTextNode("Press the star on any employer to save it here."));g.appendChild(e3);return}
g.className="fx-rgrid";sl.forEach(function(co){var j=JOB(co);if(j){var w=D.createDocumentFragment();w.appendChild(D.createTextNode(j[2]));g.appendChild(recCard(j,w,tracked(co)?"In your tracker":""))}})}}
function applyCats(cats){var host=$("skills");if(!host)return;Array.prototype.forEach.call(host.children,function(b){var want=cats.indexOf(b.textContent)>-1,on=state.skills.indexOf(b.textContent)>-1;if(want!==on)b.click()});
var r=D.querySelector("main.results");if(r)r.scrollIntoView({behavior:"smooth",block:"start"});toast("Filters set to your profile skills.")}
function drawDue(host){var d=due();host.textContent="";host.hidden=!d.length||!user();if(host.hidden)return;
var p=E("p");p.innerHTML=svg("bell").replace("<svg",'<svg style="width:18px;height:18px;vertical-align:-3px;margin-right:6px;color:#d99a00"');
p.append(E("b",null,d.length+" follow-up"+(d.length>1?"s":"")+" due: "),D.createTextNode(d.slice(0,3).map(function(a){return a.co+(a.role?" ("+a.role+")":"")}).join(", ")+(d.length>3?" and "+(d.length-3)+" more":"")));
host.appendChild(p);if(host===due1){var a=E("a","fx-btn sm","Open tracker");a.href="#tracker";host.appendChild(a)}}
function refreshJobs(){decorate2();drawRec();drawDue(due1);badge()}
function decorate2(){var g=$("grid");if(!g)return;Array.prototype.forEach.call(g.querySelectorAll(".fx-cbar"),function(b){b.remove()});decorate()}

/* hook into the main page's render() */
if(typeof window.render==="function"){var orig=window.render;window.render=function(){closeMenu();var r=orig.apply(this,arguments);decorate();return r}}

/* ======================= TRACKER VIEW ======================= */
var vt=$("view-tracker"),filt="all";
vt.innerHTML='<div class="wrap fx-wrap"><div class="fx-head"><div><h1>Application tracker</h1><p>Every job you saved or applied for, with notes and follow-up dates. Move each one along as it progresses.</p></div><div class="fx-row"><button type="button" class="fx-btn pri" id="fx-add">'+svg("plus")+'Add application</button><button type="button" class="fx-btn" id="fx-csv">'+svg("dl")+'Download CSV</button></div></div>'+
'<div class="fx-due" id="fx-due2" hidden></div><div class="fx-pipe" id="fx-pipe" role="group" aria-label="Show applications by status"></div><div class="fx-board" id="fx-board"></div><p class="fx-note" id="fx-tr-msg" role="status"></p>'+
'<p class="fx-note">Saved only in this browser, for your account. A reminder shows on this site when a follow-up is due. To get a reminder on your phone, use the calendar button on an application.</p></div>';
$("fx-add").onclick=function(){openDlg(null)};
$("fx-csv").onclick=function(){var l=apps();if(!l.length){$("fx-tr-msg").textContent="Add an application first.";return}
function q(v){v=String(v==null?"":v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
var rows=[["Company","Job title","Status","Date applied","Follow up on","Job link","Notes"]].concat(l.map(function(a){return[a.co,a.role,stage(a.st).n,a.ap,a.fu,a.url,a.notes]}));
save("job-applications.csv","\ufeff"+rows.map(function(r){return r.map(q).join(",")}).join("\r\n"),"text/csv",function(m){$("fx-tr-msg").textContent=m})};
function fuPill(a){var d=daysTo(a.fu);if(d===null)return null;var p=E("span","fx-pill");if(a.st==="offer"||a.st==="rejected"){p.textContent="Follow up "+fmtD(a.fu);return p}
if(d<0){p.className+=" late";p.textContent="Overdue by "+(-d)+" day"+(d<-1?"s":"")}else if(d===0){p.className+=" today";p.textContent="Follow up today"}else{p.className+=" soon";p.textContent="Follow up "+(d===1?"tomorrow":"in "+d+" days")}return p}
function appCard(a){var c=E("article","fx-app"),t=E("div","t"),d=E("div");d.append(E("b",null,a.co),E("small",null,a.role||"Job title not added"));t.append(logoAv(a.co),d);
if(a.url&&/^https:\/\//i.test(a.url)){var l=E("a","fx-ico");l.href=a.url;l.target="_blank";l.rel="noopener noreferrer";l.innerHTML=svg("link");l.setAttribute("aria-label","Open job link for "+a.co);t.appendChild(l)}
c.appendChild(t);var dt=E("div","dt");if(a.ap)dt.appendChild(E("span","fx-pill","Applied "+fmtD(a.ap)));var fp=fuPill(a);if(fp)dt.appendChild(fp);if(dt.children.length)c.appendChild(dt);
if(a.notes)c.appendChild(E("p","n",a.notes));
var ac=E("div","ac"),sel=E("select");sel.setAttribute("aria-label","Status of "+a.co+" application");STAGES.forEach(function(s){sel.appendChild(new Option(s.n,s.k))});sel.value=a.st;
sel.onchange=function(){var v=sel.value;setApps(apps().map(function(x){if(x.id!==a.id)return x;var y=Object.assign({},x,{st:v,up:Date.now()});if(v!=="saved"&&!y.ap)y.ap=today();return y}));toast(a.co+" moved to "+stage(v).n+".");var n=D.querySelector('[data-app="'+a.id+'"] select');if(n)n.focus()};
ac.appendChild(sel);
if(a.fu){var cb=B("fx-ico",svg("cal"),"Add follow-up for "+a.co+" to my calendar");cb.title="Add to calendar";cb.onclick=function(){save("follow-up-"+fileSafe(a.co)+".ics",ics(a),"text/calendar",function(m){$("fx-tr-msg").textContent=m.replace(/^Saved .*/,"Calendar file saved. Open it to add the reminder.")})};ac.appendChild(cb)}
var eb=B("fx-ico",svg("edit"),"Edit "+a.co+" application");eb.onclick=function(){openDlg(a)};var xb=B("fx-ico",svg("trash"),"Delete "+a.co+" application");xb.onclick=function(){removeApp(a.id)};ac.append(eb,xb);c.appendChild(ac);c.dataset.app=a.id;return c}
function drawTracker(){var l=apps(),pipe=$("fx-pipe"),bd=$("fx-board");pipe.textContent="";bd.textContent="";drawDue($("fx-due2"));
var all=B("","<b>"+l.length+"</b><span>All</span>");all.setAttribute("aria-pressed",filt==="all");all.onclick=function(){filt="all";drawTracker()};pipe.appendChild(all);
STAGES.forEach(function(s){var n=l.filter(function(a){return a.st===s.k}).length,b=B("","<b>"+n+"</b><span>"+s.n+"</span>");b.style.setProperty("--c",s.c);b.setAttribute("aria-pressed",filt===s.k);b.onclick=function(){filt=filt===s.k?"all":s.k;drawTracker()};pipe.appendChild(b)});
if(!l.length){bd.style.display="block";var e=E("div","fx-empty");e.append(E("b",null,"No applications yet"),D.createTextNode("Press Track on any employer, or Add application above. Add a follow-up date and you'll see a reminder here when it's due."));bd.appendChild(e);return}
bd.style.display="";var show=filt==="all"?STAGES:STAGES.filter(function(s){return s.k===filt});bd.style.gridTemplateColumns=filt==="all"?"":"minmax(0,1fr)";
show.forEach(function(s){var col=E("section","fx-col");col.style.setProperty("--c",s.c);col.setAttribute("aria-label",s.n);var items=l.filter(function(a){return a.st===s.k});
items.sort(function(a,b){return(a.fu||"9999").localeCompare(b.fu||"9999")||(b.up||0)-(a.up||0)});
var h=E("h3"),hs=E("span",null,s.n);h.append(hs,E("i",null,String(items.length)));col.appendChild(h);
if(!items.length)col.appendChild(E("p","none","Nothing here"));items.forEach(function(a){col.appendChild(appCard(a))});bd.appendChild(col)})}

/* ======================= CAREER TOOLS VIEW ======================= */
var vk=$("view-tools");
var TOOLS=[["ai","AI writing help","spark"],["salary","Salary calculator","rupee"],["offers","Compare offers","scale"],["templates","Email templates","doc"],["skills","Skill gap","book"],["freshers","Freshers corner","cap"]];
vk.innerHTML='<div class="wrap fx-wrap"><div class="fx-head"><div><h1>Career tools</h1><p>Write a cover letter, work out your in-hand salary, compare offers, and find what to learn next.</p></div></div><div class="fx-tools"><nav class="fx-card fx-tnav" aria-label="Career tools" id="fx-tnav"></nav><div class="fx-pane" id="fx-pane"></div></div></div>';
TOOLS.forEach(function(t){var a=E("a");a.href="#tools/"+t[0];a.innerHTML=svg(t[2]);a.appendChild(D.createTextNode(t[1]));a.dataset.t=t[0];$("fx-tnav").appendChild(a);var s=E("section");s.id="fx-t-"+t[0];s.hidden=true;s.className="fx-pane";$("fx-pane").appendChild(s)});
var built={};
function showTool(h){var k=(h.split("/")[1]||"ai");if(!TOOLS.some(function(t){return t[0]===k}))k="ai";
Array.prototype.forEach.call($("fx-tnav").children,function(a){a.setAttribute("aria-current",a.dataset.t===k?"page":"false")});
TOOLS.forEach(function(t){$("fx-t-"+t[0]).hidden=t[0]!==k});
if(!built[k]){built[k]=true;BUILD[k]($("fx-t-"+k))}else if(REFRESH[k])REFRESH[k]()}
function card(host,title,desc){var c=E("div","fx-card");c.appendChild(E("h2",null,title));if(desc)c.appendChild(E("p","fx-d",desc));host.appendChild(c);return c}
function field(lab,input,small){var l=E("label");l.appendChild(D.createTextNode(lab));if(small)l.appendChild(E("small",null,small));l.appendChild(input);return l}
function inp(id,ph,type,val){var i=E("input");i.id=id;if(ph)i.placeholder=ph;if(type)i.type=type;if(val!=null)i.value=val;return i}
function ta(id,ph,rows){var t=E("textarea");t.id=id;if(ph)t.placeholder=ph;t.rows=rows||4;return t}
function selOf(id,opts,val){var s=E("select");s.id=id;opts.forEach(function(o){s.appendChild(new Option(o[1],o[0]))});if(val!=null)s.value=val;return s}
function expText(p){if(!p||p.ey===""||p.ey==null)return"";var y=+p.ey,m=+(p.em||0);if(!y&&!m)return"Fresher";return y+(y===1?" year":" years")+(m?" "+m+(m===1?" month":" months"):"")}
var REFRESH={};
var BUILD={};

/* ---- AI writing help ---- */
var sp=null;function getSample(){if(!sp)sp=(window.claude&&claude.use)?claude.use("sample").catch(function(){return null}):Promise.resolve(null);return sp}
BUILD.ai=function(host){var mode="cover",ctrl=null;
var c=card(host,"AI writing help","Claude writes a first draft from your profile and the job. It only uses facts you have given, so check every line and change anything that isn't right before you send it.");
var seg=E("div","fx-seg");seg.setAttribute("role","group");seg.setAttribute("aria-label","What to write");
var MODES=[["cover","Cover letter"],["bullets","Improve resume points"],["interview","Interview questions"],["feedback","Feedback on my answer"]];
MODES.forEach(function(m){var b=B("",m[1]);b.dataset.m=m[0];b.setAttribute("aria-pressed",m[0]===mode);b.onclick=function(){mode=m[0];Array.prototype.forEach.call(seg.children,function(x){x.setAttribute("aria-pressed",x.dataset.m===mode)});sync()};seg.appendChild(b)});
c.appendChild(seg);
var f=E("form","fx-form");f.style.marginTop="16px";f.noValidate=true;
var co=inp("ai-co","e.g. Infosys"),ro=inp("ai-role","e.g. Java Developer");co.setAttribute("list","fx-co-l");
var g2=E("div","fx-grid2");g2.append(field("Company",co),field("Job title",ro));f.appendChild(g2);
var jd=ta("ai-jd","Paste the job description for a better match",5),jdl=field("Job description",jd,"Optional");f.appendChild(jdl);
var bl=ta("ai-bul","One point per line, e.g. Built REST APIs in Spring Boot for the billing team",6),bll=field("Your current resume points",bl,"One per line. Numbers and facts stay exactly as you wrote them.");f.appendChild(bll);
var qq=inp("ai-q","e.g. Tell me about a time you handled a tough deadline"),ql=field("Interview question",qq);var an=ta("ai-ans","Type your answer the way you would say it",6),anl=field("Your answer",an);f.append(ql,anl);
var srcs=E("div","fx-ai-src");srcs.setAttribute("aria-label","Profile details used");f.appendChild(srcs);
var err=E("p","fx-err");err.setAttribute("role","alert");f.appendChild(err);
var row=E("div","fx-row"),go=E("button","fx-btn pri");go.type="submit";go.innerHTML=svg("spark")+"<span>Write it</span>";var stop=B("fx-btn",svg("stop")+"Stop");stop.hidden=true;row.append(go,stop);f.appendChild(row);c.appendChild(f);
var oc=card(host,"Draft",null),out=E("div","fx-out empty","Your draft will appear here.");out.setAttribute("aria-live","polite");out.id="ai-out";oc.appendChild(out);
var orow=E("div","fx-row");orow.style.marginTop="12px";var cp=B("fx-btn",svg("copy")+"Copy"),dlb=B("fx-btn",svg("dl")+"Download as text"),om=E("span","fx-note");om.setAttribute("role","status");orow.append(cp,dlb,om);oc.appendChild(orow);
var note=E("p","fx-note","Drafts are written by Claude from what you type here and your saved profile. Nothing is sent to employers.");note.style.marginTop="10px";oc.appendChild(note);
function sync(){jdl.hidden=mode==="feedback";bll.hidden=mode!=="bullets";ql.hidden=anl.hidden=mode!=="feedback";go.querySelector("span").textContent={cover:"Write cover letter",bullets:"Improve my points",interview:"Get interview questions",feedback:"Check my answer"}[mode];
var p=prof()||{},u=user()||{};srcs.textContent="";srcs.appendChild(E("span",null,"Uses from your profile:"));srcs.firstChild.style.background="none";
[["Name",u.name],["Headline",p.headline],["Experience",expText(p)],["Skills ("+(p.skills||[]).length+")",(p.skills||[]).length],["Jobs ("+(p.emp||[]).length+")",(p.emp||[]).length],["Certifications ("+(p.cert||[]).length+")",(p.cert||[]).length]].forEach(function(x){srcs.appendChild(E("span",x[1]?null:"no",x[0]))})}
REFRESH.ai=sync;
var u0=user();if(state.role)ro.value=state.role;var p0=prof();if(!ro.value&&p0&&p0.headline)ro.value=p0.headline.split("|")[0].trim();var rj=$("r-jd");if(rj&&rj.value.trim())jd.value=rj.value.trim();
sync();
var noAI=false;getSample().then(function(s){if(!s){noAI=true;go.disabled=true;err.textContent="AI help isn't available in this view of the site."}});
function facts(){var p=prof()||{},u=user()||{},L=[];
L.push("Name: "+(u.name||"(not given)"));if(p.headline)L.push("Headline: "+p.headline);var ex=expText(p);if(ex)L.push("Total experience: "+ex);if(p.city)L.push("City: "+p.city);
if((p.skills||[]).length)L.push("Skills: "+p.skills.join(", "));
(p.emp||[]).forEach(function(e,i){L.push("Job "+(i+1)+": "+[e.title,e.co,e.loc].filter(Boolean).join(", ")+(e.from?" ("+e.from+" to "+(e.cur?"present":e.to||"")+")":"")+(e.desc?"\n  Work done: "+e.desc.replace(/\n+/g,"; "):""))});
(p.cert||[]).forEach(function(x){L.push("Certification: "+x.name+(x.org?" from "+x.org:"")+(x.date?" ("+x.date+")":""))});
return L.join("\n")}
function prompt(){var C=co.value.trim(),R=ro.value.trim(),J=jd.value.trim().slice(0,6000);
var base="You help a job seeker in India. Use ONLY the facts in CANDIDATE FACTS and what the user typed. Never invent employers, job titles, dates, numbers, tools, results or qualifications. If something useful is missing, write a short placeholder in square brackets like [add result]. Write plain text only: no markdown, no asterisks, no # headings.\n\nCANDIDATE FACTS:\n"+facts()+"\n\n";
if(mode==="cover")return base+"TASK: Write a cover letter for the job of "+(R||"[job title]")+" at "+(C||"[company]")+". 200 to 280 words. Start with 'Dear Hiring Manager,' and end with 'Regards,' and the candidate's name. Pick the 2 or 3 facts that best match the job and say why they matter for this role. Professional, warm and direct; no clichés like 'I am writing to express my interest'. Output only the letter."+(J?"\n\nJOB DESCRIPTION:\n"+J:"");
if(mode==="bullets")return base+"TASK: Rewrite each of these resume points so it is stronger for the job of "+(R||"the target role")+(C?" at "+C:"")+". Rules: start with a strong action verb; at most 25 words; keep every fact and number exactly as given; never add a number or result that is not in the original point; if a point has no result, end it with [add result, e.g. time saved or % improved]; use the job description's words only where the candidate's facts support them. Output one rewritten point per line, each starting with '• ', in the same order. Then a blank line and 'Tips:' with 2 short tips.\n\nPOINTS:\n"+bl.value.trim()+(J?"\n\nJOB DESCRIPTION:\n"+J:"");
if(mode==="interview")return base+"TASK: List 10 interview questions this candidate is likely to be asked for "+(R||"this role")+(C?" at "+C:"")+": 4 about the role's skills, 3 behavioural, 2 about why this company and role, 1 HR question. Number them 1 to 10. Under each, one line starting 'How to answer:' with a 1 to 2 sentence hint that points to a real item from the candidate facts where one fits."+(J?"\n\nJOB DESCRIPTION:\n"+J:"");
return base+"TASK: Give feedback on the candidate's interview answer"+(R?" for a "+R+" role":"")+(C?" at "+C:"")+". Use these sections, each title on its own line: 'What works' (1 to 2 lines), 'What to improve' (3 points starting with '• '), 'Stronger answer' (rewrite it with the STAR method: situation, task, action, result; keep only facts the candidate gave and use [add ...] for missing details), and finally 'Score: N/10'.\n\nQUESTION: "+qq.value.trim()+"\n\nANSWER:\n"+an.value.trim()}
function clean(t){return t.replace(/\*\*|__/g,"").replace(/^#{1,6}\s*/gm,"").replace(/^\s*[\*\-]\s+/gm,"• ")}
f.onsubmit=function(e){e.preventDefault();err.textContent="";
if(mode==="bullets"&&!bl.value.trim()){err.textContent="Paste at least one resume point.";bl.focus();return}
if(mode==="feedback"&&(!qq.value.trim()||an.value.trim().length<20)){err.textContent=!qq.value.trim()?"Type the interview question.":"Type your answer (at least a couple of sentences).";(qq.value.trim()?an:qq).focus();return}
if((mode==="cover"||mode==="interview")&&!ro.value.trim()){err.textContent="Type the job title.";ro.focus();return}
go.disabled=true;stop.hidden=false;out.className="fx-out busy";out.textContent="Writing…";om.textContent="";
getSample().then(function(s){if(!s){noAI=true;out.className="fx-out empty";out.textContent="AI help isn't available in this view of the site.";return}
ctrl=new AbortController();return s(prompt(),{onText:function(o){out.textContent=clean(o.text)},signal:ctrl.signal,cache:false}).then(function(r){out.className="fx-out";out.textContent=clean(r.text)+(r.truncated?"\n\n[The draft was cut short. Press the button again for a full version.]":"")},function(x){out.className="fx-out";var part=x&&x.text?clean(x.text)+"\n\n":"";
if(x&&x.code==="not_granted"){out.className="fx-out empty";out.textContent="AI help wasn't allowed. Press the button again and allow it to use Claude."}
else if(x&&x.code==="rate_limited")out.textContent=part+"Too many requests right now. Wait a minute, then try again.";
else if(x&&(x.name==="AbortError"||x.code==="aborted"||ctrl.signal.aborted))out.textContent=part+"[Stopped]";
else out.textContent=part+"Something went wrong. Try again in a moment."})}).then(function(){go.disabled=noAI;stop.hidden=true;ctrl=null},function(){go.disabled=noAI;stop.hidden=true;ctrl=null})};
stop.onclick=function(){if(ctrl)ctrl.abort()};
function txt(){return out.classList.contains("empty")?"":out.textContent.trim()}
cp.onclick=function(){var t=txt();if(!t){om.textContent="Write a draft first.";return}copyText(t,function(m){om.textContent=m})};
dlb.onclick=function(){var t=txt();if(!t){om.textContent="Write a draft first.";return}save({cover:"cover-letter",bullets:"resume-points",interview:"interview-questions",feedback:"answer-feedback"}[mode]+(co.value.trim()?"-"+fileSafe(co.value.trim()):"")+".txt",t,"text/plain",function(m){om.textContent=m})}};

/* ---- salary: new tax regime FY 2026-27 ---- */
var SLABS=[[400000,0],[800000,.05],[1200000,.10],[1600000,.15],[2000000,.20],[2400000,.25],[Infinity,.30]];
function slabTax(x){var prev=0,tax=0,rows=[];SLABS.forEach(function(s){var amt=Math.max(0,Math.min(x,s[0])-prev);rows.push({from:prev,to:s[0],rate:s[1],amt:amt,tax:amt*s[1]});tax+=amt*s[1];prev=s[0]});return{tax:tax,rows:rows}}
function surRate(x){return x>20000000?.25:x>10000000?.15:x>5000000?.10:0}
function taxOn(x){var b=slabTax(x).tax,rel=0;if(x<=1200000)rel=b;else if(b>x-1200000)rel=b-(x-1200000);var t=b-rel,sr=surRate(x),sur=t*sr;
if(sr){var th=x>20000000?20000000:x>10000000?10000000:5000000,atTh=slabTax(th).tax*(1+surRate(th));if(t+sur>atTh+(x-th))sur=Math.max(0,atTh+(x-th)-t)}
var cess=(t+sur)*.04;return{base:b,rel:rel,sur:sur,cess:cess,total:Math.round(t+sur+cess)}}
function calc(o){var ctc=o.ctc,basic=ctc*o.basic/100,pfB=o.pf==="cap"?Math.min(basic,180000):basic,pf=o.pf==="none"?0:pfB*.12,erPf=o.er?pf:0,grat=o.grat?basic*.0481:0,
gross=Math.max(0,ctc-erPf-grat),vari=Math.min(gross,ctc*o.vp/100),taxable=Math.max(0,gross-75000),t=taxOn(taxable),inhand=gross-pf-o.pt-t.total,
share=gross?t.total*(gross-vari)/gross:0,month=(gross-vari-pf-o.pt-share)/12,varNet=vari-(t.total-share);
return{ctc:ctc,basic:basic,pf:pf,erPf:erPf,grat:grat,gross:gross,vari:vari,taxable:taxable,t:t,inhand:inhand,month:month,varNet:varNet,pt:o.pt}}
function money(v){v=String(v||"").replace(/[,₹\s]/g,"");var lakh=/l(akh|pa|ac)?$/i.test(v),cr=/cr(ore)?$/i.test(v);var n=parseFloat(v);if(!isFinite(n)||n<0)return 0;if(cr)return n*1e7;if(lakh||n<=500)return n*1e5;return n}
BUILD.salary=function(host){var c=card(host,"In-hand salary calculator","Find your take-home pay from your CTC under the new tax regime for FY 2026-27. It's an estimate; your payslip can differ a little.");
var f=E("form","fx-form");f.noValidate=true;
var ctc=inp("sc-ctc","e.g. 12 or 12,00,000",null,"12");ctc.inputMode="decimal";
var vp=inp("sc-vp",null,"number","10");vp.min=0;vp.max=50;var bp=inp("sc-bp",null,"number","40");bp.min=20;bp.max=70;
var pf=selOf("sc-pf",[["full","12% of basic pay"],["cap","12% of ₹15,000 (₹1,800 a month)"],["none","No PF"]],"full");
var pt=inp("sc-pt",null,"number","2500");pt.min=0;pt.max=2500;
var er=E("input");er.type="checkbox";er.checked=true;er.id="sc-er";var gr=E("input");gr.type="checkbox";gr.id="sc-gr";
var g1=E("div","fx-grid2");g1.append(field("Annual CTC",ctc,"In lakhs (12) or in full (12,00,000)"),field("Variable or bonus pay, % of CTC",vp,"Paid once or twice a year, not monthly"));
var g2=E("div","fx-grid2");g2.append(field("Basic pay, % of CTC",bp,"Usually 40% to 50%. Check your offer letter."),field("Provident fund (PF), your share",pf));
var g3=E("div","fx-grid2");g3.append(field("Professional tax a year (₹)",pt,"Up to ₹2,500. It's 0 in states like Delhi."));
var cbs=E("div");cbs.style.display="grid";cbs.style.gap="6px";cbs.style.alignContent="end";var l1=E("label","cb"),l2=E("label","cb");l1.append(er,D.createTextNode("Employer's PF is part of my CTC"));l2.append(gr,D.createTextNode("Gratuity is part of my CTC (4.81% of basic)"));cbs.append(l1,l2);g3.appendChild(cbs);
f.append(g1,g2,g3);c.appendChild(f);
var rc=card(host,"Your take-home pay",null),kpi=E("div","fx-kpi");rc.appendChild(kpi);
var bar=E("div","fx-bar");bar.style.margin="16px 0 8px";bar.setAttribute("role","img");var leg=E("div","fx-leg");rc.append(bar,leg);
var bc=card(host,"How it's worked out",null),sw=E("div","fx-scroll"),tb=E("table","fx-tbl");sw.appendChild(tb);bc.appendChild(sw);
var sc=card(host,"Tax slabs used (new regime, FY 2026-27)",null),sw2=E("div","fx-scroll"),tb2=E("table","fx-tbl");sw2.appendChild(tb2);sc.appendChild(sw2);
var src=E("p","fx-note");src.style.marginTop="10px";src.textContent="Budget 2026 kept the new-regime slabs from FY 2025-26. The standard deduction is ₹75,000, and income up to ₹12 lakh after it pays no tax because of the section 87A rebate (with marginal relief just above ₹12 lakh). Health and education cess is 4%. Professional tax isn't deductible in the new regime. HRA and 80C deductions aren't allowed in the new regime, so they aren't asked for.";sc.appendChild(src);
function row(t,cells,cls){var tr=E("tr",cls);cells.forEach(function(v,i){tr.appendChild(E(i===0?"th":"td",null,v))});tr.firstChild.setAttribute("scope","row");t.appendChild(tr)}
function draw(){var o={ctc:money(ctc.value),vp:Math.min(50,Math.max(0,+vp.value||0)),basic:Math.min(70,Math.max(20,+bp.value||40)),pf:pf.value,pt:Math.min(2500,Math.max(0,+pt.value||0)),er:er.checked,grat:gr.checked},r=calc(o);
kpi.textContent="";[["hi",inr(r.month),"In hand each month (fixed pay)"],["",inr(r.inhand),"In hand for the year, with variable pay"],["",inr(r.t.total),"Income tax for the year"],["",(r.gross?(r.t.total/r.gross*100).toFixed(1):"0.0")+"%","Tax as a share of gross pay"]].forEach(function(k){var d=E("div",k[0]);d.append(E("b",null,k[1]),E("span",null,k[2]));kpi.appendChild(d)});
var parts=[["In hand",r.inhand,"var(--good)"],["Income tax",r.t.total,"#e5484d"],["Your PF",r.pf,"#3b7bff"],["Employer PF and gratuity",r.erPf+r.grat,"#a855f7"],["Professional tax",r.pt,"#f5a524"]].filter(function(p){return p[1]>0});
bar.textContent="";leg.textContent="";var tot=parts.reduce(function(s,p){return s+p[1]},0)||1;parts.forEach(function(p){var i=E("i");i.style.width=(p[1]/tot*100)+"%";i.style.background=p[2];bar.appendChild(i);var s=E("span",null,p[0]+" "+inr(p[1]));s.style.setProperty("--c",p[2]);leg.appendChild(s)});
bar.setAttribute("aria-label","Where your CTC goes: "+parts.map(function(p){return p[0]+" "+inr(p[1])}).join(", "));
tb.textContent="";var th=E("thead"),htr=E("tr");htr.append(E("th",null,"Item"),E("th",null,"For the year"));th.appendChild(htr);tb.appendChild(th);var bd=E("tbody");tb.appendChild(bd);
row(bd,["CTC",inr(r.ctc)]);if(r.erPf)row(bd,["Less employer's PF","− "+inr(r.erPf)]);if(r.grat)row(bd,["Less gratuity","− "+inr(r.grat)]);row(bd,["Gross salary",inr(r.gross)],"tot");
row(bd,["Less standard deduction (for tax only)","− "+inr(Math.min(75000,r.gross))]);row(bd,["Taxable income",inr(r.taxable)]);row(bd,["Tax by slabs",inr(r.t.base)]);
if(r.t.rel)row(bd,[r.taxable<=1200000?"Less rebate under section 87A":"Less marginal relief","− "+inr(r.t.rel)]);if(r.t.sur)row(bd,["Add surcharge",inr(r.t.sur)]);row(bd,["Add 4% cess",inr(r.t.cess)]);row(bd,["Income tax",inr(r.t.total)],"tot");
row(bd,["Gross salary",inr(r.gross)]);row(bd,["Less income tax","− "+inr(r.t.total)]);if(r.pf)row(bd,["Less your PF","− "+inr(r.pf)]);if(r.pt)row(bd,["Less professional tax","− "+inr(r.pt)]);row(bd,["In hand for the year",inr(r.inhand)],"tot");
if(r.vari)row(bd,["Of which variable pay, after tax",inr(r.varNet)]);row(bd,["In hand each month, fixed pay",inr(r.month)],"tot");
tb2.textContent="";var t2h=E("thead"),t2r=E("tr");t2r.append(E("th",null,"Taxable income"),E("th",null,"Rate"),E("th",null,"Your tax"));t2h.appendChild(t2r);tb2.appendChild(t2h);var b2=E("tbody");tb2.appendChild(b2);
slabTax(r.taxable).rows.forEach(function(s){row(b2,[s.to===Infinity?"Above "+inr(s.from):inr(s.from)+" to "+inr(s.to),(s.rate*100)+"%",inr(s.tax)])})}
f.addEventListener("input",draw);f.addEventListener("change",draw);f.onsubmit=function(e){e.preventDefault()};draw()};

/* ---- compare offers ---- */
BUILD.offers=function(host){var c=card(host,"Compare job offers","Enter up to 3 offers. Take-home pay uses the same new-regime tax rules as the salary calculator, with basic pay at 40% of CTC and PF at 12% of basic.");
var wrap=E("div","fx-offers");c.appendChild(wrap);var addB=B("fx-btn",svg("plus")+"Add a third offer");addB.style.marginTop="12px";c.appendChild(addB);
var rc=card(host,"Side by side",null),sw=E("div","fx-scroll"),tb=E("table","fx-tbl");sw.appendChild(tb);var verdict=E("p",null);verdict.style.margin="12px 0 0";verdict.style.fontWeight="700";rc.append(sw,verdict);
var offers=[{n:"Offer A",ctc:"",vp:"10",jb:"",days:"5",com:"30"},{n:"Offer B",ctc:"",vp:"10",jb:"",days:"3",com:"45"}];
function draw(){wrap.textContent="";offers.forEach(function(o,i){var d=E("div","fx-offer fx-form"),h=E("div");h.style.display="flex";h.style.justifyContent="space-between";h.style.alignItems="center";h.appendChild(E("h3",null,"Offer "+(i+1)));
if(i===2){var x=B("fx-ico",svg("trash"),"Remove offer 3");x.onclick=function(){offers.pop();draw()};h.appendChild(x)}d.appendChild(h);var pr=null;
[["n","Company","text",""],["ctc","Annual CTC","text","In lakhs or in full"],["vp","Variable pay %","number",""],["jb","Joining bonus (₹)","text",""],["days","Office days a week","number",""],["com","Commute (min, one way)","number",""]].forEach(function(fd){var iEl=inp("of-"+i+"-"+fd[0],fd[0]==="ctc"?"e.g. 14":"",fd[2]==="number"?"number":null,o[fd[0]]);if(fd[0]==="n")iEl.setAttribute("list","fx-co-l");if(fd[2]==="number"){iEl.min=0}
iEl.oninput=function(){o[fd[0]]=iEl.value;table()};var lb=field(fd[1],iEl,fd[3]||null);if(fd[0]==="vp"||fd[0]==="days"){pr=E("div","pair");d.appendChild(pr)}(fd[0]==="vp"||fd[0]==="jb"||fd[0]==="days"||fd[0]==="com"?pr:d).appendChild(lb)});wrap.appendChild(d)});addB.hidden=offers.length>=3;table()}
addB.onclick=function(){offers.push({n:"Offer C",ctc:"",vp:"10",jb:"",days:"5",com:"30"});draw();var f=$("of-2-n");if(f)f.focus()};
function table(){var rs=offers.map(function(o){var ctc=money(o.ctc),r=calc({ctc:ctc,vp:Math.min(50,Math.max(0,+o.vp||0)),basic:40,pf:"full",pt:2500,er:true,grat:false}),jb=money(o.jb);
var hrs=(+o.days||0)*4.33*2*(+o.com||0)/60;return{n:(o.n||"").trim()||"Offer",ctc:ctc,r:r,jb:jb,first:r.inhand+jb*(1-(r.t.total/(r.gross||1))),hrs:hrs}});
tb.textContent="";var th=E("thead"),tr=E("tr");tr.appendChild(E("th",null,""));rs.forEach(function(x){tr.appendChild(E("th",null,x.n))});th.appendChild(tr);tb.appendChild(th);var bd=E("tbody");tb.appendChild(bd);
var ROWS=[["CTC",function(x){return x.ctc},0,inr],["In hand each month (fixed)",function(x){return x.r.month},1,inr],["Variable pay after tax (year)",function(x){return x.r.varNet},1,inr],["Joining bonus after tax (est.)",function(x){return x.jb*(1-(x.r.t.total/(x.r.gross||1)))},1,inr],["Income tax (year)",function(x){return x.r.t.total},-1,inr],["Cash in hand, first year",function(x){return x.first},1,inr],["Commute hours a month",function(x){return x.hrs},-1,function(v){return Math.round(v)+" h"}]];
ROWS.forEach(function(R){var vals=rs.map(R[1]),ok=rs.filter(function(x){return x.ctc>0}).length>1,best=R[2]>0?Math.max.apply(null,vals):Math.min.apply(null,vals);var t=E("tr",R[0]==="Cash in hand, first year"?"tot":null),h=E("th",null,R[0]);h.scope="row";t.appendChild(h);
vals.forEach(function(v,i){var td=E("td",ok&&R[2]&&rs[i].ctc>0&&v===best&&vals.filter(function(z){return z===best}).length===1?"best":null,rs[i].ctc>0?R[3](v):"–");t.appendChild(td)});bd.appendChild(t)});
var valid=rs.filter(function(x){return x.ctc>0});verdict.textContent="";if(valid.length<2){verdict.textContent="Enter the CTC for at least two offers to compare them.";verdict.style.color="var(--muted)";return}
valid.sort(function(a,b){return b.first-a.first});var d=valid[0].first-valid[1].first;verdict.style.color="var(--ink)";verdict.textContent=d<1000?"Both offers give about the same cash in the first year. Compare the role, team, learning and commute.":valid[0].n+" gives about "+inr(d)+" more cash in hand in the first year ("+inr(d/12)+" a month)."+(valid[0].hrs>valid[1].hrs+5?" It also means about "+Math.round(valid[0].hrs-valid[1].hrs)+" more hours of commuting a month.":"")}
draw()};

/* ---- email templates ---- */
var TPL={
resign:{n:"Resignation letter",f:["name","manager","role","company","notice","lwd"],t:function(v){return"Subject: Resignation – "+v.name+"\n\nDear "+v.manager+",\n\nPlease accept this letter as formal notice of my resignation from my position as "+v.role+" at "+v.company+". As per my notice period of "+v.notice+" days, my last working day will be "+v.lwd+".\n\nI am grateful for the opportunities I have had here and for your support and guidance. I will do everything I can to make the handover smooth, including documenting my current work and helping whoever takes it over.\n\nPlease let me know the next steps for the exit process.\n\nThank you,\n"+v.name}},
buyout:{n:"Notice period buyout request",f:["name","manager","role","company","lwd","join","early"],t:function(v){return"Subject: Request for early release from notice period\n\nDear "+v.manager+",\n\nI have resigned from my role as "+v.role+" at "+v.company+", and my notice period ends on "+v.lwd+". I have accepted an offer that needs me to join by "+v.join+".\n\nI request an early release, with my last working day on "+v.early+". I am happy to buy out the remaining notice period as per company policy, by adjustment against my full and final settlement or by direct payment.\n\nBefore I leave, I will complete a full handover: documenting open tasks, transferring access and briefing my team.\n\nI would be grateful for your support with this request.\n\nRegards,\n"+v.name}},
follow:{n:"Follow-up after an interview",f:["name","recruiter","jobrole","jobco","idate","phone"],t:function(v){return"Subject: Thank you – "+v.jobrole+" interview\n\nDear "+v.recruiter+",\n\nThank you for speaking with me on "+v.idate+" about the "+v.jobrole+" role at "+v.jobco+". I enjoyed learning about the team and the work, and I am even more interested in joining.\n\nI wanted to ask if there is an update on the next steps. I am happy to share anything else you need.\n\nRegards,\n"+v.name+(v.phone?"\n"+v.phone:"")}},
refer:{n:"Referral request (LinkedIn message)",f:["name","contact","jobrole","jobco","joblink","exp","skills"],t:function(v){return"Hi "+v.contact+",\n\nI hope you're doing well. I'm "+v.name+", with "+v.exp+" of experience in "+v.skills+". I saw an opening for "+v.jobrole+" at "+v.jobco+(v.joblink?" ("+v.joblink+")":"")+" and I think my background is a good fit.\n\nWould you be open to referring me? I can send my resume and anything else that makes it easy for you.\n\nThank you for your time either way!\n"+v.name}}};
var FL={name:"Your name",manager:"Manager's name",recruiter:"Recruiter's name",contact:"Their first name",role:"Your current job title",company:"Your current company",jobrole:"Job title you want",jobco:"Company you applied to",notice:"Notice period (days)",lwd:"Last working day",join:"Joining date at new company",early:"Requested last working day",idate:"Interview date",phone:"Your phone",joblink:"Job link or job ID",exp:"Your experience",skills:"Your main skills"};
BUILD.templates=function(host){var cur="resign",vals={};var p=prof()||{},u=user()||{};
vals.name=u.name||"";vals.phone=p.phone||"";vals.exp=expText(p)&&expText(p)!=="Fresher"?expText(p):"";vals.skills=(p.skills||[]).slice(0,3).join(", ");vals.notice="90";var cj=(p.emp||[]).filter(function(e){return e.cur})[0];if(cj){vals.role=cj.title;vals.company=cj.co}if(state.role)vals.jobrole=state.role.trim();
var c=card(host,"Email and message templates","Pick a template, fill in the blanks, then copy it. You can edit the text below before copying.");
var seg=E("div","fx-seg");seg.setAttribute("role","group");seg.setAttribute("aria-label","Template");Object.keys(TPL).forEach(function(k){var b=B("",TPL[k].n);b.dataset.k=k;b.setAttribute("aria-pressed",k===cur);b.onclick=function(){cur=k;Array.prototype.forEach.call(seg.children,function(x){x.setAttribute("aria-pressed",x.dataset.k===cur)});fields()};seg.appendChild(b)});c.appendChild(seg);
var f=E("form","fx-form");f.style.marginTop="16px";f.onsubmit=function(e){e.preventDefault()};var fg=E("div","fx-grid2");f.appendChild(fg);c.appendChild(f);
var oc=card(host,"Your text",null),out=E("textarea","fx-in");out.id="tpl-out";out.rows=14;out.setAttribute("aria-label","Template text, you can edit it");out.style.minHeight="300px";out.style.lineHeight="1.55";oc.appendChild(out);
var orow=E("div","fx-row");orow.style.marginTop="12px";var cp=B("fx-btn pri",svg("copy")+"Copy"),dlb=B("fx-btn",svg("dl")+"Download as text"),om=E("span","fx-note");om.setAttribute("role","status");orow.append(cp,dlb,om);oc.appendChild(orow);
function blank(k){return vals[k]&&String(vals[k]).trim()?String(vals[k]).trim():"["+FL[k].toLowerCase()+"]"}
function fill(){var v={};TPL[cur].f.forEach(function(k){v[k]=k==="phone"||k==="joblink"?(vals[k]||"").trim():blank(k)});out.value=TPL[cur].t(v)}
function fields(){fg.textContent="";TPL[cur].f.forEach(function(k){var isD=/^(lwd|join|early|idate)$/.test(k),i=inp("tp-"+k,null,isD?"date":k==="notice"?"number":null,isD?(vals[k+"_iso"]||""):(vals[k]||""));if(k==="company"||k==="jobco")i.setAttribute("list","fx-co-l");
i.oninput=function(){if(isD){vals[k+"_iso"]=i.value;vals[k]=fmtD(i.value)}else vals[k]=i.value;fill()};i.onchange=i.oninput;fg.appendChild(field(FL[k],i,k==="phone"||k==="joblink"?"Optional":null))});fill()}
cp.onclick=function(){copyText(out.value,function(m){om.textContent=m})};dlb.onclick=function(){save(fileSafe(TPL[cur].n)+".txt",out.value,"text/plain",function(m){om.textContent=m})};
fields()};

/* ---- skill gap ---- */
var ROLES={"Java developer":["java","spring boot","hibernate","sql","rest api","microservices","git","junit","docker","aws"],
"Python developer":["python","sql","rest api","git","docker","linux","aws","pandas","postgresql","agile"],
"Frontend developer":["javascript","typescript","react","html","css","git","rest api","figma","jira","agile"],
"Full stack developer":["javascript","react","node.js","sql","mongodb","rest api","git","docker","aws","html"],
"Data analyst":["sql","excel","power bi","tableau","python","statistics","data analysis","pandas","communication","stakeholder management"],
"Data scientist":["python","machine learning","statistics","sql","pandas","numpy","deep learning","tensorflow","nlp","data analysis"],
"Data engineer":["python","sql","spark","etl","data engineering","aws","snowflake","databricks","big data","git"],
"AI / ML engineer":["python","machine learning","deep learning","pytorch","tensorflow","nlp","generative ai","llm","docker","aws"],
"DevOps engineer":["linux","docker","kubernetes","jenkins","terraform","ci/cd","aws","git","python","networking"],
"Cloud engineer":["aws","azure","gcp","linux","terraform","docker","kubernetes","networking","python","cloud"],
"QA automation engineer":["selenium","test automation","java","api testing","postman","jira","sql","agile","manual testing","git"],
"Cybersecurity analyst":["cybersecurity","siem","networking","linux","risk management","python","audit","cloud"],
"SAP consultant":["sap","sql","excel","stakeholder management","project management","communication"],
"Business analyst":["sql","excel","power bi","jira","agile","stakeholder management","communication","data analysis","project management"],
"Product manager":["product management","stakeholder management","agile","jira","data analysis","sql","figma","communication","leadership"],
"Digital marketer":["digital marketing","seo","excel","communication","crm","data analysis"],
"Accountant":["accounting","tally","gst","excel","financial analysis","audit","budgeting","ms office"],
"HR recruiter":["recruitment","hr operations","communication","excel","ms office","stakeholder management","payroll"],
"Sales executive":["sales","business development","crm","communication","customer service","excel"]};
BUILD.skills=function(host){var c=card(host,"Find your skill gap","Choose a target role, or paste a job description, and see which skills you already have and which to learn next, with free places to learn them.");
var f=E("form","fx-form");f.onsubmit=function(e){e.preventDefault();draw()};var opts=[["",'Choose a role']].concat(Object.keys(ROLES).map(function(k){return[k,k]})).concat([["jd","From a job description I paste"]]);
var sel=selOf("sg-role",opts,"");var jd=ta("sg-jd","Paste the job description",6),jdl=field("Job description",jd);jdl.hidden=true;
var mine=inp("sg-mine","e.g. Java, SQL, Git"),g=E("div","fx-grid2");g.append(field("Target role",sel),field("Extra skills you have",mine,"Added to the skills in your profile"));f.append(g,jdl);
var go=E("button","fx-btn pri","Check my skills");go.type="submit";go.style.justifySelf="start";f.appendChild(go);c.appendChild(f);
var p0=prof();if(state.role){var m=Object.keys(ROLES).filter(function(k){return k.toLowerCase().split(" ")[0]===state.role.toLowerCase().split(" ")[0]})[0];if(m)sel.value=m}
if(!sel.value&&p0&&p0.headline){var m2=Object.keys(ROLES).filter(function(k){return hasT(p0.headline,k.split(" ")[0])})[0];if(m2)sel.value=m2}
var rj=$("r-jd");if(rj&&rj.value.trim()&&!sel.value){sel.value="jd";jd.value=rj.value.trim();jdl.hidden=false}
sel.onchange=function(){jdl.hidden=sel.value!=="jd";if(sel.value&&sel.value!=="jd")draw()};
var rc=card(host,"Your result",null);var res=E("div");rc.appendChild(res);
function draw(){res.textContent="";var p=prof()||{},have=(p.skills||[]).concat(mine.value.split(",")).map(function(s){return s.trim()}).filter(Boolean),req=[];
if(sel.value==="jd"){var t=jd.value;if(t.trim().length<40){res.appendChild(E("p","fx-err","Paste the full job description first."));return}req=(typeof TERMS!=="undefined"?TERMS:[]).filter(function(x){return hasT(t,x)});if(!req.length){res.appendChild(E("p","fx-note","No skills we know were found in this job description."));return}}
else if(sel.value)req=ROLES[sel.value];else{res.appendChild(E("p","fx-note","Choose a target role above."));return}
var hv=[],miss=[];req.forEach(function(r){(have.some(function(s){return s.toLowerCase()===r||hasT(s,r)||hasT(r,s)})?hv:miss).push(r)});
var pct=Math.round(hv.length/req.length*100);var mt=E("div","fx-meter"),b=E("div","fx-bar"),i=E("i");i.style.width=pct+"%";i.style.background=pct>=70?"var(--good)":pct>=40?"#f5a524":"#e5484d";b.appendChild(i);b.setAttribute("role","img");b.setAttribute("aria-label","You have "+pct+"% of the skills");
mt.append(E("b",null,pct+"% match"),b,E("span","fx-note",hv.length+" of "+req.length+" skills"));res.appendChild(mt);
if(!have.length){var n=E("p","fx-note");n.style.marginTop="10px";n.append(D.createTextNode("You haven't added skills yet. Add them on "));var a=E("a",null,"My profile");a.href="#profile";n.append(a,D.createTextNode(" or type them above."));res.appendChild(n)}
if(hv.length){res.appendChild(E("h3",null,"Skills you have"));res.lastChild.style.cssText="font-size:.95rem;margin:16px 0 8px";var hw=E("div","fx-have");hv.forEach(function(s){hw.appendChild(E("span",null,s))});res.appendChild(hw)}
if(miss.length){res.appendChild(E("h3",null,"Skills to learn next"));res.lastChild.style.cssText="font-size:.95rem;margin:18px 0 4px";var ul=E("ul","fx-gap");ul.style.cssText="list-style:none;margin:0;padding:0";
miss.forEach(function(s){var li=E("li");li.appendChild(E("b",null,s));var l=E("span","l");[["YouTube","https://www.youtube.com/results?search_query="+enc(s+" full course")],["Coursera","https://www.coursera.org/search?query="+enc(s)],["Microsoft Learn","https://learn.microsoft.com/en-us/search/?terms="+enc(s)]].forEach(function(x){var a=E("a",null,x[0]);a.href=x[1];a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label","Learn "+s+" on "+x[0]);l.appendChild(a)});li.appendChild(l);ul.appendChild(li)});res.appendChild(ul);
var tip=E("p","fx-note","After you learn a skill, add it to My profile so your recommendations and resume pick it up. Coursera courses are often free to audit.");tip.style.marginTop="10px";res.appendChild(tip)}
else{var ok=E("p","fx-ok","You have every skill on this list. Make sure your resume shows each one with a real example.");ok.style.marginTop="12px";res.appendChild(ok)}}
REFRESH.skills=function(){if(sel.value)draw()};draw()};

/* ---- freshers corner ---- */
var PORTALS=[["Internshala","Internships and fresher jobs","https://internshala.com/internships/"],["PM Internship Scheme","Government paid internships at top companies","https://pminternship.mca.gov.in/"],["AICTE Internship Portal","Internships for engineering and other students","https://internship.aicte-india.org/"],["National Apprenticeship (NATS)","Paid apprenticeships for graduates and diploma holders","https://nats.education.gov.in/"],["Unstop","Hackathons, competitions and internships","https://unstop.com/internships"],["Naukri fresher jobs","Jobs for 0 years of experience","https://www.naukri.com/fresher-jobs"],["LinkedIn entry-level jobs","Internships and entry-level roles in India","https://www.linkedin.com/jobs/search/?keywords=fresher&location=India&f_E=1%2C2&f_TPR=r604800"],["Freshersworld","Off-campus drives and fresher jobs","https://www.freshersworld.com/"],["National Career Service","Government job portal, free","https://www.ncs.gov.in/"]];
var APT=[["Quantitative aptitude",["Percentages","Profit and loss","Ratio and proportion","Time and work","Speed, time and distance","Simple and compound interest","Permutations and combinations","Probability"]],
["Logical reasoning",["Number and letter series","Coding and decoding","Blood relations","Seating arrangement","Syllogisms","Data interpretation"]],
["Verbal ability",["Reading comprehension","Sentence correction","Para jumbles","Synonyms and antonyms"]],
["Coding basics",["Arrays and strings","Sorting and searching","Recursion","OOP concepts","SQL joins and group by","One full project you can explain"]],
["HR round",["Tell me about yourself (1 minute)","Strengths and weaknesses","Why this company?","Where do you see yourself in 5 years?","Willing to relocate and work shifts?"]]];
BUILD.freshers=function(host){var c=card(host,"Internships and fresher job sites","Trusted places to find internships, apprenticeships and off-campus drives. Never pay anyone to get a job or an interview.");
var ls=E("div","fx-links");PORTALS.forEach(function(p){var a=E("a","fx-link");a.href=p[2];a.target="_blank";a.rel="noopener noreferrer";a.append(E("b",null,p[0]),E("span",null,p[1]));ls.appendChild(a)});c.appendChild(ls);
var c2=card(host,"Employers that hire freshers","From the list on this site. Open their careers page to look for graduate, trainee and off-campus programmes.");var cs=E("div","fx-cos");
JOBS.filter(function(j){return j[5].indexOf("f")>-1}).slice(0,40).forEach(function(j){var a=E("a");a.href=j[3];a.target="_blank";a.rel="noopener noreferrer";var av=logoAv(j[0]);a.append(av,D.createTextNode(j[0]));a.setAttribute("aria-label",(j[6]?"Find careers page for ":"Careers page of ")+j[0]);cs.appendChild(a)});c2.appendChild(cs);
var more=E("a","fx-btn sm","See all fresher-friendly employers");more.href="#jobs";more.style.marginTop="12px";more.onclick=function(){setTimeout(function(){var b=D.querySelector('[data-exp="fresher"]');if(b&&b.getAttribute("aria-pressed")!=="true")b.click();var r=D.querySelector("main.results");if(r)r.scrollIntoView({block:"start"})},60)};c2.appendChild(more);
var c3=card(host,"Aptitude and interview checklist","Tick topics as you practise. Your progress is saved for your account in this browser.");var pr=E("div","fx-meter"),pb=E("div","fx-bar"),pi=E("i"),pt=E("b");pi.style.background="var(--good)";pb.appendChild(pi);pr.append(pt,pb);c3.appendChild(pr);
var pl=E("p","fx-note");pl.style.margin="8px 0 14px";pl.append(D.createTextNode("Practise free on "));[["IndiaBix","https://www.indiabix.com/"],["HackerRank","https://www.hackerrank.com/"]].forEach(function(x,i){var a=E("a",null,x[0]);a.href=x[1];a.target="_blank";a.rel="noopener noreferrer";if(i)pl.appendChild(D.createTextNode(" and "));pl.appendChild(a)});pl.appendChild(D.createTextNode("."));c3.appendChild(pl);
var ck=E("div","fx-chk");c3.appendChild(ck);
function drawChk(){var done=getJ("apt",{}),tot=0,n=0;ck.textContent="";APT.forEach(function(g,gi){var fs=E("fieldset");fs.appendChild(E("legend",null,g[0]));g[1].forEach(function(t,ti){var id=gi+"-"+ti,l=E("label"),i=E("input");i.type="checkbox";i.checked=!!done[id];tot++;if(i.checked)n++;i.onchange=function(){var d=getJ("apt",{});if(i.checked)d[id]=1;else delete d[id];setJ("apt",d);upd()};l.append(i,E("span",null,t));fs.appendChild(l)});ck.appendChild(fs)});pt.textContent=n+" of "+tot+" done";pi.style.width=(tot?n/tot*100:0)+"%"}
function upd(){var d=getJ("apt",{}),tot=0,n=0;APT.forEach(function(g,gi){g[1].forEach(function(t,ti){tot++;if(d[gi+"-"+ti])n++})});pt.textContent=n+" of "+tot+" done";pi.style.width=(n/tot*100)+"%"}
drawChk();REFRESH.freshers=drawChk;
var c4=card(host,"First-job resume tips",null);var ol=E("ol","fx-tips");
[["Keep it to one page."," Recruiters spend under a minute on a fresher resume."],["Put education and projects first."," Add your degree, college, year and score, then 2 or 3 projects with what you built and the tools you used."],["Show results, even small ones."," \"Built a library app used by 40 classmates\" beats \"Made a library app\"."],["Match the job description."," Use the same skill names the job uses, but only for skills you really have."],["Add internships, hackathons and certifications."," Short ones count. Say what you did, not just where."],["Use a simple layout."," One column, plain fonts, no photos or tables, so applicant tracking systems can read it."],["Add a working email, phone and LinkedIn link."," Use a professional email address."],["Check spelling twice."," Ask a friend to read it before you send it."]].forEach(function(t){var li=E("li");li.append(E("b",null,t[0]),D.createTextNode(t[1]));ol.appendChild(li)});c4.appendChild(ol);
var rb=E("a","fx-btn pri","Build my resume");rb.href="#resume";rb.style.marginTop="14px";c4.appendChild(rb)};

/* ======================= wiring ======================= */
function refreshAll(){refreshJobs();if(!vt.hidden)drawTracker()}
window.MJL_featShow=function(h){closeMenu();if(h==="#tracker")drawTracker();else if(h.indexOf("#tools")===0)showTool(h);else refreshJobs()};
var prevOnUser=window.MJL_onUser;window.MJL_onUser=function(){if(prevOnUser)prevOnUser.apply(this,arguments);onUser()};
var lastEmail=null;
function onUser(first){var u=user(),e=u?u.email:null,changed=e!==lastEmail;if(changed){lastEmail=e;filt="all";recTab="rec";built={};TOOLS.forEach(function(t){$("fx-t-"+t[0]).textContent=""});REFRESH={}}
if((changed||first)&&typeof route==="function")route();else window.MJL_featShow(location.hash)}
onUser(true);
})();
