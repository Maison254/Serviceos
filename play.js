// Daily challenge: five menu questions a day, points, streaks, badges and a leaderboard
let PL;
const resetPlay=()=>PL={rows:null,at:0,msg:"",busy:false,span:"week"};
resetPlay();
async function loadPlay(){const o=PL;o.at=Date.now();
  try{o.rows=await pages1000(`challenge_scores?select=email,day,correct,points&day=gte.${addD(today(),-400)}&order=day.asc,email.asc`);o.msg=""}
  catch(e){o.rows=o.rows||[];o.msg=why(e)}
  redraw()}

// The same person gets the same questions all day, even after closing the app
function seeded(text){let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);
  return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
const mix=(list,rnd)=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function questions(seed){const rnd=seeded(seed),menu=X.M;
  const key=a=>a.split(",").map(x=>x.trim().toLowerCase()).sort().join();
  // Only allergen lines with no "if..." conditions, so there is one clear answer
  const plain=menu.filter(m=>m.a&&!/[;(]/.test(m.a)),pool={
    allergen:mix(plain,rnd),photo:mix(menu.filter(m=>m.i),rnd),
    desc:mix(menu.filter(m=>m.d&&!m.n.toLowerCase().split(/\W+/).some(w=>w.length>3&&m.d.toLowerCase().includes(w))),rnd)};
  const names=m=>mix([...new Set(menu.filter(x=>x.s==m.s&&x.n!=m.n).map(x=>x.n))],rnd).concat(mix(menu.map(x=>x.n),rnd));
  const build={
    allergen:m=>{const wrong=new Map();for(const x of mix(plain,rnd))if(key(x.a)!=key(m.a))wrong.set(key(x.a),x.a);
      return{ask:`Which allergens does the guide list for <b>${m.n}</b>?`,right:m.a,options:[m.a,...[...wrong.values()].slice(0,3)]}},
    photo:m=>({ask:"Name this item",img:m.i,right:m.n,options:[...new Set([m.n,...names(m).filter(n=>n!=m.n)])].slice(0,4)}),
    desc:m=>({ask:`Which item is this? <i>${m.d}</i>`,right:m.n,options:[...new Set([m.n,...names(m).filter(n=>n!=m.n)])].slice(0,4)})};
  const out=[],seen=new Set();
  for(const type of["allergen","photo","desc","allergen","photo","desc","photo","desc","allergen","photo","desc"]){
    if(out.length==5)break;const m=pool[type].find(x=>!seen.has(x.n));if(!m)continue;
    const q=build[type](m);if(q.options.length<2)continue;seen.add(m.n);q.options=mix(q.options,rnd);q.kind=type;q.about=m;out.push(q)}
  return out}

const playKey=()=>"serviceos_play_"+staffEmail(SESSION.name);
function playState(){let s;try{s=JSON.parse(localStorage[playKey()])}catch(e){}
  return s&&s.day==today()?s:{day:today(),picks:[],seen:0}}
const playSave=s=>{try{localStorage[playKey()]=JSON.stringify(s)}catch(e){}PL.state=s};
const state=()=>PL.state&&PL.state.day==today()?PL.state:PL.state=playState();

const myScores=()=>(PL.rows||[]).filter(r=>r.email==staffEmail(SESSION.name));
const doneToday=()=>myScores().find(r=>r.day==today());
// Days off (from the rota) never break a streak
function streak(email){const played=new Set((PL.rows||[]).filter(r=>r.email==email).map(r=>r.day));let n=0;
  const name=who(email);
  for(let i=0;i<400;i++){const day=addD(today(),-i);
    if(played.has(day)){n++;continue}
    if(i==0)continue;
    if("AMP".includes(shiftOn(name,day)))break;
    if(shiftOn(name,day)=="N"&&i>14)break}
  return n}
const total=list=>list.reduce((s,r)=>s+r.points,0);
function badges(){const m=myScores(),s=streak(staffEmail(SESSION.name)),sops=progress(staffEmail(SESSION.name)).read.size;
  return[["🎯","First challenge",m.length>0],["⭐","Perfect five",m.some(r=>r.correct==5)],["🔥","3-day streak",s>=3],["🚀","7-day streak",s>=7],["🏆","500 points",total(m)>=500],["📚","All SOPs read",P.length>0&&sops==P.length]]}

function hero(){if(!SESSION||S.who!=SESSION.name)return"";if(stale(PL))loadPlay();
  const done=doneToday(),st=state(),mine=myScores();
  return `<div class="card hero"><h2>Today's challenge</h2><div class="stats"><span><b>🔥 ${PL.rows?streak(staffEmail(SESSION.name)):"–"}</b><small>day streak</small></span><span><b>${PL.rows?total(mine):"–"}</b><small>points</small></span></div>${done?`<p>Done for today: <b>${done.correct} of 5</b> · +${done.points} points. Come back tomorrow.</p><button data-tab="Challenge">Leaderboard</button>`:`<button class="go big" data-tab="Challenge">${st.picks.length?"Continue":"Play now"} · 5 questions</button>`}</div>`}

function questionCard(){const st=state(),qs=questions(staffEmail(SESSION.name)+st.day),i=st.seen;
  if(qs.length<5)return card("Daily challenge","<small>The menu needs more items with details before the challenge can start.</small>");
  if(i>=5){const right=qs.filter((q,k)=>st.picks[k]==q.right).length;
    return card("Finished!",`<p class="score">${right} of 5</p><p>${PL.busy?"Saving your score…":PL.msg||"Saving your score…"}</p>${!PL.busy&&PL.msg?'<button class="go" data-playsend="1">Try saving again</button>':""}`)}
  const q=qs[i],pick=st.picks[i];
  return card(`Question ${i+1} of 5`,`<div class="dots">${qs.map((x,k)=>`<i class="${st.picks[k]===undefined?"":st.picks[k]==x.right?"hit":"miss"}"></i>`).join("")}</div><p>${q.ask}</p>${q.img?`<img src="${q.img}" alt="Menu item to identify">`:""}${q.options.map((o,k)=>`<button class="opt ${pick===undefined?"":o==q.right?"hit":o==pick?"miss":""}" data-play="${k}">${o}</button>`).join("")}${pick===undefined?"":`<p role="status"><b>${pick==q.right?"✅ Correct!":"❌ Not quite."}</b> ${pick==q.right?"":"The answer is "+q.right+"."}${q.kind!="allergen"&&q.about.a?`<br><span class="w">Allergens: ${q.about.a}</span>`:""}</p><button class="go" data-playnext="1">${i==4?"See my score":"Next question"}</button>`}`)}
function answer(k){const st=state();if(st.picks[st.seen]!==undefined)return;st.picks[st.seen]=questions(staffEmail(SESSION.name)+st.day)[st.seen].options[k];playSave(st);draw()}
function nextQuestion(){const st=state();st.seen++;playSave(st);draw();if(st.seen>=5)sendScore();else scrollTo(0,0)}
async function sendScore(){if(PL.busy)return;const st=state(),qs=questions(staffEmail(SESSION.name)+st.day);
  PL.busy=true;PL.msg="";draw();
  try{await post("rpc/submit_challenge",{p_correct:qs.filter((q,k)=>st.picks[k]==q.right).length});await loadPlay();
    PL.busy=false;if(!doneToday())throw 0;draw();burst()}
  catch(e){PL.busy=false;PL.msg="Score not saved yet. Check your connection.";draw()}}
function burst(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  for(let i=0;i<24;i++){const e=document.createElement("span");e.className="confetti";e.textContent=["🎉","⭐","✨","🎊"][i%4];
    e.style.left=Math.random()*95+"vw";e.style.animationDelay=Math.random()*.5+"s";document.body.append(e);setTimeout(()=>e.remove(),2600)}}

function leaderboard(){const from=PL.span=="week"?monday(today()):today().slice(0,7)+"-01";
  const list=STAFF.map(([name,role])=>{const email=staffEmail(name);return{name,role,pts:total((PL.rows||[]).filter(r=>r.email==email&&r.day>=from)),streak:streak(email)}})
    .filter(x=>x.pts).sort((a,b)=>b.pts-a.pts||a.name.localeCompare(b.name));
  return card("Leaderboard",`<div class="roles">${[["week","This week"],["month","This month"]].map(([k,l])=>`<button data-board="${k}" class="${PL.span==k?"on":""}">${l}</button>`).join("")}</div>`+
    (list.map(x=>{const rank=list.findIndex(y=>y.pts==x.pts);return `<div class="row ${staffEmail(x.name)==staffEmail(SESSION.name)?"me":""}"><span><b>${["🥇","🥈","🥉"][rank]||rank+1+"."} ${esc(x.name)}</b><br><small>${x.role}${x.streak>1?` · 🔥 ${x.streak}`:""}</small></span><b>${x.pts}</b></div>`}).join("")||`<small>${PL.rows?"No scores yet. Be the first!":"Loading…"}</small>`))}
function teamToday(){const played=new Set((PL.rows||[]).filter(r=>r.day==today()).map(r=>r.email));
  const on=STAFF.filter(s=>"AMP".includes(shiftOn(s[0],today()))),yes=on.filter(s=>played.has(staffEmail(s[0]))),no=on.filter(s=>!played.has(staffEmail(s[0])));
  return card("Team today",`<div class="row"><span>Played, of those on shift</span><b>${yes.length} of ${on.length}</b></div>${no.length?`<p><small>Still to play: ${no.map(s=>esc(s[0])).join(", ")}</small></p>`:""}`)}
function playView(){if(stale(PL))loadPlay();if(!TR.rows&&stale(TR))loadTraining();
  const done=doneToday();
  return (PL.msg&&!PL.rows?.length?`<p class="w" role="status">${PL.msg}</p>`:"")+
    (!PL.rows?card("Daily challenge","<small>Loading…</small>"):done?card("Today",`<p class="score">${done.correct} of 5</p><p>+${done.points} points. Streak: 🔥 ${streak(staffEmail(SESSION.name))}</p>`):questionCard())+
    leaderboard()+
    card("My badges",`<div class="badges">${badges().map(([i,n,got])=>`<span class="${got?"got":""}"><i>${i}</i><small>${n}${got?" ✓":""}</small></span>`).join("")}</div>`)+
    (lead()?teamToday():"")}
