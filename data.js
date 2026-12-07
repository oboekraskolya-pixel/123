/* Моя голова — розширення (меню, тренажери, щоденний маршрут, 4-тижневий план, розбір фільмів, повний експорт). */
(()=>{
const M=window.MH;if(!M||typeof TY=="undefined"){console.warn("data.js не завантажено");return}
const rnd=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),pick=(a,n)=>shuf(a).slice(0,n);
const dn=()=>Math.floor(new Date(today()+"T12:00:00").getTime()/864e5),stt=(v,t)=>`<div><span class="big">${v}</span><div class="mu">${t}</div></div>`;

const cs=document.createElement("style");cs.textContent=`
select{font:inherit;color:var(--tx);background:var(--bg);border:1px solid var(--bd);border-radius:12px;padding:9px;max-width:100%;margin:4px 0 8px}
.li{padding:10px 4px;border-bottom:1px solid var(--bd);cursor:pointer}.li:last-child{border:0}.bar{height:10px;background:var(--ac);border-radius:6px;min-width:2px}
.bigw{font-size:26px;font-weight:700;letter-spacing:.5px;line-height:1.7}.ok{color:var(--ok)}.no{color:var(--dg)}
.step-box{border-left:3px solid var(--ac);padding-left:12px;margin:10px 0}
@media (min-width:900px){
 body{padding-left:250px}
 .top-bar{position:fixed;left:0;top:0;bottom:0;width:250px;overflow-y:auto;padding:22px 14px;background:var(--card);border-right:1px solid var(--bd);z-index:30}
 .top-bar::before{content:"Моя голова";font-weight:700;font-size:20px;display:block;margin:0 4px 16px}
 #nav{flex-direction:column;border:0;padding:0;margin:0 0 14px;overflow:visible}#nav button{width:100%;justify-content:flex-start}
 #sub{flex-direction:column;overflow:visible;gap:4px;padding:0;margin:0;border-top:1px solid var(--bd);padding-top:12px}#sub button{border-radius:10px;text-align:left;width:100%}
 main{max-width:820px}header h1{display:none}header{justify-content:flex-end}
}
@media (max-width:899px){
 .top-bar{display:contents}
 #nav{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--card);border-top:1px solid var(--bd);margin:0;padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px));gap:0;overflow:visible;justify-content:space-around}
 #nav button{flex:1;flex-direction:column;gap:2px;border:0;background:transparent;font-size:11px;padding:6px 2px;color:var(--mu);justify-content:center}
 #nav button.on{background:var(--ac2);color:var(--ac)}#nav .ic svg{width:22px;height:22px}
 #sub{position:sticky;top:0;z-index:20;background:var(--bg);padding:6px 0;margin:0 0 6px}
 main{padding-bottom:100px}
}`;document.head.appendChild(cs);

IC.bulb='<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0 0 12 3z"/></svg>';
GR.length=0;
GR.push(
 ["today",IC.home,"Сьогодні",[]],
 ["ex",IC.pen,"Вправи",[["film","Розбери фільм"],["pos","Позиція"],["lg","Логіка"],["mem","Пам’ять"],["sp","Мовлення"],["im","Уява"],["write","Письмо"],["crit","Критичне мислення"]]],
 ["rd",IC.book,"Читання",[["daily","Текст дня"],["read","Мої тексти"],["hard","Складні тексти"],["analyze","Аналіз"],["voc","Словник"]]],
 ["kn",IC.bulb,"Знання",[["kun","Кунсткамера"],["idi","Щоденник знань"],["links","Зв’язки ідей"]]],
 ["pr",IC.chart,"Прогрес",[["plan","План 28 днів"],["sum","Підсумок"],["map","Карта знань"],["rec","Мої записи"],["diary","Щоденник"]]],
 ["more",IC.more,"Ще",[["exp","Експорт для ШІ"],["quiz","Анкета й лікар"],["ai","Правила з ШІ"],["acc","Акаунт"]]]
);
if(Array.isArray(M.PAR2))PAR.push(...M.PAR2);

/* ---------- ТЕМИ ---------- */
const ALL=[];M.TI.forEach((a,ci)=>a.forEach(n=>ALL.push({n,ci})));
const byName=n=>ALL.find(x=>x.n==n),kg=n=>og("kn",n)||{},ks=(n,p)=>so("kn",n,{...kg(n),...p});
const fill=t=>{const w=rnd(M.W);let w2=rnd(M.W);while(w2==w)w2=rnd(M.W);return t.replace(/\{w2\}/g,w2).replace(/\{w\}/g,w)};
const enc=encodeURIComponent,srcLinks=(n,ci)=>[["Вікіпедія (укр.)","https://uk.wikipedia.org/wiki/Special:Search?search="+enc(n)],["Wikipedia (англ.)","https://en.wikipedia.org/wiki/Special:Search?search="+enc(n)],["Britannica","https://www.britannica.com/search?query="+enc(n)]].concat(ci==1?[["Stanford Encyclopedia of Philosophy","https://plato.stanford.edu/search/searcher.py?query="+enc(n)]]:[]).concat([0,6,2].includes(ci)?[["Google Scholar","https://scholar.google.com/scholar?q="+enc(n)]]:[]).map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join(" · ");
const topicSel=(o,f)=>`<select data-o="${o}" data-f="${f}"><option value="">— без теми —</option>${M.TC.map((c,ci)=>`<optgroup label="${c}">${M.TI[ci].map(n=>`<option value="${esc(n)}" ${og(o,f)==n?"selected":""}>${esc(n)}</option>`).join("")}</optgroup>`).join("")}</select>`;

/* ---------- РОЗБЕРИ ФІЛЬМ (6 РІВНІВ ГЛИБИНИ + НАВІДНІ ПІДКАЗКИ) ---------- */
const FLV=[
 "",
 "Рівень 1 · Перше враження",
 "Рівень 2 · Сюжет і конфлікт",
 "Рівень 3 · Сцена та форма",
 "Рівень 4 · Герої та мотиви",
 "Рівень 5 · Підтекст і символи",
 "Рівень 6 · Критика + чернетка відгуку"
];
const FQ=[
 ["f1","1. Перше враження і післясмак: що лишилося після титрів і чому?","Назви конкретний стан, паузу, погляд або музику, а не загальне «було сильно»."],
 ["f2","2. Суть історії без спойлерів: про кого фільм і який головний конфлікт рухає дію?","Сформулюй одним-двома реченнями: чого хоче герой і що йому заважає."],
 ["f3","3. Конкретна сцена і кіномову: що в ній відбувається і як це побудовано в кадрі?","Зверни увагу на світло, дистанцію камери, монтаж, звук чи мовчання."],
 ["f4","4. Герої та їхні мотиви: яким персонаж був на початку і що в ньому зсунулося?","Чому він чинить саме так — навіть якщо це суперечливо або боляче?"],
 ["f5","5. Підтекст, мотиви, що повторюються, або внутрішня суперечність фільму","Яка деталь, простір чи репліка працює глибше за прямий сюжет?"],
 ["f6","6. Розділи «майстерність» і «особистий відгук» + чернетка думки/відгуку","Що у фільмі зроблено переконливо незалежно від смаку, де є слабке місце, і яка твоя жива думка без кліше?"]
];
const fCountByLvl=lv=>lv<=1?2:lv==2?3:lv==3?4:lv==4?5:6;
const fClarify=o=>{
 const tips=[];
 if(o.f1&&wc(o.f1)<10)tips.push("У п.1 додай конкретну деталь (сцену, звук чи кадр), яка закріпила це відчуття.");
 if(o.f3&&wc(o.f3)<12)tips.push("У п.3 уточни форму: як рухається камера, де світло й як змінюється ритм сцени?");
 if(o.f4&&wc(o.f4)<12)tips.push("У п.4 перевір мотив: чим герой ризикує або чого не визнає сам собі?");
 if(o.f5&&wc(o.f5)<12)tips.push("У п.5 спробуй знайти повторюваний образ або місце, де фільм ставить незручне запитання.");
 return tips;
};
TY.film={
 n:"Розбери фільм",
 about:"Покроковий розбір фільму у 6 рівнях глибини — від першого відгуку та сцени до підтексту, критики й власної чернетки.",
 hint:"шукай опору в конкретних епізодах і деталях, а не в готових формулах.",
 init:()=>({title:"",yr:"",lvl:1}),
 pv:o=>(o.title||"Без назви")+(o.yr?" ("+o.yr+")":"")+(o.f6?" — "+o.f6.slice(0,95):o.f1?" — "+o.f1.slice(0,95):""),
 tag:o=>(FLV[o.lvl]||FLV[1])+(o.f6?" · є чернетка":""),
 ed:k=>{
  const o=S[k],lv=Math.min(6,Math.max(1,+(o.lvl||1))),qs=FQ.slice(0,fCountByLvl(lv));
  const cl=fClarify(o);
  return `<div class="row"><div style="flex:2;min-width:180px"><label class="lb">Назва фільму</label>${ip(k,"title")}</div><div style="flex:1;min-width:90px"><label class="lb">Рік / режисер</label>${ip(k,"yr")}</div></div>
  <label class="lb">Рівень глибини розбору (1–6)</label>
  <div class="row">${[1,2,3,4,5,6].map(i=>`<button class="chip ${lv==i?"on":""}" data-a="flvl" data-v="${k}|${i}">${FLV[i]}</button>`).join("")}</div>
  ${qs.map(([f,l,h])=>`<label class="lb">${l}</label><div class="mu">${h}</div>${to(k,f,"",f=="f6"?6:3)}`).join("")}
  ${cl.length?`<div class="card warn"><b>Навідні запитання для поглиблення:</b>${cl.map(x=>`<p>• ${x}</p>`).join("")}</div>`:""}
  <div class="row"><button class="chip" data-a="cpfilm" data-v="${k}">Запит до ШІ на уточнення (без готового відгуку)</button></div>`;
 }
};

/* ---------- ПОЗИЦІЯ ТА КРИТИЧНЕ МИСЛЕННЯ ---------- */
const F={pos:{lvl:0,cat:-1},lg:{ty:-1}},LV=["","Легке","Середнє","Складне"],qOK=q=>(!F.pos.lvl||q[1]==F.pos.lvl)&&(F.pos.cat<0||q[0]==F.pos.cat);
const pickQ=()=>{const used=new Set(E("pos").map(o=>o.topic));let p=M.Q.filter(qOK);const fr=p.filter(q=>!used.has(q[2]));return rnd(fr.length?fr:(p.length?p:M.Q))};
TY.pos.init=()=>{const q=pickQ();return{topic:q[2],lvl:q[1],cat:q[0]}};
TY.pos.about="Обери рівень і тему та пройди кроки від першої інтуїції до перевірки слабких місць і висновку.";
TY.pos.top=()=>`<div class="row">${["Усі рівні","Легке","Середнє","Складне"].map((l,i)=>`<button class="chip ${F.pos.lvl==i?"on":""}" data-a="fl" data-v="pos.lvl|${i}">${l}</button>`).join("")}</div><select data-fl="pos.cat"><option value="-1">Усі теми</option>${M.QC.map((c,i)=>`<option value="${i}" ${F.pos.cat==i?"selected":""}>${c}</option>`).join("")}</select><p class="mu">У банку ${M.Q.filter(qOK).length} питань за цими фільтрами.</p>`;
TY.pos.tag=o=>(LV[o.lvl]||"")+(o.ch=="yes"?" · думка змінилась":"");
TY.pos.ed=k=>{const o=S[k];return `<label class="lb">Питання${o.lvl?" · "+LV[o.lvl]:""}${o.cat!=null&&M.QC[o.cat]?" · "+M.QC[o.cat]:""}</label>${ip(k,"topic")}<button class="chip" data-a="rt" data-v="${k}">Інше питання</button>`+[["p1","1. Перша інтуїтивна відповідь"],["p2","2. Чому я так думаю?"],["p5","3. Конкретний приклад або спостереження"],["p3","4. Найсильніший аргумент іншої сторони"],["p6","5. Де моя позиція найвразливіша?"],["p4","6. Підсумкова думка після перевірки"]].map(([f,l])=>`<label class="lb">${l}</label>${to(k,f,"",f=="p1"?2:3)}`).join("")+`<label class="lb">7. Чи змінилася моя думка після роздумів?</label><select data-o="${k}" data-f="ch">${[["","— обери —"],["no","Ні, лишилась такою самою"],["part","Частково"],["yes","Так, змінилась"]].map(a=>`<option value="${a[0]}" ${o.ch==a[0]?"selected":""}>${a[1]}</option>`).join("")}</select><div class="row">${CHIPS.map((c,i)=>`<button class="chip" data-a="chip" data-v="${k}|${i}">${c}</button>`).join("")}</div>`};
const oce=TY.crit.ed;TY.crit.init=()=>({c0:rnd(M.CRS)});TY.crit.ed=k=>oce(k)+`<button class="chip" data-a="rc" data-v="${k}">Інше твердження</button>`;

/* ---------- МОВЛЕННЯ, УЯВА, ЛОГІКА (ПРИГАДУВАННЯ ДО ПІДКАЗКИ) ---------- */
TY.sp={n:"Мовлення",about:"Тренування чіткого формулювання думки, перефразування та утримання фокусу.",hint:"говори чи пиши без зупинки, не прагнучи ідеалу з першого рядка.",init:()=>{const t=rnd(M.SP);return{pr:fill(t[0]),x:t[1]||[]}},pv:o=>(o.a||"").slice(0,110)||o.pr,tag:o=>o.a?wc(o.a)+" слів":"",
ed:k=>`<div class="card" style="margin:8px 0"><b>${esc(og(k,"pr"))}</b></div><button class="chip" data-a="rs2" data-v="${k}|sp">Інше завдання</button><label class="lb">Моя відповідь</label>${to(k,"a","",8)}${(og(k,"x")||[]).length?`<button class="chip" data-a="chk" data-v="${k}">Перевірити заборонені слова</button><p id="cx" class="mu"></p>`:""}`};
TY.im={n:"Уява й асоціації",about:"Генерація гіпотез, образів і альтернативних пояснень без передчасної цензури.",hint:"спершу накидай варіанти, потім відбирай найцікавіші.",init:()=>({pr:fill(rnd(M.IM))}),pv:o=>(o.a||"").slice(0,110)||o.pr,
ed:k=>`<div class="card" style="margin:8px 0"><b>${esc(og(k,"pr"))}</b></div><button class="chip" data-a="rs2" data-v="${k}|im">Інше завдання</button><label class="lb">Мої ідеї</label>${to(k,"a","",8)}`};
TY.lg={n:"Логіка",about:"Крок пригадування перед розбором: спершу запиши рішення й обґрунтування, і лише потім відкрий пояснення.",hint:"спробуй дійти до висновку самостійно до відкриття відповіді.",
init:()=>{const done=new Set(E("lg").map(o=>o.id));const p=M.LG.map((t,i)=>[t,i]).filter(([t])=>F.lg.ty<0||t[0]==F.lg.ty),fr=p.filter(([t,i])=>!done.has(i));return{id:rnd(fr.length?fr:p)[1]}},
top:()=>`<div class="row"><button class="chip ${F.lg.ty<0?"on":""}" data-a="fl" data-v="lg.ty|-1">Усі типи</button>${M.LT.map((l,i)=>`<button class="chip ${F.lg.ty==i?"on":""}" data-a="fl" data-v="lg.ty|${i}">${l}</button>`).join("")}</div><p class="mu">Опрацьовано задач: ${new Set(E("lg").filter(o=>o.r).map(o=>o.id)).size} із ${M.LG.length}.</p>`,
tag:o=>({ok:"вірно",part:"частково",no:"невірно"}[o.r]||"без оцінки"),pv:o=>M.LG[o.id]?M.LG[o.id][1]:"—",
ed:k=>{const o=S[k],t=M.LG[o.id];if(!t)return"";return `<p class="mu">${M.LT[t[0]]}</p><p><b>${esc(t[1])}</b></p><button class="chip" data-a="rl" data-v="${k}">Інша задача</button><label class="lb">Моя відповідь і хід думки</label>${to(k,"a","",5)}`+(o.rev?`<div class="card warn"><p><b>Відповідь:</b> ${esc(t[2])}</p><p>${esc(t[3])}</p></div><label class="lb">Як я оцінюю свою відповідь?</label><div class="row">${[["ok","Вірно"],["part","Частково"],["no","Невірно"]].map(a=>`<button class="chip ${o.r==a[0]?"on":""}" data-a="rate" data-v="${k}|${a[0]}">${a[1]}</button>`).join("")}</div>`:`<div class="row"><button class="pr" data-a="rev" data-v="${k}">Показати пояснення</button></div>`)}};

/* ---------- СЛОВНИК ---------- */
const VS={new:"нове",learning:"вчу",known:"засвоєне"},IVL=[1,3,7,14,30,60,120],dueV=()=>E("voc").filter(o=>o.w&&(o.nx||"")<=today());
TY.voc={n:"Словник",nt:true,about:"Активне пригадування понять і слів через інтервальні повторення.",hint:"",init:()=>({w:"",st:"new",rp:0,nx:today()}),pv:o=>(o.w||"Без слова")+(o.s?" — "+o.s:""),tag:o=>(VS[o.st]||"нове")+(o.nx?" · повтор "+o.nx:""),
top:()=>{const n=dueV().length;return `<div class="row"><button class="pr" data-a="vrev">Повторення${n?" ("+n+")":""}</button></div><p class="mu">Слів: ${E("voc").filter(o=>o.w).length} · засвоєних: ${E("voc").filter(o=>o.st=="known").length}. До повторення: ${n}.</p>`},
ed:k=>[["w","Слово / поняття"],["s","Просте пояснення"],["def","Точніше визначення"],["ex","Приклад у реченні"],["syn","Синоніми"],["mine","Моє власне речення"]].map(([f,l])=>`<label class="lb">${l}</label>${f=="w"||f=="syn"?ip(k,f):to(k,f,"",2)}`).join("")+`<label class="lb">Статус</label><select data-o="${k}" data-f="st">${Object.keys(VS).map(s=>`<option value="${s}" ${og(k,"st")==s?"selected":""}>${VS[s]}</option>`).join("")}</select>`};
let VR=null;
V.voc=()=>{if(!VR)return entV("voc");const o=VR.k&&S[VR.k];if(!o){VR=null;return entV("voc")}return `<div class="row"><button data-a="vx">‹ Вийти</button></div><div class="card hero"><div class="mu">До повторення: ${dueV().length}</div><h2>${esc(o.w)}</h2>`+(VR.show?`<p><b>${esc(o.s||"—")}</b></p><p class="pre">${esc(o.def||"")}</p><p class="mu">Приклад: ${esc(o.ex||"—")}</p><p class="mu">Моє речення: ${esc(o.mine||"—")}</p><div class="row"><button class="pr" data-a="vok" data-v="y">Пам’ятала</button><button class="dg" data-a="vok" data-v="n">Не пам’ятала</button></div>`:`<button class="pr" data-a="vshow">Показати</button>`)+`</div>`};

/* ---------- ЩОДЕННИК ЗНАНЬ, ЗВ’ЯЗКИ ---------- */
const IQ=[["f1","Що я сьогодні дізналась?"],["f2","Яке поняття запам’яталося?"],["f3","Що мене здивувало?"],["f4","З чим це можна пов’язати?"],["f5","Де я можу зустріти це явище в реальному житті?"],["f6","Чи змінило це моє уявлення про щось?"],["f7","Про що я хочу дізнатися більше?"]];
TY.idi={n:"Щоденник знань",about:"Фіксуй не лише емоції, а й нові поняття, зрушення в розумінні та відкриті питання.",hint:"запиши коротко й конкретно, своїми словами.",init:()=>({}),pv:o=>o.f1||o.tid||"Порожній запис",tag:o=>o.tid||"",
ed:k=>`<label class="lb">Пов’язана тема</label>${topicSel(k,"tid")}`+IQ.map(([f,l])=>`<label class="lb">${l}</label>${to(k,f,"",2)}`).join("")};
TY.links={n:"Зв’язки ідей",about:"Знайди спільний механізм, контраст або аналогію між двома поняттями.",hint:"спершу сформулюй власну версію зв’язку.",
init:()=>{if(Math.random()<.3)return{pr:rnd(M.LK)};const a=rnd(ALL);let b=rnd(ALL);for(let i=0;i<30&&b.ci==a.ci;i++)b=rnd(ALL);return{a:a.n,b:b.n,pr:`Що спільного між «${a.n}» і «${b.n}»? Як одне можна пояснити через інше?`}},pv:o=>o.t||o.pr||"",tag:o=>o.t?"є зв’язок":"",
ed:k=>`<div class="card" style="margin:8px 0"><b>${esc(og(k,"pr"))}</b></div><button class="chip" data-a="rl2" data-v="${k}">Інша пара</button><label class="lb">Мій зв’язок</label>${to(k,"t","",5)}<label class="lb">Конкретний приклад із життя чи кіно</label>${to(k,"x","",3)}`+(og(k,"hint")?`<div class="card warn"><b>Підказки для думання:</b><p>• Який механізм працює в обох явищах?<br>• Де вони схожі, а де принципово різні?<br>• Чи можна взяти одне поняття як лінзу для іншого?</p><button class="chip" data-a="cplk" data-v="${k}">Перевірити зв’язок з ШІ</button></div>`:`<div class="row"><button data-a="lkh" data-v="${k}">Потрібна підказка</button></div>`)};

entV=function(t){const T=TY[t],k=sel[t];
if(k&&S[k])return `<div class="row"><button data-a="back" data-v="${t}">‹ Усі записи</button></div>`+(T.nt?"":tmr(T.hint))+`<div class="card"><h2>${T.n}</h2><label class="lb">Дата запису</label>${ip(k,"d","date")}${T.ed(k)}<div class="row"><button data-a="cpe" data-v="${k}">Скопіювати запис</button><button class="dg" data-a="dele" data-v="${k}">Видалити</button></div></div>`;
const l=E(t).reverse();return `<div class="card"><div class="hd"><h2>${T.n}</h2><button class="pr" data-a="new" data-v="${t}">＋ Новий запис</button></div><p class="mu">${T.about}</p>${T.top?T.top():""}</div>`+(l.length?l.map(o=>`<div class="card item" data-a="open" data-v="${o.k}"><div class="mu">${o.d}${T.tag&&T.tag(o)?" · "+esc(T.tag(o)):""}</div><b class="pre">${esc(T.pv(o))}</b></div>`).join(""):`<div class="card mu">Записів ще немає. Натисни «＋ Новий запис».</div>`)};
["film","lg","sp","im","idi","links"].forEach(t=>V[t]=()=>entV(t));

/* ---------- ПАМ’ЯТЬ ---------- */
const MST={words:"Слова",story:"Історія",seq:"Цифри",pairs:"Пари",later:"Відкладене"},toks=s=>(s||"").toLowerCase().split(/[\s,;.]+/).filter(Boolean);
let MEMS={ph:"menu"},MT;
const mshow=()=>{clearTimeout(MT);const m=MEMS;if(m.m=="story")return;MT=setTimeout(()=>{if(MEMS.ph=="show"){MEMS.ph="recall";render()}},m.m=="seq"?m.n*1200+2500:m.n*4000)};
V.mem=()=>{const m=MEMS;
if(m.ph=="menu"){const res=E("mem").reverse().slice(0,10),pend=E("def").filter(o=>!o.done).reverse();return `<div class="card"><h2>Вправи на пам’ять</h2><p class="mu">Показується матеріал, потім він ховається й ти відтворюєш його.</p><div class="row"><button class="pr" data-a="ms" data-v="words|7">7 слів</button><button class="pr" data-a="ms" data-v="words|10">10 слів</button><button class="pr" data-a="ms" data-v="words|15">15 слів</button><button class="pr" data-a="ms" data-v="story|0">Історія з деталями</button><button class="pr" data-a="ms" data-v="seq|0">Цифри (${og("cfg","sl")||5})</button><button class="pr" data-a="ms" data-v="pairs|6">6 пар асоціацій</button></div></div>`+(pend.length?`<div class="card"><h3>Відкладене пригадування</h3>${pend.map(o=>`<div class="row"><span class="mu">${o.d} · ${o.w.length} слів · минуло ${Math.round((Date.now()-o.t)/6e4)} хв</span><button class="chip" data-a="mlater" data-v="${o.k}">Пригадати зараз</button></div>`).join("")}</div>`:"")+(res.length?`<div class="card"><h3>Останні результати</h3>${res.map(o=>`<div class="row"><span>${o.d} · ${MST[o.m]} · <b>${o.s}/${o.n}</b></span>${o.it||o.i!=null?`<button class="chip" data-a="mrep" data-v="${o.k}">Повторити</button>`:""}<button class="chip" data-a="dele" data-v="${o.k}">×</button></div>`).join("")}</div>`:"")}
const back=`<div class="row"><button data-a="mm">‹ Меню</button></div>`;
if(m.ph=="show"){const body=m.m=="story"?`<p class="pre" style="font-size:18px;line-height:1.7">${esc(M.ST[m.i].t)}</p>`:m.m=="seq"?`<div class="bigw">${m.items.split("").join(" ")}</div>`:m.m=="pairs"?m.items.map(p=>`<div class="bigw" style="font-size:20px">${p[0]} — ${p[1]}</div>`).join(""):`<div class="bigw" style="font-size:20px">${m.items.join(" · ")}</div>`;return back+`<div class="card hero"><h2>Запам’ятовуй</h2>${body}<button class="pr" data-a="mgo">Готова, ховай</button></div>`}
if(m.ph=="recall"){let b;if(m.m=="story")b=M.ST[m.i].q.map((q,j)=>`<label class="lb">${q[0]}</label><input type="text" id="mr${j}">`).join("");else if(m.m=="pairs")b=m.items.map((p,i)=>`<div class="row"><b>${p[0]} —</b><input type="text" id="mr${i}" style="width:200px;margin:0"></div>`).join("");else if(m.m=="seq")b=`<input type="text" id="mr" inputmode="numeric" placeholder="Цифри підряд">`;else b=`<textarea id="mr" rows="5" placeholder="Слова через пробіл чи кому"></textarea>`;return back+`<div class="card"><h2>Відтвори</h2>${b}<button class="pr" data-a="mck">Перевірити</button></div>`}
return back+`<div class="card hero"><h2>Результат: ${m.sc} із ${m.tot}</h2>${m.rows.map(r=>`<p class="${r[1]?"ok":"no"}">${r[1]?"✓":"✗"} ${esc(r[0])}${!r[1]&&r[2]?" (ти: "+esc(r[2])+")":""}</p>`).join("")}<div class="row"><button class="pr" data-a="ms" data-v="${m.m=="later"?"words":m.m}|${m.n||7}">Ще раз</button>${m.m=="words"?`<button class="chip" data-a="mdefer">Залишити на пізніше</button>`:""}</div></div>`};

/* ---------- КУНСТКАМЕРА ---------- */
const KN={id:null,mode:15,ci:-1,st:"",q:"",test:false,link:false},GQ=n=>[`Що, на твою думку, означає «${n}»? Поясни без підглядання.`,"Де ти бачила це явище в житті, кіно чи книжках?","Що тут може бути спірним або неточним?","З яким іншим поняттям це пов’язано?","Як би ти пояснила це другу за 30 секунд?"];
const visit=n=>{const rec=og("cfg","krec")||[];so("cfg","krec",rec.filter(x=>x!=n).concat(n).slice(-40));ks(n,{views:(kg(n).views||0)+1,last:Date.now()})};
function pickNew(){const rec=og("cfg","krec")||[],cv={};ALL.forEach(t=>cv[t.ci]=(cv[t.ci]||0)+(kg(t.n).views||0));let pool=ALL.filter(t=>!rec.includes(t.n)&&!kg(t.n).known);if(!pool.length)pool=ALL;const w=pool.map(t=>(1/(1+(cv[t.ci]||0)))*(kg(t.n).views?1:3)*(M.F[t.n]?1.5:1)),tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot,i=0;for(;i<pool.length-1&&r>w[i];i++)r-=w[i];return pool[i]}
const listH=()=>{const q=KN.q.trim().toLowerCase(),r=ALL.filter(t=>{const g=kg(t.n);return(KN.ci<0||t.ci==KN.ci)&&(!q||t.n.toLowerCase().includes(q))&&(!KN.st||(KN.st=="full"?!!M.F[t.n]:KN.st=="new"?!g.views:!!g[KN.st]))});return{n:r.length,h:r.map(t=>{const g=kg(t.n);return `<div class="li" data-a="ktopen" data-v="${esc(t.n)}"><b>${esc(t.n)}</b><div class="mu">${M.TS[t.ci]}${g.learned?" · вивчено":""}${g.fav?" · обране":""}${g.later?" · відкладено":""}${g.known?" · знаю":""}${M.F[t.n]?" · є конспект":""}</div></div>`}).join("")||'<p class="mu">Нічого не знайдено.</p>'}};
function topicV(n){const t=byName(n),f=M.F[n],g=kg(n),qk="kq:"+n,m=KN.mode,sec=(l,x)=>x?`<h3>${l}</h3><p class="pre">${esc(x)}</p>`:"",qs=f?f.q.concat(["Де ти зустрічала це в реальному житті?","Що тут спірне чи залишається відкритим?"]):GQ(n);
let h=`<div class="row"><button data-a="kclose">‹ До списку</button></div><div class="card"><div class="mu">${M.TC[t.ci]}</div><h2>${esc(n)}</h2><div class="row">${[["learned","Вивчила"],["fav","В обране"],["later","Відкласти"],["known","Я це вже знаю"]].map(([k,l])=>`<button class="chip ${g[k]?"on":""}" data-a="kst" data-v="${esc(n)}|${k}">${l}</button>`).join("")}</div><div class="row"><button class="chip" data-a="ktest">${KN.test?"Показати конспект":"Перевірити себе"}</button><button class="chip" data-a="klink">Пов’язати з іншою темою</button></div>${g.learned?`<p class="mu">Вивчена ${g.lt||""}${g.rc?" · відтворено без підказки: "+g.rc+" р.":""}</p>`:""}<div class="row">${[[5,"5 хв"],[15,"15 хв"],[30,"30 хв"]].map(([k,l])=>`<button class="chip ${KN.mode==k?"on":""}" data-a="kmode" data-v="${k}">${l}</button>`).join("")}</div></div>`;
if(KN.link)h+=`<div class="card"><h3>З чим пов’язати?</h3><select id="kl2">${M.TC.map((c,ci)=>`<optgroup label="${c}">${M.TI[ci].filter(x=>x!=n).map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</optgroup>`).join("")}</select><button class="pr" data-a="kmk" data-v="${esc(n)}">Створити вправу на зв’язок</button></div>`;
if(KN.test)return h+tmr("відповідай з пам’яті.")+`<div class="card"><h3>Перевір себе</h3>${qs.map((q,i)=>`<label class="lb">${i+1}. ${esc(q)}</label>${to(qk,"q"+i,"",3)}`).join("")}<div class="row"><button class="pr" data-a="krc" data-v="${esc(n)}">Я відтворила без підказки</button><button class="chip" data-a="ktest">Показати конспект</button></div></div>`;
if(f){h+=`<div class="card">${sec("Вступ",f.h)}${sec("Простими словами",f.s)}<h3>Три неочевидні факти</h3><p class="pre">${f.f.map(x=>"• "+esc(x)).join("\n")}</p>`;
if(m>=15)h+=sec("Суть",f.e)+sec("Історичний чи науковий контекст",f.c)+sec("Що тут дискусійне",f.d)+sec("Приклади з життя",f.x)+sec("Чому це цікаво знати",f.w)+sec("Як використати в розмові чи аналізі",f.u);
h+=`</div>`;if(m>=15)h+=`<div class="card"><h3>Питання для осмислення</h3>${qs.map((q,i)=>`<label class="lb">${i+1}. ${esc(q)}</label>${to(qk,"q"+i,"",2)}`).join("")}</div>`;
if(m>=30)h+=`<div class="card"><h3>Завдання на застосування</h3><p>${esc(f.t)}</p>${to(qk,"task","Моя відповідь на завдання…",4)}</div>`}
else h+=`<div class="card"><p class="mu">Шаблон для самостійного вивчення теми:</p><label class="lb">Що я вже знаю про «${esc(n)}»?</label>${to(qk,"pre","",3)}${m>=15?qs.map((q,i)=>`<label class="lb">${i+1}. ${esc(q)}</label>${to(qk,"q"+i,"",2)}`).join(""):""}</div>`;
h+=`<div class="card"><h3>Джерела для поглиблення</h3><p>${srcLinks(n,t.ci)}</p><button class="chip" data-a="kai" data-v="${esc(n)}">Запит до ШІ для поглиблення</button><label class="lb">Мої нотатки</label>${to(qk,"n","",4)}</div>`;return h}
V.kun=()=>{if(KN.id&&byName(KN.id))return topicV(KN.id);const l=listH(),op=ALL.filter(t=>kg(t.n).views).length;return `<div class="card hero"><h2>Кунсткамера знань</h2><p class="mu">Колекція понять, явищ і ідей. Опрацьовано ${op} із ${ALL.length} тем.</p><div class="row"><button class="pr" data-a="kn_new">Дізнатися щось нове</button></div><div class="row">${[[5,"5 хв · знайомство"],[15,"15 хв · вивчення"],[30,"30 хв · занурення"]].map(([k,x])=>`<button class="chip ${KN.mode==k?"on":""}" data-a="kmode" data-v="${k}">${x}</button>`).join("")}</div></div><div class="card"><div class="row"><select data-ks="ci"><option value="-1">Усі категорії</option>${M.TC.map((c,i)=>`<option value="${i}" ${KN.ci==i?"selected":""}>${c}</option>`).join("")}</select><select data-ks="st">${[["","Усі статуси"],["new","Ще не відкривала"],["full","З готовим конспектом"],["learned","Вивчені"],["fav","Обране"],["later","Відкладені"],["known","Я це знаю"]].map(a=>`<option value="${a[0]}" ${KN.st==a[0]?"selected":""}>${a[1]}</option>`).join("")}</select></div><input type="text" data-ks="q" placeholder="Пошук теми…" value="${esc(KN.q)}"><p class="mu" id="kc">Показано ${l.n} із ${ALL.length}</p><div id="kl">${l.h}</div></div>`};

/* ---------- ТЕКСТ ДНЯ, СКЛАДНІ ТЕКСТИ ---------- */
const FT=Object.keys(M.F),DQ=["Переказ своїми словами","Головна думка","Три найважливіші факти","Незнайомі поняття","Запитання до автора","Що мене здивувало?","З чим я не погоджуюся?","Як це пов’язати з реальним життям?"];
V.daily=()=>{const off=og("cfg","dto")||0,n=FT[(dn()+off)%FT.length],f=M.F[n],t=byName(n),dk="rd:"+today()+"|"+n,txt=[f.h,f.s,f.e,f.c,f.x,f.w].join("\n\n");return `<div class="card hero"><div class="row"><h2>Текст дня</h2><button class="chip" data-a="dto">Інший текст</button></div><p class="mu">${M.TC[t.ci]} · ${wc(txt)} слів.</p></div>`+tmr("читай уважно.")+`<div class="card"><h3>${esc(n)}</h3><div class="pre" style="font-size:${og("cfg","fs")||18}px;line-height:1.7">${esc(txt)}</div><p class="mu pre">${esc(f.d||"")}</p><p class="mu">Джерела: ${srcLinks(n,t.ci)}</p><div class="row"><button data-a="ktopen2" data-v="${esc(n)}">Відкрити в Кунсткамері</button></div></div><div class="card"><h3>Після прочитання</h3>${DQ.map((q,i)=>`<label class="lb">${i+1}. ${q}</label>${to(dk,"r"+i,"",i==0?4:2)}`).join("")}</div>`};
const metr=txt=>{const w=txt.match(/[\p{L}’'-]+/gu)||[],s=Math.max(1,sn(txt)),lg=w.filter(x=>x.length>=9).length;return{w:w.length,s,asl:w.length/s,lw:w.length?lg/w.length:0}},lvl=m=>{const sc=m.asl/10+m.lw*10;return sc<2.2?1:sc<3?2:sc<3.8?3:sc<4.6?4:5},HL=["","Рівень 1: короткі речення, проста лексика","Рівень 2: середні речення, трохи абстрактних слів","Рівень 3: довші речення, аргументація в кілька кроків","Рівень 4: щільний текст, багато термінів","Рівень 5: академічний чи філософський стиль"];
V.hard=()=>{const x=curTx();let h=`<div class="card"><h2>Складні тексти</h2><p class="mu">Текст не спрощується: незнайомі слова виносимо у власний словник.</p></div>`;
if(x&&x.b){const m=metr(x.b),L=lvl(m);h+=`<div class="card"><h3>${esc(x.t)}</h3><p class="mu">${m.w} слів · у реченні в середньому ${m.asl.toFixed(1)} слів</p><p><b>${HL[L]}</b></p></div>`+tmr("читай у три проходи.")+`<div class="card"><h3>Незнайомі слова</h3><div class="row"><input type="number" id="hmin" placeholder="Хвилин" style="width:110px;margin:0"><select id="hu"><option value="">Розуміння 1–5</option>${[1,2,3,4,5].map(i=>`<option>${i}</option>`).join("")}</select></div><textarea id="hgl" rows="4" placeholder="По одному слову в рядку"></textarea><button class="pr" data-a="hlog">Зберегти й додати в словник</button></div>`}else h+=`<div class="card mu">Додай текст у вкладці «Мої тексти».</div>`;return h};

/* ---------- КАРТА, ПІДСУМОК, ЗАПИСИ ---------- */
V.map=()=>{const C=M.TS,n=C.length,cx=200,cy=200,R=118,cnt=C.map(()=>0),ln=C.map(()=>0),ed={};ALL.forEach(t=>{const g=kg(t.n);if(g.views)cnt[t.ci]++;if(g.learned||g.known)ln[t.ci]++});E("links").forEach(o=>{const a=byName(o.a),b=byName(o.b);if(a&&b&&o.t&&a.ci!=b.ci){const k=Math.min(a.ci,b.ci)+"-"+Math.max(a.ci,b.ci);ed[k]=(ed[k]||0)+1}});
const P=(i,r)=>[cx+r*Math.cos(2*Math.PI*i/n-Math.PI/2),cy+r*Math.sin(2*Math.PI*i/n-Math.PI/2)];
const lines=Object.keys(ed).map(k=>{const[a,b]=k.split("-").map(Number),p=P(a,R),q=P(b,R);return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--ac)" stroke-opacity=".55" stroke-width="${1+ed[k]*1.5}"/>`}).join("");
const nodes=C.map((c,i)=>{const p=P(i,R),l=P(i,R+46),r=10+Math.min(cnt[i],8)*3;return `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="var(--ac2)" stroke="var(--ac)" stroke-width="2" ${cnt[i]?"":'stroke-dasharray="4 3"'}/><text x="${p[0]}" y="${p[1]+4}" text-anchor="middle" font-size="11" fill="var(--tx)">${cnt[i]}</text><text x="${l[0]}" y="${l[1]+4}" text-anchor="middle" font-size="11" fill="var(--tx)">${C[i]}</text>`}).join("");
return `<div class="card"><h2>Карта знань</h2><p class="mu">Вузли — розділи Кунсткамери, лінії — твої «Зв’язки ідей».</p><svg viewBox="0 0 400 400" style="width:100%;max-width:460px;display:block;margin:auto">${lines}${nodes}</svg></div>`};

const oSum=V.sum;V.sum=()=>{const A=ALL.map(t=>({...t,g:kg(t.n)})),op=A.filter(t=>t.g.views),ln=A.filter(t=>t.g.learned||t.g.known),vc=E("voc").filter(o=>o.w),fm=E("film");
return oSum()+`<div class="card"><h2>Знання, фільми й мислення</h2><div class="row st">${stt(fm.length,"фільмів розібрано")}${stt(ln.length,"понять вивчено")}${stt(op.length,"тем відкрито")}${stt(vc.length,"слів у словнику")}</div></div>`};

const REC=["film","pos","write","crit","lg","sp","im","idi","links","voc"];
V.rec=()=>{const FL=[["all","Усе"]].concat(REC.map(t=>[t,TY[t].n])).concat([["an","Аналізи"],["j","Щоденник"]]),L=[];REC.forEach(t=>E(t).forEach(o=>L.push({d:o.d,t,k:o.k,l:TY[t].n,p:TY[t].pv(o)})));
texts().forEach(x=>{const o=S["an:"+x.k];if(o&&fillN("an:"+x.k,F6))L.push({d:o.d||"",t:"an",k:x.k,l:"Аналіз",p:x.t})});
Object.keys(S).filter(k=>k.startsWith("j:")&&S[k]).forEach(k=>L.push({d:k.slice(2),t:"j",k,l:"Щоденник",p:S[k].n||"К "+(S[k].c||"–")+" · Р "+(S[k].u||"–")+" · Д "+(S[k].o||"–")}));
const R=L.filter(x=>recF=="all"||x.t==recF).sort((a,b)=>(b.d||"").localeCompare(a.d||""));
return `<div class="card"><h2>Мої записи</h2><div class="row">${FL.map(f=>`<button class="chip ${recF==f[0]?"on":""}" data-a="rf" data-v="${f[0]}">${f[1]}</button>`).join("")}</div></div>`+(R.length?R.map(x=>`<div class="card item" data-a="op" data-v="${x.t}|${x.k}"><div class="mu">${x.d||"—"} · ${x.l}</div><b class="pre">${esc((x.p||"").slice(0,140))}</b></div>`).join(""):`<div class="card mu">Нічого немає.</div>`)};

/* ---------- КАЛЕНДАРНИЙ ПЛАН НА 4 ТИЖНІ (28 ДНІВ) ---------- */
const P28=[
 ["1. Повертаємо фокус і спостереження",[
  ["День 1","Текст дня + переказ у 3 реченнях","daily"],
  ["День 2","«Позиція» (легке питання): перша думка й приклад","pos"],
  ["День 3","Після фільму: «Розбери фільм» (Рівень 1–2)","film"],
  ["День 4","«Мовлення»: поясни складне слово простими словами","sp"],
  ["День 5","«Кунсткамера» (5 хв): одна випадкова тема + 3 факти","kun"],
  ["День 6","«Логіка»: 1 задача без підглядання у відповідь","lg"],
  ["День 7","Підсумок тижня: 5 хв у щоденнику, що давалось легко","diary"]
 ]],
 ["2. Вчимося бачити деталі й аргументи",[
  ["День 8","Текст дня + заповни «Незнайомі поняття» й «З чим не згодна»","daily"],
  ["День 9","«Розбери фільм» (Рівень 3–4): сцена, кадр і мотив героя","film"],
  ["День 10","«Критичне мислення»: розбери твердження з соцмереж","crit"],
  ["День 11","«Позиція» (середнє): знайди слабке місце у власній думці","pos"],
  ["День 12","«Пам’ять»: 10 слів або історія з деталями","mem"],
  ["День 13","«Словник»: додай 2 нові слова й придумай свої речення","voc"],
  ["День 14","«Щоденник знань»: зафіксуй 1 ідею тижня","idi"]
 ]],
 ["3. Будуємо зв’язки між сферами",[
  ["День 15","«Кунсткамера» (15 хв) + кнопка «Пов’язати з іншою темою»","kun"],
  ["День 16","«Зв’язки ідей»: знайди спільне між двома різними явищами","links"],
  ["День 17","«Розбери фільм» (Рівень 5): підтекст, символи й суперечності","film"],
  ["День 18","«Складні тексти»: прочитай 1 сторінку в три проходи","hard"],
  ["День 19","«Уява»: 10 асоціацій або «що, якби зникла одна річ»","im"],
  ["День 20","«Позиція» (складне): 7 кроків без поспіху","pos"],
  ["День 21","Перевір «Карту знань»: зайди в розділ, де ще 0 тем","map"]
 ]],
 ["4. Власний голос і цілісні тексти",[
  ["День 22","«Розбери фільм» (Рівень 6): критика + чернетка думки/відгуку","film"],
  ["День 23","«Письмо»: мініесе на 150–200 слів на одну тему","write"],
  ["День 24","Текст дня + запитання до автора","daily"],
  ["День 25","«Кунсткамера» (30 хв): глибоке занурення + «Перевірити себе»","kun"],
  ["День 26","«Мовлення»: сформулюй одну думку трьома способами","sp"],
  ["День 27","«Повторення словника» + відкладене пригадування","voc"],
  ["День 28","«Експорт для ШІ»: подивись на свій прогрес за 4 тижні","exp"]
 ]]
];
V.plan=()=>{const w=wk();return `<div class="card hero"><h2>Календарний маршрут на 4 тижні</h2><p class="mu">28 конкретних кроків без потреби обирати серед десятків вправ. Натискай «Відкрити», щоб одразу перейти в потрібний тренажер.</p></div>`+
P28.map((wkB,wi)=>`<div class="card ${wi+1==w?"cur":""}"><h3>Тиждень ${wi+1}: ${wkB[0]}</h3>${wkB[1].map((d,di)=>{const f=`d${wi}_${di}`;return `<div class="row" style="justify-content:space-between;flex-wrap:nowrap;border-bottom:1px solid var(--bd);padding:6px 0"><label class="ck" style="margin:0"><input type="checkbox" data-o="plan" data-f="${f}" ${og("plan",f)?"checked":""}><span><b>${d[0]}:</b> ${d[1]}</span></label><button class="chip" data-a="tab" data-v="${d[2]}">Відкрити →</button></div>`}).join("")}</div>`).join("")+
`<p class="mu">Початок відліку: ${start()}.</p><button data-a="rs">Почати 28-денний цикл із сьогодні</button>`};

/* ---------- ГОЛОВНА: ЩОДЕННИЙ МАРШРУТ ---------- */
V.today=()=>{
 const[n,b]=streaks(),d=dn(),o=S["day:"+today()]||{},low=!!og("cfg","low");
 const dayIdx=Math.min(27,Math.max(0,Math.floor((new Date(today())-new Date(start()))/864e5)));
 const calDay=P28[Math.floor(dayIdx/7)][1][dayIdx%7];
 const doneCnt=[0,1,2].filter(i=>o["r"+i]).length;
 const route25=[
  ["Крок 1 · Читання (~10 хв)","Відкрий «Текст дня», прочитай і відповідай на 2 головні питання: переказ своїми словами та головна думка.","daily","Відкрити Текст дня"],
  ["Крок 2 · Тренажер думки (~10 хв)",`За планом сьогодні (${calDay[0]}): ${calDay[1]}.`,calDay[2],"Перейти до вправи"],
  ["Крок 3 · 1 ідея у фіксацію (~5 хв)","Запиши 2–3 речення у «Щоденник знань» або додай 1 нове слово в «Словник».","idi","Записати думку"]
 ];
 const quick5=d%2==0
  ?["Режим 5 хвилин · Нове поняття","Відкрий «Кунсткамеру» в режимі 5 хв і прочитай вступ + 3 факти однієї теми.","d_t","Відкрити 1 тему"]
  :["Режим 5 хвилин · Одне питання","Відповідай лише на 1-й крок (інтуїтивну думку) у «Позиції» — 2 речення.","d_q","Відповісти в 2 реченнях"];

 return `<div class="card hero">
  <div class="hd"><span class="mu">${new Date().toLocaleDateString("uk-UA",{weekday:"long",day:"numeric",month:"long"})}</span><span class="mu">Серія: <b>${n}</b> дн. (рекорд ${b})</span></div>
  <h2>Твій маршрут на сьогодні</h2>
  <p class="mu">Не обирай із десятків вправ — просто йди по кроках.</p>
  <div class="row">
   <button class="${!low?"on":""}" data-a="lowm" data-v="0">Повний маршрут (20–30 хв)</button>
   <button class="${low?"on":""}" data-a="lowm" data-v="1">Немає сил (5 хв)</button>
  </div>
  ${low?`<div class="step-box"><p><b>${quick5[0]}</b></p><p class="mu">${quick5[1]}</p><button class="pr" data-a="${quick5[2]}" data-v="">${quick5[3]} →</button></div>`
  :`<div class="prog"><div style="width:${Math.round(doneCnt/3*100)}%"></div></div>
    ${route25.map((s,i)=>`<div class="step-box"><label class="ck"><input type="checkbox" data-o="day:${today()}" data-f="r${i}" ${o["r"+i]?"checked":""}><span><b>${s[0]}</b></span></label><p class="mu">${s[1]}</p><button class="chip" data-a="tab" data-v="${s[2]}">${s[3]} →</button></div>`).join("")}`}
 </div>
 <div class="card">
  <div class="hd"><h3>Окрема кнопка під настрій</h3><button class="chip" data-a="bored">Мені нудно, здивуй мене</button></div>
  <p class="mu">Дивишся кіно? Спробуй тренажер розбору фільмів у 6 рівнях замість шаблонних нотаток.</p>
  <div class="row"><button data-a="new" data-v="film">🎬 Розібрати фільм</button><button data-a="tab" data-v="plan">📅 План на 4 тижні</button></div>
 </div>`;
};

/* ---------- РОЗБУДОВАНИЙ ЕКСПОРТ ДЛЯ ШІ ---------- */
const fe2=k=>{
 const o=S[k];if(!o)return"";
 const t=k.split(":")[1];
 if(t=="pos")return "["+(o.d||"")+"] "+(o.topic||"")
  +"\n1. Інтуїтивна відповідь: "+(o.p1||"—")
  +"\n2. Чому я так думаю: "+(o.p2||"—")
  +(o.p5?"\n3. Приклад: "+o.p5:"")
  +"\n4. Контраргумент: "+(o.p3||"—")
  +(o.p6?"\n5. Слабке місце: "+o.p6:"")
  +"\n6. Висновок: "+(o.p4||"—")
  +(o.ch?"\n7. Зміна думки: "+({no:"ні",part:"частково",yes:"так"}[o.ch]||o.ch):"");
 if(t=="write")return "["+(o.d||"")+"] Тема: "+(o.pr||"—")+"\n"+(o.para||"—");
 if(t=="crit")return "["+(o.d||"")+"] Твердження: "+(o.c0||"—")+"\n"+CR.map((q,i)=>q+" "+(o["c"+(i+1)]||"—")).join("\n");
 if(t=="film")return "["+(o.d||"")+"] Фільм: "+(o.title||"—")+(o.yr?" ("+o.yr+")":"")+(o.lvl?" ["+(FLV[o.lvl]||"Рівень "+o.lvl)+"]":"")+"\n"+FQ.filter(([f])=>o[f]).map(([f,l])=>l+"\n"+o[f]).join("\n\n");
 if(t=="lg"){const q=M.LG[o.id]||[];return "["+(o.d||"")+"] Логіка ("+(M.LT[q[0]]||"")+"): "+(q[1]||"")+"\nМоя відповідь: "+(o.a||"—")+(o.r?"\nСамооцінка: "+({ok:"вірно",part:"частково",no:"невірно"}[o.r]||o.r):"")}
 if(t=="sp"||t=="im")return "["+(o.d||"")+"] "+(o.pr||"")+"\n"+(o.a||"—");
 if(t=="idi")return "["+(o.d||"")+"] Тема Кунсткамери: "+(o.tid||"—")+"\n"+IQ.filter(([f])=>o[f]).map(([f,l])=>l+" "+o[f]).join("\n");
 if(t=="links")return "["+(o.d||"")+"] "+(o.pr||"")+"\nМій зв’язок: "+(o.t||"—")+(o.x?"\nПриклад: "+o.x:"");
 if(t=="voc")return (o.w||"—")+" — "+(o.s||"")+(o.def?" | Визначення: "+o.def:"")+(o.ex?" | Приклад: "+o.ex:"")+(o.mine?" | Моє речення: "+o.mine:"")+" ["+(VS[o.st]||o.st||"нове")+"]";
 return "";
};

exportText = () => {
 const per = X.per == 30 ? addD(today(), -30) : "";
 const ok = o => !per || !(o && o.d) || o.d >= per;
 const L = [];
 const h = t => L.push("\n=== " + t + " ===");

 L.push("Це мої записи з тренування мислення, читання, письма, розбору фільмів і роботи з поняттями. Проаналізуй їх: 1) як змінилось моє письмо й аргументація; 2) наскільки самостійні мої позиції та розбори; 3) де є прогалини чи поверхневість; 4) що робити далі. Не пиши замість мене відгуки чи готові відповіді, став уточнювальні запитання і давай конкретні поради.");

 [["film","РОЗБІР ФІЛЬМІВ"],["pos","МОЯ ПОЗИЦІЯ"],["write","ПИСЬМО"],["crit","КРИТИЧНЕ МИСЛЕННЯ"],["lg","ЛОГІКА"],["sp","МОВЛЕННЯ"],["im","УЯВА Й АСОЦІАЦІЇ"],["idi","ЩОДЕННИК ЗНАНЬ"],["links","ЗВ’ЯЗКИ ІДЕЙ"],["voc","СЛОВНИК"]].forEach(([t, n]) => {
  const a = E(t).filter(ok);
  h(n + " (" + a.length + ")");
  a.forEach(o => L.push("\n" + fe2(o.k)));
 });

 h("ТЕКСТИ ТА АНАЛІЗИ");
 texts().forEach(x => {
  L.push("\n# " + (x.t || "Без назви") + (X.tx ? "\n" + (x.b || "") : ""));
  const o = "an:" + x.k;
  const anLines = AN.map((l, i) => String(og(o, "f" + (i + 1)) || "").trim() ? l + ": " + String(og(o, "f" + (i + 1))).trim() : "").filter(Boolean);
  const rqLines = RQ.map((q, i) => String(og(o, "r" + i) || "").trim() ? q + " " + String(og(o, "r" + i)).trim() : "").filter(Boolean);
  if (anLines.length || rqLines.length) L.push(anLines.concat(rqLines).join("\n"));
 });

 h("КУНСТКАМЕРА ЗНАНЬ");
 const kqKeys = Object.keys(S).filter(k => k.startsWith("kq:") && S[k]);
 const knMap = S["kn"] || {};
 const knNames = new Set([
  ...kqKeys.map(k => k.slice(3)),
  ...Object.keys(knMap).filter(n => knMap[n] && (knMap[n].views || knMap[n].learned || knMap[n].fav || knMap[n].later || knMap[n].known || knMap[n].rc))
 ]);
 L.push("Опрацьовано тем: " + knNames.size + " із " + ALL.length);
 [...knNames].forEach(name => {
  const g = knMap[name] || {}, qo = S["kq:" + name] || {};
  const st = [
   g.learned ? "вивчено" + (g.lt ? " (" + g.lt + ")" : "") : "",
   g.fav ? "обране" : "",
   g.later ? "відкладено" : "",
   g.known ? "знаю" : "",
   g.rc ? "без підказки " + g.rc + " р." : ""
  ].filter(Boolean).join(", ");
  const lines = Object.keys(qo)
   .filter(k => k != "d" && String(qo[k] ?? "").trim().length > 0)
   .sort()
   .map(k => "  [" + k + "] " + String(qo[k]).trim());
  L.push("\n• " + name + (g.views ? " (відкривала " + g.views + " р.)" : "") + (st ? " — " + st : "") + (lines.length ? "\n" + lines.join("\n") : ""));
 });

 const R = Object.keys(S).filter(k => k.startsWith("rd:") && S[k]).sort();
 if (R.length) {
  h("ТЕКСТ ДНЯ: відповіді (" + R.length + ")");
  R.forEach(k => {
   const o = S[k], parts = k.slice(3).split("|"), d = parts[0] || "", nm = parts.slice(1).join("|");
   const qa = DQ.map((q, i) => String(o["r" + i] || "").trim() ? "  " + (i + 1) + ". " + q + ": " + String(o["r" + i]).trim() : "").filter(Boolean);
   if ((!per || d >= per) && qa.length) L.push("\n[" + d + "] " + (nm || "") + ":\n" + qa.join("\n"));
  });
 }

 const hs = E("hs").filter(ok);
 if (hs.length) {
  h("СКЛАДНІ ТЕКСТИ: сесії");
  L.push(hs.map(o => (o.d || "") + " · " + (o.t || "") + " · р. " + (o.lv || "–") + " · " + (o.min || "–") + " хв · розуміння " + (o.u || "–") + "/5").join("\n"));
 }

 const G = E("pg").filter(ok);
 h("ПРОЧИТАНО СТОРІНОК");
 L.push(G.map(o => o.d + ": " + o.n + (o.t ? " (" + o.t + ")" : "")).join("; ") || "—");

 const Mm = E("mem").filter(ok);
 if (Mm.length) {
  h("ПАМ’ЯТЬ");
  L.push(Mm.map(o => (o.d || "") + " · " + (MST[o.m] || o.m) + " · " + o.s + "/" + o.n).join("; "));
 }

 const planObj = S["plan"] || {};
 const planDone = Object.keys(planObj).filter(k => planObj[k]);
 if (planDone.length) {
  h("ПЛАН 28 ДНІВ (" + planDone.length + "/28)");
  L.push(planDone.join(", "));
 }

 h("ЩОДЕННИК (К=концентрація, Р=розуміння, Д=своя думка, 1–5)");
 Object.keys(S).filter(k => k.startsWith("j:") && S[k]).sort().filter(k => ok({ d: k.slice(2) })).forEach(k => L.push(k.slice(2) + ": К" + (S[k].c || "–") + " Р" + (S[k].u || "–") + " Д" + (S[k].o || "–") + (S[k].n ? " — " + S[k].n : "")));

 h("АНКЕТА");
 Q.forEach((q, i) => {
  const a = og("quiz", "q" + i);
  if (a != null) L.push(q[0] + " → " + q[1][a]);
 });

 const [n, b] = streaks();
 L.push("\nСерія днів: " + n + ", рекорд: " + b);
 return L.join("\n");
};

/* ---------- ДІЇ ---------- */
const go=(t,k)=>{sel[t]=k;ACT.tab(t)},ix_=(len,mul,r)=>r?Math.floor(Math.random()*len):(dn()*mul)%len;
Object.assign(ACT,{
 lowm:v=>{so("cfg","low",v=="1");render()},
 flvl:v=>{const[k,l]=v.split("|");so(k,"lvl",+l);render()},
 cpfilm:(k,b)=>{const o=S[k];cp(`Я сама розбираю фільм «${o.title||"без назви"}» (${o.yr||""}, ${FLV[o.lvl||1]}). Ось мої власні нотатки:\n\n${FQ.filter(([f])=>o[f]).map(([f,l])=>l+"\n— "+o[f]).join("\n\n")}\n\nЗавдання для тебе: НЕ пиши відгук замість мене і НЕ видавай готовий аналіз фільму. Постав 3–4 точні уточнювальні запитання до моїх нотаток, вкажи, де моя думка ще поверхнева і як її поглибити прикладами зі сцен.`,b)},
 fl:v=>{const[a,b]=v.split("|"),[g,f]=a.split(".");F[g][f]=+b;render()},
 rt:k=>{const q=pickQ();so(k,"topic",q[2]);so(k,"lvl",q[1]);so(k,"cat",q[0]);render()},
 rc:k=>{so(k,"c0",rnd(M.CRS));render()},
 rs2:v=>{const[k,t]=v.split("|"),o=TY[t].init();Object.keys(o).forEach(f=>so(k,f,o[f]));render()},
 chk:k=>{const a=(og(k,"a")||"").toLowerCase(),b=(og(k,"x")||[]).filter(w=>a.includes(w.toLowerCase()));$("#cx").textContent=b.length?"Знайдено заборонені слова: "+b.join(", "):"Заборонених слів не знайдено."},
 rl:k=>{const o=TY.lg.init();so(k,"id",o.id);so(k,"rev",false);so(k,"r","");so(k,"a","");render()},rev:k=>{so(k,"rev",true);render()},rate:v=>{const[k,r]=v.split("|");so(k,"r",r);render()},
 rl2:k=>{const o=TY.links.init();["a","b","pr"].forEach(f=>so(k,f,o[f]||""));so(k,"hint",false);render()},lkh:k=>{so(k,"hint",true);render()},
 cplk:(k,b)=>cp("Я сама знайшла зв’язок: «"+(og(k,"pr")||"")+"»\nМій зв’язок: "+(og(k,"t")||"—")+"\nОціни: що логічно, що натягнуто, чого бракує. Не пиши свою версію, поки я не попрошу.",b),
 cpe:(k,b)=>cp(fe2(k),b),
 vrev:()=>{const d=dueV();VR=d.length?{k:d[0].k,show:false}:null;if(!d.length)alert("На сьогодні повторювати нічого.");render()},vx:()=>{VR=null;render()},vshow:()=>{VR.show=true;render()},
 vok:v=>{const o=S[VR.k],ok=v=="y",r=ok?(o.rp||0)+1:0;so(VR.k,"rp",r);so(VR.k,"nx",addD(today(),ok?IVL[Math.min(r,IVL.length-1)]:1));so(VR.k,"st",ok&&r>=5?"known":"learning");const d=dueV();VR=d.length?{k:d[0].k,show:false}:null;render()},
 ms:v=>{clearTimeout(MT);const[m,n]=v.split("|"),N=+n||7;if(m=="words")MEMS={m,ph:"show",items:pick(M.W,N),n:N};else if(m=="seq"){const L=og("cfg","sl")||5;MEMS={m,ph:"show",items:Array.from({length:L},()=>Math.floor(Math.random()*10)).join(""),n:L}}else if(m=="pairs"){const w=pick(M.W,N*2);MEMS={m,ph:"show",items:Array.from({length:N},(_,i)=>[w[2*i],w[2*i+1]]),n:N}}else MEMS={m:"story",ph:"show",i:Math.floor(Math.random()*M.ST.length),n:5};render();mshow()},
 mrep:k=>{const o=S[k];MEMS={m:o.m,ph:"show",items:o.it,n:o.m=="seq"?o.n:o.m=="story"?5:o.n,i:o.i};render();mshow()},
 mgo:()=>{clearTimeout(MT);MEMS.ph="recall";render()},mm:()=>{clearTimeout(MT);MEMS={ph:"menu"};render()},
 mdefer:()=>{newE("def",{w:MEMS.items,t:Date.now(),done:false});MEMS={ph:"menu"};render()},mlater:k=>{MEMS={m:"later",ph:"recall",items:S[k].w,k,n:S[k].w.length};render()},
 mck:()=>{const m=MEMS;let sc=0,tot=0,rows=[];
 if(m.m=="words"||m.m=="later"){const g=toks($("#mr").value);tot=m.items.length;m.items.forEach(w=>{const ok=g.includes(w.toLowerCase());if(ok)sc++;rows.push([w,ok])})}
 else if(m.m=="seq"){const g=$("#mr").value.replace(/\D/g,""),ok=g==m.items;tot=m.items.length;sc=[...m.items].filter((c,i)=>g[i]==c).length;rows=[[m.items,ok,g]];so("cfg","sl",ok?tot+1:Math.max(3,tot-1))}
 else if(m.m=="pairs"){tot=m.items.length;m.items.forEach((p,i)=>{const v=$("#mr"+i).value.trim().toLowerCase(),ok=v==p[1];if(ok)sc++;rows.push([p[0]+" — "+p[1],ok,v])})}
 else{const st=M.ST[m.i];tot=st.q.length;st.q.forEach((q,j)=>{const v=$("#mr"+j).value.trim().toLowerCase(),ok=!!v&&q[1].some(x=>v.includes(x));if(ok)sc++;rows.push([q[0]+" → "+q[1][0],ok,v])})}
 Object.assign(m,{sc,tot,rows,ph:"res",n:tot});if(m.m=="later"){so(m.k,"done",true);so(m.k,"sc",sc)}else newE("mem",{m:m.m,n:tot,s:sc,it:m.items,i:m.i});render()},
 kn_new:()=>{const t=pickNew();KN.id=t.n;KN.test=false;KN.link=false;visit(t.n);ACT.tab("kun")},
 kmode:v=>{KN.mode=+v;render()},ktopen:n=>{KN.id=n;KN.test=false;KN.link=false;visit(n);render();scrollTo(0,0)},ktopen2:n=>{ACT.ktopen(n);tab="kun";ACT.tab("kun")},kclose:()=>{KN.id=null;render()},
 kst:v=>{const[n,k]=v.split("|"),g=kg(n),p={};p[k]=!g[k];if(k=="learned"&&p[k])p.lt=today();ks(n,p);render()},ktest:()=>{KN.test=!KN.test;render()},klink:()=>{KN.link=!KN.link;render()},
 krc:n=>{ks(n,{rc:(kg(n).rc||0)+1,lrc:today()});render()},
 kmk:n=>{const b=$("#kl2").value,k=newE("links",{a:n,b,pr:`Що спільного між «${n}» і «${b}»? Як одне можна пояснити через інше?`});KN.link=false;go("links",k)},
 kai:(n,b)=>cp(`Поясни тему «${n}» так, щоб я могла відтворити її без підказки: суть, історичний контекст, 2–3 приклади, що в темі дискусійне або науково не підтверджено. Не вигадуй посилань.`,b),
 dto:()=>{so("cfg","dto",(og("cfg","dto")||0)+1);render()},
 hlog:()=>{const x=curTx(),gl=$("#hgl").value.split("\n").map(s=>s.trim()).filter(Boolean);newE("hs",{t:x.t,lv:lvl(metr(x.b)),min:+$("#hmin").value||0,u:+$("#hu").value||0});gl.forEach(w=>newE("voc",{w,st:"new",rp:0,nx:today()}));render();alert("Збережено")},
 d_t:v=>{const t=v=="r"?pickNew():ALL[dn()%ALL.length];KN.id=t.n;KN.test=false;KN.mode=5;visit(t.n);ACT.tab("kun")},
 d_q:v=>{const q=v=="r"?pickQ():M.Q[(dn()*7)%M.Q.length];go("pos",newE("pos",{topic:q[2],lvl:q[1],cat:q[0]}))},
 d_w:v=>{const w=M.WD[ix_(M.WD.length,1,v=="r")];VR=null;go("voc",newE("voc",{w:w[0],s:w[1],st:"new",rp:0,nx:today()}))},
 d_l:v=>go("lg",newE("lg",{id:ix_(M.LG.length,3,v=="r")})),
 d_m:()=>{ACT.tab("mem");ACT.ms("words|7")},
 d_i:v=>go("im",newE("im",{pr:fill(M.IM[ix_(M.IM.length,5,v=="r")])})),
 bored:()=>ACT["d_"+rnd(["t","q","w","l","m","i"])]("r")
});

document.addEventListener("input",e=>{const t=e.target,k=t.dataset.ks;if(k){if(k=="q"){KN.q=t.value;const l=listH();$("#kl").innerHTML=l.h;$("#kc").textContent="Показано "+l.n+" із "+ALL.length}else{KN[k]=k=="ci"?+t.value:t.value;render()}}else if(t.dataset.fl){const[g,f]=t.dataset.fl.split(".");F[g][f]=+t.value;render()}});
render();
})();
