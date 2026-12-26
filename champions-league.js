(()=> {
const G=[
{name:'A',t:[['ماميلودي صن داونز','ZA','#ffd100','#0b3d91'],['آر إس بيركان','MA','#f26a1b','#17202a'],['الزمالك','EG','#ffffff','#c8102e'],['بترو دي لواندا','AO','#ffd100','#17202a']]},
{name:'B',t:[['بيراميدز','EG','#3aa0e0','#ffffff'],['أورلاندو بايرتس','ZA','#17202a','#ffffff'],['تي بي مازيمبي','CD','#17202a','#ffffff'],['فيتا كلوب','CD','#1c9c4e','#17202a']]},
{name:'C',t:[['الترجي التونسي','TN','#e11d2e','#f5c518'],['الهلال السوداني','SD','#1b4fa8','#ffffff'],['يانغ أفريكانز','TZ','#1d8f3c','#ffd100'],['ستاد مالي','ML','#d71920','#ffffff']]},
{name:'D',t:[['الوداد الرياضي','MA','#d71920','#ffffff'],['سيمبا التنزاني','TZ','#d62c32','#ffffff'],['النجم الساحلي','TN','#d71920','#ffffff'],['ريفرز يونايتد','NG','#1c8a3b','#ffffff']]}
];
/* قوة الأندية (موسم 2026/27) بنفس مقياس كأس مصر: كل رقم بالترتيب نفسه للمجموعات A-D */
const PW=[94,83,82,68, 91,82,79,66, 88,76,80,64, 85,74,73,60];
const power=id=>{const v=Number(PW[id]);return Number.isFinite(v)?v:70};
const T=G.flatMap((g,gi)=>g.t.map((x,i)=>({id:gi*4+i,name:x[0],country:x[1],a:x[2],b:x[3],g:gi})));
window.l27ClTeams=T;
const COUNTRY={SD:'السودان',NG:'نيجيريا',EG:'مصر',MA:'المغرب',ML:'مالي',CD:'الكونغو الديمقراطية',ZA:'جنوب إفريقيا',DZ:'الجزائر',TZ:'تنزانيا',CG:'الكونغو',CI:'كوت ديفوار',KE:'كينيا',ZM:'زامبيا',TG:'توغو',AO:'أنغولا',LY:'ليبيا',TN:'تونس',MZ:'موزمبيق'};
const Q=[
['من فاز بكأس العالم 2022؟','الأرجنتين',['فرنسا','البرازيل','ألمانيا']],
['كم لاعبًا يبدأ به كل فريق مباراة كرة القدم؟','11',['10','9','12']],
['أي دولة استضافت كأس العالم 2010؟','جنوب إفريقيا',['مصر','المغرب','غانا']],
['كم نقطة يحصل عليها الفريق عند الفوز في الدوري؟','3',['1','2','4']],
['ما المنتخب الأكثر تتويجًا بكأس أمم إفريقيا؟','مصر',['الكاميرون','نيجيريا','غانا']],
['ما النادي المصري الملقب بزعيم الثغر؟','الاتحاد السكندري',['الإسماعيلي','المصري','سموحة']],
['كم شوطًا في مباراة كرة القدم؟','شوطان',['3 أشواط','4 أشواط','شوط واحد']],
['ما الدولة التي ينتمي إليها نادي الرجاء؟','المغرب',['تونس','الجزائر','السنغال']],
['كم دقيقة زمن المباراة الأصلي؟','90 دقيقة',['80 دقيقة','100 دقيقة','120 دقيقة']],
['ما لون البطاقة التي تعني الطرد؟','الحمراء',['الصفراء','الزرقاء','الخضراء']],
['ما عاصمة زامبيا؟','لوساكا',['كمبالا','دار السلام','مابوتو']],
['ما المنتخب الملقب بمحاربي الصحراء؟','الجزائر',['تونس','المغرب','مصر']],
['ما اسم البطولة الأولى للأندية في إفريقيا؟','دوري أبطال إفريقيا',['دوري أبطال إفريقيا','كأس العالم للأندية','السوبر الإفريقي']]
];
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=n=>Math.floor(Math.random()*n), sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const tm=id=>T.find(x=>x.id===id), S=()=>D.cafChampions||null, saveS=s=>{D.cafChampions=s;save()};
let root=null,showDashboard=false,cafTwo=false,cafNames=['اللاعب 1','اللاعب 2'];
function rr(ids){let a=ids.slice(),out=[];for(let r=0;r<3;r++){const pairs=[[a[0],a[3]],[a[1],a[2]]];out.push(pairs);a=[a[0],a[3],a[1],a[2]]}return out.concat(out.map(round=>round.map(([h,a])=>[a,h])))}
function randomGroups(previous){const prev=previous?JSON.stringify(previous):null;for(let attempt=0;attempt<5000;attempt++){const pots=[0,1,2,3].map(p=>sh(G.map((g,gi)=>gi*4+p))),groups=[0,1,2,3].map(i=>pots.map(p=>p[i]));const valid=groups.every(ids=>{const counts={};ids.forEach(id=>counts[tm(id).country]=(counts[tm(id).country]||0)+1);return Object.values(counts).every(n=>n<=2)});if(valid&&JSON.stringify(groups)!==prev)return groups}const base=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]],alt=[[0,1,2,3],[4,5,6,7],[8,9,10,15],[12,13,14,11]];return JSON.stringify(base)!==prev?base:alt}
function joinGroup(groups,a,b){const g=groups.findIndex(x=>x.includes(a)),h=groups.findIndex(x=>x.includes(b));if(g===h)return;const p=groups[h].indexOf(b),q=groups[g][p]===a?(p+1)%4:p;[groups[g][q],groups[h][p]]=[b,groups[g][q]]}
function fresh(id,id2){showDashboard=false;const groups=randomGroups(D.cafChampionsLastGroups),f=[];D.cafChampionsLastGroups=groups.map(x=>x.slice());if(id2!=null)joinGroup(groups,id,id2);groups.forEach((ids,gi)=>{const rounds=rr(ids);rounds.forEach((rs,r)=>rs.forEach(([h,a])=>f.push({r,g:gi,h,a,hs:null,as:null}))) });return {version:4,team:id,team2:id2,groups,stage:'draw',round:0,fixtures:f,quiz:null,ko:null,position:0,rewarded:false,rewardPending:false,jk:{fifty:1,freeze:1},two:cafTwo,nm:[cafNames[0].trim()||'اللاعب 1',cafNames[1].trim()||'اللاعب 2']}}
function table(s,gi){let ids=s.groups?.[gi]||G[gi].t.map((_,i)=>gi*4+i),a=ids.map(id=>({id,p:0,w:0,d:0,l:0,gf:0,ga:0,ag:0}));s.fixtures.filter(m=>m.g===gi&&m.hs!==null).forEach(m=>{let h=a.find(x=>x.id===m.h),v=a.find(x=>x.id===m.a);h.gf+=m.hs;h.ga+=m.as;v.gf+=m.as;v.ga+=m.hs;v.ag+=m.as;if(m.hs>m.as){h.p+=3;h.w++;v.l++}else if(m.hs<m.as){v.p+=3;v.w++;h.l++}else{h.p++;v.p++;h.d++;v.d++}});const h2h=(x,y)=>{const games=s.fixtures.filter(m=>m.g===gi&&m.hs!==null&&((m.h===x.id&&m.a===y.id)||(m.h===y.id&&m.a===x.id)));let xp=0,yp=0,xgf=0,ygf=0,xga=0,yga=0,xag=0,yag=0;games.forEach(m=>{const xh=m.h===x.id,xf=xh?m.hs:m.as,yf=xh?m.as:m.hs;xgf+=xf;xga+=yf;ygf+=yf;yga+=xf;if(xh)yag+=yf;else xag+=xf;if(xf>yf)xp+=3;else if(xf<yf)yp+=3;else{xp++;yp++}});return (yp-xp)||((ygf-yga)-(xgf-xga))||(ygf-xgf)||(yag-xag)};return a.sort((x,y)=>y.p-x.p||h2h(x,y)||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf||y.ag-x.ag||x.id-y.id)}
function makeTie(h,a){return {legs:[{h,a,hs:null,as:null},{h:a,a:h,hs:null,as:null}],winner:null,loser:null}}
function resolveTie(t){const x=t.legs[0],y=t.legs[1],hg=x.hs+y.as,ag=x.as+y.hs;t.aggregate={home:hg,away:ag};if(hg>ag)t.winner=x.h;else if(ag>hg)t.winner=x.a;else if(y.as>x.as)t.winner=x.h;else if(x.as>y.as)t.winner=x.a;else{t.winner=t.penWinner!=null?t.penWinner:(R(2)?x.h:x.a);t.decidedBy='ركلات الترجيح'}t.loser=t.winner===x.h?x.a:x.h}
function simTie(t){t.legs.forEach(m=>{m.hs=R(4);m.as=R(4)});resolveTie(t)}
function normalizeState(s){if(!s)return false;let changed=false;if(!Array.isArray(s.groups)){s.groups=G.map((g,gi)=>g.t.map((_,i)=>gi*4+i));changed=true}if(!s.ko)s.ko={qf:[],sf:[],final:[]};for(const k of ['qf','sf','final'])if(Array.isArray(s.ko[k]))s.ko[k]=s.ko[k].map(m=>{if(Array.isArray(m.legs))return m;changed=true;const t=makeTie(m.h,m.a);if(m.hs!==null&&m.hs!==undefined){t.legs[0].hs=m.hs;t.legs[0].as=m.as;if(m.winner!==undefined){t.winner=m.winner;t.loser=m.loser}}return t});if(!Number.isInteger(s.koLeg)){s.koLeg=0;changed=true}if(changed)saveS(s);return changed}
const KO_RULE='ذهاب وإياب • مجموع المباراتين ثم الأهداف خارج الأرض ثم ركلات الترجيح (بدون وقت إضافي) • VAR شغال';
const CFG={groups:{n:4,t:15,tier:0,sq:0,pr:0,var:0,rules:'ذهاب وإياب في مجموعة من 4 فرق • فوز 3 نقاط وتعادل 1 • يتأهل الأول والثاني لربع النهائي',name:'دور المجموعات'},qf:{n:5,t:12,tier:2,sq:.5,pr:.01,var:1,rules:KO_RULE+' • أول المجموعات يستضيف الإياب',name:'ربع النهائي'},sf:{n:5,t:10,tier:2,sq:.5,pr:.02,var:1,rules:KO_RULE,name:'نصف النهائي'},final:{n:6,t:9,tier:3,sq:.75,pr:.035,final:1,var:1,rules:KO_RULE+' • النهائي ذهاب وإياب',name:'النهائي'}};
let cafTm=null;const stopTm=()=>{if(cafTm){clearInterval(cafTm);cafTm=null}},usedQ=new Set();
function qRate(q){try{return typeof egRate==='function'?Math.max(1,Math.min(3,egRate(q)||2)):2}catch(e){return 2}}
function pickQ(tier){
 if(typeof QUESTIONS!=='undefined'&&Array.isArray(QUESTIONS)){
  const base=QUESTIONS.filter(q=>q&&q.q&&q.a&&Array.isArray(q.w)&&q.w.length>=3);
  if(base.length>=8){
   let p=base.filter(q=>!usedQ.has(q.id));if(p.length<8){usedQ.clear();p=base}
   const w=[[.72,.25,.03],[.35,.48,.17],[.12,.43,.45],[.03,.22,.75],[0,.1,.9]][Math.max(0,Math.min(4,tier))];let x=Math.random(),lv=1;while(lv<3&&x>w[lv-1]){x-=w[lv-1];lv++}
   let c=p.filter(q=>qRate(q)===lv);for(let d=1;c.length<3&&d<3;d++)c=p.filter(q=>Math.abs(qRate(q)-lv)<=d);if(!c.length)c=p;
   const q=sh(c)[0];usedQ.add(q.id);return {q:q.q,a:q.a,w:q.w.slice(0,3),lv:qRate(q)}
  }
 }
 const x=Q[R(Q.length)];return {q:x[0],a:x[1],w:x[2],lv:Math.min(3,tier+1)}
}
function mctx(s){const c={...CFG[s.stage==='third'?'final':s.stage]};if(s.stage==='groups'){c.tier=Math.min(1,Math.floor(s.round/3));c.t=15-Math.floor(s.round/2)}const m=curMatch(s);return {m,c}}
function startQuiz(){
 let s=S(),{m:cm,c}=mctx(s);const opp=cm?(cm.h===s.team?cm.a:cm.h):null;const n=s.two?c.n*2:c.n,pr=Math.max(.12,Math.min(.9,.28+c.tier*.03+(c.pr||0)+(opp==null?0:(power(opp)-70)*.0045)-(power(s.team)-70)*.0012));
 if(!s.jk)s.jk={fifty:1,freeze:1};
 s.quiz={i:0,n,sP:0,sO:0,streak:0,bonus:0,pen:false,pk:{a:0,b:0,r:0,t:0},mp:power(s.team),op:opp==null?70:power(opp),pw:opp==null?.55:Math.max(.3,Math.min(.85,.55+(power(opp)-power(s.team))*.004)),plan:Array.from({length:n},()=>!s.two&&Math.random()<pr),q:null,opts:[]};
 nextQ(s)
}
function nextQ(s){const {c}=mctx(s),z=s.quiz,leg2=(s.koLeg||0)===1,q=pickQ(window.legendQTier?legendQTier(c.final&&leg2?c:{...c,final:0},z.i,z.n,z.pen,false):(z.pen?3:c.tier));z.q=q;z.opts=sh([q.a,...q.w]);z.seen=false;saveS(s);draw()}
function needsPen(s,g,o){
 if(s.stage==='groups'||s.stage==='third'||(s.koLeg||0)!==1)return false;
 const t=s.ko[s.stage].find(x=>x.legs.some(y=>y.h===s.team||y.a===s.team));if(!t)return false;
 const x=t.legs[0],y=t.legs[1],yh=y.h===s.team?g:o,ya=y.h===s.team?o:g;
 return (x.hs+ya)===(x.as+yh)&&ya===x.as
}
/* مكافآت البطولة من جدول مشترك مع كأس مصر (LEGEND_CUP_REWARDS في index.html): [مشاركة، بطل، وصيف، ثالث] */
const CUPREW=()=>(typeof window!=='undefined'&&window.LEGEND_CUP_REWARDS&&window.LEGEND_CUP_REWARDS.caf)||{coins:[50,1200,800,500],xp:[40,500,350,250]};
function cafStats(){const x=D.cafConfedStats=D.cafConfedStats||{played:0,gold:0,silver:0,bronze:0};['played','gold','silver','bronze'].forEach(k=>{if(!Number.isFinite(x[k]))x[k]=0});return x}
const cafMedalText=()=>{const x=cafStats();return '<span style=white-space:nowrap;font-size:13px>'+x.gold+'🥇 '+x.silver+'🥈 '+x.bronze+'🥉</span>'};
function cafRewardView(s){if(s.rewardXp!==undefined)return [s.rewardCoins||0,s.rewardXp||0];return s.position>0?{1:[1200,500],2:[800,350],3:[500,250]}[s.position]:[0,0]}
const cafOutLabel=(prev,pos)=>pos===1?'بطل دوري الأبطال':pos===2?'وصيف البطولة':pos===3?'المركز الثالث الشرفي':({groupsDone:'خرج من دور المجموعات',qf:'خرج من ربع النهائي',sf:'خرج من نصف النهائي'}[prev]||'خرج من البطولة');
function finish(s,pos){const prev=s.stage;s.position=pos;s.stage='done';s.exitLabel=cafOutLabel(prev,pos);
 if(!s.medalDone){s.medalDone=true;if(pos===1&&window.L27Crown)setTimeout(()=>window.L27Crown(esc(tm(s.team).name),crest(s.team,110),'بطل دوري الأبطال!'),300);const st=cafStats();if(pos===1)st.gold++;else if(pos===2)st.silver++;else if(pos===3)st.bronze++}
 if(!s.rewarded&&!s.rewardPending){const tb=CUPREW(),dm=s.two?.5:1,k=pos>0&&pos<=3?pos:0,coins=Math.round(tb.coins[k]*dm),xp=Math.round(tb.xp[k]*dm),cloud=typeof cloudWalletActive!=='undefined'&&cloudWalletActive;s.rewardXp=xp;s.rewardCoins=coins;
  if(cloud){add(xp,0);if(coins>0){s.rewardPending=true;s.pendingCoins=coins}else s.rewarded=true}else{add(xp,coins);s.rewarded=true}
  D.cafChampionsHistory=D.cafChampionsHistory||[];D.cafChampionsHistory.unshift({club:tm(s.team).name,position:pos,label:s.exitLabel,at:Date.now(),coins:cloud?0:coins,pendingCoins:cloud?coins:0,xp,two:!!s.two});D.cafChampionsHistory=D.cafChampionsHistory.slice(0,20)}
 try{if(window.L27Stats&&!s.two)L27Stats.finish('cl',s,pos)}catch(e){}
 saveS(s)}
function drawSF(s){const qf=s.ko.qf,W=qf.map(t=>t.winner),P=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]],ct=i=>tm(W[i]).country,okp=p=>p.every(([a,b])=>ct(a)!==ct(b));let pool=P.filter(okp);if(!pool.length)pool=P;const pick=pool[R(pool.length)],order=[];pick.forEach(pr=>{const q=R(2)?[pr[1],pr[0]]:pr;order.push(q[0],q[1])});s.ko.qf=order.map(i=>qf[i]);const w=s.ko.qf.map(t=>t.winner);s.ko.sf=[R(2)?makeTie(w[0],w[1]):makeTie(w[1],w[0]),R(2)?makeTie(w[2],w[3]):makeTie(w[3],w[2])]}
function simTies(a){(a||[]).forEach(t=>{t.legs.forEach(m=>{if(m.hs===null){m.hs=R(4);m.as=R(4)}});if(t.winner==null)resolveTie(t)})}
function pickThird(s){const L=(s.ko.sf||[]).filter(t=>t.loser!=null&&t.aggregate);if(!L.length)return null;const gp=id=>{const gi=s.groups.findIndex(g=>g.includes(id));const r=table(s,gi).find(x=>x.id===id);return r?r.p:0};const sc=t=>{const a=t.aggregate,home=t.loser===t.legs[0].h,own=home?a.home:a.away,opp=home?a.away:a.home;return (own-opp)*100+gp(t.loser)};return L.slice().sort((x,y)=>sc(y)-sc(x))[0].loser}
function simRest(s){const K=s.ko;if(!K.qf||!K.qf.length)return;simTies(K.qf);if(!K.sf||!K.sf.length)drawSF(s);simTies(K.sf);if(!K.final||!K.final.length)K.final=[makeTie(K.sf[0].winner,K.sf[1].winner)];simTies(K.final);s.thirdId=pickThird(s)}
function advancePhase(s){if(s.stage==='qf'){drawSF(s);if(!s.ko.sf.some(t=>t.legs.some(m=>m.h===s.team||m.a===s.team))){simRest(s);finish(s,0);return}s.stage='sf';s.koLeg=0}else if(s.stage==='sf'){let a=s.ko.sf;s.ko.final=[makeTie(a[0].winner,a[1].winner)];s.thirdId=pickThird(s);if(a.some(t=>t.loser===s.team)){simTies(s.ko.final);finish(s,s.thirdId===s.team?3:0);return}s.stage='final';s.koLeg=0}else if(s.stage==='final')finish(s,s.ko.final[0].winner===s.team?1:2)}

const css=`
#app .coach-screen.eg.caf,.eg-ov.caf-ov{--acc:#d8b65d;--ok:#6fd6a3;--okbg:#10382c;--card:#102c27;--bg2:#0b211c;--line:#28564a;--secbg:#173b33;--opt:#173b33;--bg:#071a16;--txt:#e9f3ed;--mut:#a9c2b7}
html:has(.coach-screen.eg.caf),body:has(.coach-screen.eg.caf),#app:has(.coach-screen.eg.caf){background:linear-gradient(160deg,#041b17,#05110f) fixed!important}
.eg-ov.caf-ov{background:linear-gradient(160deg,#041b17,#05110f);color:var(--txt)}
.caf-ov .caf-band{height:10px;border-radius:6px;margin:0 0 10px;background:repeating-linear-gradient(90deg,#0a8f3c 0 22px,#d8b65d 22px 34px,#c8102e 34px 56px,#111 56px 64px,#d8b65d 64px 70px)}
.caf-ov .caf-title{display:flex;align-items:center;gap:10px;margin:2px 0 10px;padding:12px;border:1px solid #28564a;border-radius:16px;background:linear-gradient(135deg,#0d3a2b,#0a1f18);position:relative;overflow:hidden}
.caf-ov .caf-title svg{flex:none;color:#d8b65d}
.caf-ov .caf-title b{display:block;font-size:15px;color:#f3e3b0}.caf-ov .caf-title small{display:block;font-size:10px;color:#a9c2b7;margin-top:3px;letter-spacing:.4px}
.caf-ov .eg-svg{background:radial-gradient(ellipse at 50% 35%,#0f5a3f,#06241a 72%);border-color:#2b6a52}
.caf-ov .caf-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}
.caf-ov .caf-kpis div{background:#0b211c;border:1px solid #28564a;border-top:3px solid #d8b65d;border-radius:12px;padding:9px 4px;text-align:center}
.caf-ov .caf-kpis div:nth-child(2){border-top-color:#0a8f3c}.caf-ov .caf-kpis div:nth-child(3){border-top-color:#c8102e}
.caf-ov .caf-kpis b{display:block;font-size:18px;color:#f3e3b0}.caf-ov .caf-kpis small{font-size:10px;color:#a9c2b7}
.caf-ov h4{color:#d8b65d;border-right:4px solid #d8b65d;padding-right:8px}
#app .coach-screen.eg.caf .eg-steps .on{color:#142018}
#app .coach-screen.eg.caf .coach-head .pill{white-space:nowrap!important;font-size:11px!important;padding:8px 12px!important;letter-spacing:0!important}
#app .coach-screen.eg.caf .coach-ball{font-size:34px!important;margin:0 0 5px!important;display:grid;place-items:center}

.caf-crest.eg-crest{place-items:center;padding-top:0}
.caf-crest.cs0{clip-path:polygon(6% 0,94% 0,88% 70%,50% 100%,12% 70%);place-items:start center;padding-top:14%}
.caf-crest.cs1{clip-path:circle(closest-side at 50% 50%)}
.caf-crest.cs2{clip-path:polygon(25% 3%,75% 3%,100% 50%,75% 97%,25% 97%,0 50%)}
.caf-crest.cs3{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.caf-crest.cs4{clip-path:polygon(0 0,100% 0,100% 62%,50% 100%,0 62%);place-items:start center;padding-top:10%}
.caf-crest.cs5{clip-path:polygon(30% 0,70% 0,100% 28%,100% 72%,70% 100%,30% 100%,0 72%,0 28%)}
.caf-crest.cs6{clip-path:inset(0 round 30%)}
.caf-crest.cs7{clip-path:ellipse(50% 50% at 50% 50%)}
.caf-crest.cp0{background:linear-gradient(90deg,var(--a) 0 50%,var(--b) 50% 100%)}
.caf-crest.cp1{background:linear-gradient(135deg,var(--a) 0 50%,var(--b) 50% 100%)}
.caf-crest.cp2{background:linear-gradient(180deg,var(--a) 0 50%,var(--b) 50% 100%)}
.caf-crest.cp3{background:linear-gradient(90deg,var(--a) 0 33%,var(--b) 33% 67%,var(--a) 67% 100%)}
.caf-crest.cp4{background:radial-gradient(circle at 50% 50%,var(--b) 0 34%,var(--a) 35% 100%)}
.caf-crest.cp5{background:linear-gradient(180deg,var(--a) 0 33%,var(--b) 33% 67%,var(--a) 67% 100%)}
`;
if(!document.getElementById('cafCrestStyle')){const st=document.createElement('style');st.id='cafCrestStyle';st.textContent=css.split('\n').filter(l=>l.startsWith('.caf-crest')).join('\n');document.head.appendChild(st)}
function mount(){
 if(!$('#cafCupStyle')){const st=document.createElement('style');st.id='cafCupStyle';st.textContent=css;document.head.appendChild(st)}
 document.querySelectorAll('#cafCupOverlay,.eg-ov.caf-ov').forEach(x=>x.remove());
}
function close(){stopTm();
 document.querySelectorAll('.eg-ov.caf-ov').forEach(x=>x.remove());
 if(typeof coachRender==='function'&&typeof coachRun!=='undefined'&&coachRun)coachRender();
 else if(typeof startCoachChallenge==='function')startCoachChallenge(false);
 else if(typeof go==='function')go('home');
}
const out=h=>{mount();shell('<main class="coach-screen eg caf cl">'+h+'</main>',false);try{const s=S();if(window.L27Final)L27Final.mark(!!(s&&(s.stage==='final'||(s.stage==='done'&&s.position>0&&s.position<3))))}catch(e){}};
const A=s=>app.querySelector(s);
const cafLogo=z=>'<svg class="eg-lg" width="'+z+'" height="'+z+'" viewBox="0 0 100 100" aria-hidden="true" style="color:var(--acc)"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><polygon points="50.0,25.0 56.5,43.1 75.7,43.7 60.5,55.4 65.9,73.8 50.0,63.0 34.1,73.8 39.5,55.4 24.3,43.7 43.5,43.1" fill="currentColor"/><circle cx="50" cy="52" r="5" fill="#0a1230"/><circle cx="20" cy="22" r="2.4" fill="currentColor" opacity=".7"/><circle cx="82" cy="26" r="2" fill="currentColor" opacity=".7"/><circle cx="78" cy="78" r="2.4" fill="currentColor" opacity=".7"/><circle cx="22" cy="76" r="2" fill="currentColor" opacity=".7"/></svg>';

/* أشكال شعارات متنوعة: 8 أشكال × 6 أنماط ألوان، ثابتة لكل نادٍ (16 تركيبة مختلفة) */
const crestKind=id=>{const k=((Number(id)%16)+16)%16;return [k%8,(k%8+(k>=8?3:0))%6]};
const crest=(id,s=34)=>{const t=tm(id),n=String(t.name).replace(/^ال/,''),[sh,pt]=crestKind(id);return '<span class="eg-crest caf-crest cs'+sh+' cp'+pt+'" style="--a:'+t.a+';--b:'+t.b+';--t:#fff;width:'+s+'px;height:'+Math.round(s*1.15)+'px;font-size:'+Math.round(s*.46)+'px">'+esc(n[0]||'؟')+'</span>'};
const nm=id=>esc(tm(id).name);
const STAGE={draw:'قرعة البطولة',groups:'مرحلة المجموعات',groupsDone:'حسم المجموعات',qf:'ربع النهائي',sf:'نصف النهائي',third:'المركز الثالث',final:'النهائي',done:'نهاية البطولة'};
function stepper(s){const o=['groups','qf','sf','final'],map={draw:'groups',groups:'groups',groupsDone:'groups',qf:'qf',sf:'sf',third:'final',final:'final',done:'final'},cur=map[s.stage]||'groups',Lb={groups:'المجموعات',qf:'ربع',sf:'نصف',final:'النهائي'};return '<div class="eg-steps">'+o.map(k=>'<span class="'+(k===cur?'on':o.indexOf(k)<o.indexOf(cur)?'done':'')+'">'+Lb[k]+'</span>').join('')+'</div>'}
function head(){return '<div class="coach-head"><button class="sec" id="cafClose">خروج</button><span class="pill eg-pill">LEGEND 27 • CAF CHAMPIONS LEAGUE</span></div>'+(S()?'<div class="eg-cup-nav"><button class="sec" id="cafDashboard">📊 لوحة البطولة</button><button class="sec" id="cafAbandon">إنهاء البطولة وبدء أخرى</button></div>':'')}
const rep=m=>'<div class="coach-report" style="padding:12px;border-bottom:1px solid var(--line)"><span>'+crest(m.h,22)+' '+nm(m.h)+'</span><b style="direction:rtl;unicode-bidi:isolate">'+(m.hs===null?'VS':m.hs+' - '+m.as)+'</b><span>'+nm(m.a)+' '+crest(m.a,22)+'</span></div>';
function tieHTML(t){const x=t.legs[0],y=t.legs[1],agg=t.aggregate?'<p class="eg-note">الإجمالي: '+t.aggregate.home+' - '+t.aggregate.away+'</p>':'';return '<div style="margin:8px 0 14px"><h3>'+crest(x.h,24)+' '+nm(x.h)+' × '+nm(x.a)+' '+crest(x.a,24)+'</h3><p class="eg-note">مباراة الذهاب</p>'+rep(x)+'<p class="eg-note">مباراة الإياب</p>'+rep(y)+agg+'</div>'}
function tbl(s,gi){const hi=s.team;return '<table class="eg-tbl"><tr><th>#</th><th>الفريق</th><th>لعب</th><th>له/عليه</th><th>+/-</th><th>نقاط</th></tr>'+table(s,gi).map((t,k)=>'<tr class="'+(k<2?'egq':'')+' '+(t.id===hi?'egme':'')+'"><td>'+(k+1)+'</td><td>'+crest(t.id,18)+' '+nm(t.id)+'</td><td>'+(t.w+t.d+t.l)+'</td><td>'+t.gf+'/'+t.ga+'</td><td>'+(t.gf-t.ga)+'</td><td><b>'+t.p+'</b></td></tr>').join('')+'</table>'}
function groups(s){return '<div class="eg-groups">'+G.map((g,gi)=>'<div class="eg-gcard"><div class="mini">المجموعة '+g.name+'</div>'+table(s,gi).map((t,k)=>'<div class="eg-mrow '+(k<2?'egq':'')+' '+(t.id===s.team?'egme':'')+'">'+crest(t.id,16)+'<b>'+nm(t.id)+'</b><em>'+t.p+'</em></div>').join('')+'</div>').join('')+'</div><p class="eg-note">أول وثاني كل مجموعة يتأهلان إلى ربع النهائي.</p>'}
function curMatch(s){if(s.stage==='groups')return s.fixtures.find(x=>x.r===s.round&&(x.h===s.team||x.a===s.team));if(['qf','sf','final'].includes(s.stage)){const tie=s.ko[s.stage]?.find(x=>x.legs?.some(y=>y.h===s.team||y.a===s.team));return tie?.legs[s.koLeg||0]}return null}
function bracketSvg(s){
 const K=s.ko||{},L=[],me=s.team,nmS=id=>{const n=tm(id).name;return esc(n.length>10?n.slice(0,9)+'…':n)};
 const SHP=['M6 0H94L88 80L50 115L12 80Z','M0 57.5A50 50 0 1 1 100 57.5A50 50 0 1 1 0 57.5Z','M25 3L75 3L100 57.5L75 112L25 112L0 57.5Z','M50 0L100 57.5L50 115L0 57.5Z','M0 0H100V70L50 115L0 70Z','M30 0H70L100 33V82L70 115H30L0 82V33Z','M28 0H72Q100 0 100 28V87Q100 115 72 115H28Q0 115 0 87V28Q0 0 28 0Z','M50 0C85 0 100 30 100 57.5C100 90 80 115 50 115C20 115 0 90 0 57.5C0 30 15 0 50 0Z'];
 const PAT=['<rect x="50" y="0" width="50" height="115"/>','<polygon points="100,0 100,115 0,115"/>','<rect x="0" y="57.5" width="100" height="57.5"/>','<rect x="33" y="0" width="34" height="115"/>','<circle cx="50" cy="57.5" r="27"/>','<rect x="0" y="38" width="100" height="39"/>'];
 let cid=window.__cafCid||0;
 const crestS=(id,x,y,w,op)=>{const t=tm(id),k=w/100,n=String(t.name).replace(/^ال/,''),[sh,pt]=crestKind(id),cp='cafcp'+(++cid);window.__cafCid=cid;return '<g transform="translate('+x+','+y+') scale('+k+')" opacity="'+op+'"><defs><clipPath id="'+cp+'"><path d="'+SHP[sh]+'"/></clipPath></defs><path d="'+SHP[sh]+'" fill="'+t.a+'"/><g clip-path="url(#'+cp+')" fill="'+t.b+'">'+PAT[pt]+'</g><text x="50" y="'+(sh===0?62:68)+'" text-anchor="middle" font-size="58" font-weight="900" fill="#fff" stroke="#000" stroke-width="4" paint-order="stroke">'+esc(n[0]||'؟')+'</text></g>'};
 const slot=(id,x,cy,right,lose,named)=>{const xx=right?400-x-22:x,y=cy-13;
  if(id==null)return '<circle cx="'+(xx+11)+'" cy="'+cy+'" r="12" fill="none" stroke="#8a9a85" stroke-dasharray="3 3" opacity=".7"/><text x="'+(xx+11)+'" y="'+(cy+3)+'" text-anchor="middle" font-size="8" opacity=".8">؟</text>';
  const mine=id===me,op=lose?.35:1;
  return (mine?'<circle cx="'+(xx+11)+'" cy="'+cy+'" r="17" fill="none" stroke="#d8b65d" stroke-width="1.5"/>':'')+crestS(id,xx,y,22,op)+(named===1?'<text direction="ltr" x="'+(right?xx-4:xx+26)+'" y="'+(cy+3)+'" text-anchor="'+(right?'end':'start')+'" font-size="9" opacity="'+op+'" font-weight="'+(mine?900:600)+'">'+nmS(id)+'</text>':named===2?'<text x="'+(xx+11)+'" y="'+(cy+25)+'" text-anchor="middle" font-size="7.5" opacity="'+op+'">'+nmS(id)+'</text>':'')};
 const ln='<path d="M92 36H100M92 76H100M100 36V76M100 56H108M92 156H100M92 196H100M100 156V196M100 176H108M130 56H138M130 176H138M138 56V176M138 116H146M168 116H182" fill="none" stroke="#9fb097" stroke-opacity=".55" stroke-width="1.2"/>';
 L.push('<g transform="translate(130,40) scale(1.4)" opacity=".07" fill="#d8b65d"><path d="M30 14 L45 8 L62 10 L72 18 L86 22 L90 34 L96 46 L88 58 L80 70 L72 84 L62 100 L52 104 L46 90 L40 76 L34 62 L24 56 L14 50 L10 38 L16 26 Z"/></g>');
 L.push('<g>'+ln+'</g><g transform="translate(400,0) scale(-1,1)">'+ln+'</g>');
 const qy=[[36,76],[156,196],[36,76],[156,196]],qf=K.qf||[],sf=K.sf||[],F=(K.final||[])[0];
 for(let i=0;i<4;i++){const t=qf[i],right=i>=2,pr=t?[t.legs[0].h,t.legs[0].a]:[null,null];
  [0,1].forEach(k=>L.push(slot(pr[k],4,qy[i][k],right,t&&t.winner!=null&&pr[k]!==t.winner,1)));
  const sfT=sf[right?1:0],wy=i%2?176:56,w=t&&t.winner!=null?t.winner:null;
  L.push(slot(w,108,wy,right,w!=null&&sfT&&sfT.winner!=null&&w!==sfT.winner,2))}
 [0,1].forEach(j=>{const t=sf[j],w=t&&t.winner!=null?t.winner:null;L.push(slot(w,146,116,j===1,w!=null&&F&&F.winner!=null&&w!==F.winner,2))});
 if(F&&F.winner!=null){L.push(crestS(F.winner,188,34,24,1));L.push('<text x="200" y="82" text-anchor="middle" font-size="30">🏆</text><text x="200" y="100" text-anchor="middle" font-size="8" font-weight="800" fill="#d8b65d">'+nmS(F.winner)+'</text><text x="200" y="152" text-anchor="middle" font-size="12" font-weight="900">'+F.aggregate.home+' - '+F.aggregate.away+(F.decidedBy?'*':'')+'</text>')}
 else L.push('<text x="200" y="96" text-anchor="middle" font-size="40">🏆</text><text x="200" y="128" text-anchor="middle" font-size="9" opacity=".8">النهائي</text>');
 L.push('<text x="200" y="250" text-anchor="middle" font-size="9" font-weight="800" opacity=".85">المتأهلان للنهائي</text>');
 const fa=F?F.legs[0].h:null,fb=F?F.legs[0].a:null;
 L.push(slot(fa,150,284,false,F&&F.winner!=null&&F.winner!==fa,2),slot(fb,150,284,true,F&&F.winner!=null&&F.winner!==fb,2));
 L.push('<text x="200" y="288" text-anchor="middle" font-size="12" font-weight="900">×</text>');
 return '<svg class="eg-svg" viewBox="-8 0 416 320" role="img" aria-label="لوحة البطولة">'+L.join('')+'</svg><div class="eg-leg"><span><i class="eg-dot" style="border-color:#d8b65d"></i> فريقك</span><span>✱ ركلات ترجيح</span><span>باهت = خرج</span></div>'
}
function dashboard(){
 const s=S();if(!s)return;mount();
 const gi=s.groups.findIndex(ids=>ids.includes(s.team)),rank=table(s,gi),me=rank.find(x=>x.id===s.team),next=s.fixtures.find(m=>m.hs===null&&(m.h===s.team||m.a===s.team));
 let ko='';if(s.ko){for(const k of ['qf','sf','final'])if(s.ko[k]?.length)ko+='<h4>'+({qf:'ربع النهائي',sf:'نصف النهائي',final:'النهائي'}[k])+'</h4><div class="eg-gcard">'+s.ko[k].map(x=>Array.isArray(x.legs)?tieHTML(x):rep(x)).join('')+'</div>'}
 const o=document.createElement('div');o.className='eg-ov caf-ov cl-ov';
 o.innerHTML='<div class="eg-ovh"><b>📊 لوحة البطولة</b><button class="sec" id="cafDx">إغلاق ✕</button></div><div class="caf-band"></div><div class="caf-title"><svg width="44" height="48" viewBox="0 0 100 110" aria-hidden="true"><path fill="currentColor" d="M30 14 L45 8 L62 10 L72 18 L86 22 L90 34 L96 46 L88 58 L80 70 L72 84 L62 100 L52 104 L46 90 L40 76 L34 62 L24 56 L14 50 L10 38 L16 26 Z" opacity=".9"/></svg><span><b>CAF CHAMPIONS LEAGUE</b><small>LEGEND 27 • دوري أبطال إفريقيا</small></span></div><div class="caf-kpis"><div><b>'+me.p+'</b><small>نقاط</small></div><div><b>'+(rank.findIndex(x=>x.id===s.team)+1)+'</b><small>ترتيب المجموعة</small></div><div><b>'+(me.gf-me.ga)+'</b><small>فارق الأهداف</small></div></div>'+bracketSvg(s)+'<div class="eg-gcard"><div class="mini">ناديك • المجموعة '+G[gi].name+'</div><div class="eg-mrow egme">'+crest(s.team,22)+'<b>'+nm(s.team)+'</b><em>'+me.p+' نقطة</em></div><div class="eg-mrow"><b>الترتيب</b><em>'+(rank.findIndex(x=>x.id===s.team)+1)+'</em></div><div class="eg-mrow"><b>فارق الأهداف</b><em>'+(me.gf-me.ga)+'</em></div><div class="eg-mrow"><b>المرحلة الحالية</b><em>'+esc(STAGE[s.stage]||s.stage)+'</em></div></div>'+(next?'<h4>المباراة القادمة</h4>'+rep(next):'')+'<h4>المجموعات</h4>'+groups(s)+'<h4>مباريات فريقك</h4>'+s.fixtures.filter(m=>m.g===gi&&(m.h===s.team||m.a===s.team)).map(rep).join('')+ko;
 document.body.appendChild(o);const x=o.querySelector('#cafDx');if(x)x.onclick=()=>o.remove();
}
function selectPage(){
 out(head()+'<section class="coach-hero"><div class="coach-ball">'+cafLogo(92)+'</div><div class="mini">LEGEND 27 • CAF CHAMPIONS LEAGUE • 2026/27</div><h1>دوري أبطال إفريقيا</h1><p>بطولة إفريقية بنظام المجموعات ثم خروج المغلوب • 16 ناديًا في 4 مجموعات • ربع ونصف النهائي والنهائي ذهابًا وإيابًا. شعارات رمزية غير رسمية.</p><div class="coach-stats"><div><b>4</b><small>مجموعات</small></div><div><b>16</b><small>ناديًا</small></div><div><b>2</b><small>مباراة لكل دور</small></div></div></section>'
 +'<section class="coach-panel caf-sm"><h3>🎯 نظام الأسئلة التلقائي</h3><p class="eg-note">أسئلة متنوعة تتدرج في الصعوبة خلال البطولة.</p></section>'
 +'<section class="coach-panel caf-sm"><h3>وضع اللعب</h3><div class="eg-diff eg-2"><button class="sec eg-chip '+(cafTwo?'':'on')+'" id="cafOne">👤 لاعب واحد</button><button class="sec eg-chip '+(cafTwo?'on':'')+'" id="cafTwo">👥 لاعبان (جهاز واحد)</button></div><p class="eg-note">في وضع اللاعبين: كل لاعب يختار فريقه وتتقابلوا بدري، وبعدها واحد يكمّل بفريقه والتاني يلعب بالمنافسين، بالتناوب على نفس الهاتف.</p></section>'
 +(cafTwo?'<section class="coach-panel caf-sm"><h3>أسماء اللاعبين</h3><input class="eg-nm" id="cafName1" maxlength="14" value="'+esc(cafNames[0])+'" placeholder="اسم اللاعب 1"><input class="eg-nm" id="cafName2" maxlength="14" value="'+esc(cafNames[1])+'" placeholder="اسم اللاعب 2"></section>':'')
 +(window.legendCupHistoryHtml?window.legendCupHistoryHtml(D.cafChampionsHistory,cafStats()):'')+'<section class="coach-panel"><h3>اختر فريقك وأكمل به للنهاية</h3><div class="coach-options">'+T.map(t=>'<button class="eg-team-pick" data-team="'+t.id+'">'+crest(t.id,29)+'<span class="eg-team-copy"><b>'+esc(t.name)+'</b><small style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%">القوة '+power(t.id)+' • '+esc(COUNTRY[t.country]||'إفريقيا')+'</small></span></button>').join('')+'</div></section>');
 {const sc=A('.coach-screen');if(sc)sc.classList.add('caf-home')}
 bind();syncHero();
}
function syncHero(){
 const sc=A('.coach-screen'),h=sc&&sc.querySelector('.coach-hero');if(!h)return;
 h.style.minHeight='';
 const g=document.createElement('section');g.className='coach-hero';g.style.cssText='position:absolute;visibility:hidden;pointer-events:none;left:0;right:0;top:0';
 g.innerHTML='<div class="coach-ball"><svg width="92" height="92"></svg></div><div class="mini">LEGEND 27 • EGYPT CUP</div><h1>بطولة كأس مصر</h1><p>بطولة مصرية بنظام خروج المغلوب • 32 ناديًا من دور الـ32 إلى النهائي • مباراة واحدة في كل دور، والتعادل يُحسم بركلات الترجيح. شعارات رمزية غير رسمية بألوان الأندية.</p><div class="coach-stats"><div><b>5</b><small>أدوار البطولة</small></div><div><b>32</b><small>ناديًا</small></div><div><b>1</b><small>مباراة لكل دور</small></div></div>';
 sc.style.position='relative';sc.appendChild(g);
 const eh=g.getBoundingClientRect().height;g.remove();
 if(eh>h.getBoundingClientRect().height)h.style.minHeight=eh+'px';
}
function drawPage(s){
 out(head()+'<section class="coach-hero"><div class="coach-ball">🎱</div><div class="mini">CAF CHAMPIONS LEAGUE • GROUP DRAW</div><h1>قرعة المجموعات</h1><p>تم توزيع الأندية على 4 مجموعات عشوائيًا من 4 مستويات، وبحد أقصى ناديين من الدولة نفسها في المجموعة. راجع القرعة وجدول المواجهات قبل البداية.</p></section><section class="coach-panel"><h3>مجموعات القرعة</h3>'+groups(s)+'</section>'
 +G.map((g,gx)=>'<section class="coach-panel"><h3>جدول المجموعة '+g.name+'</h3>'+[0,1,2,3,4,5].map(rd=>'<p class="eg-note">الجولة '+(rd+1)+'</p>'+s.fixtures.filter(m=>m.g===gx&&m.r===rd).map(rep).join('')).join('')+'</section>').join('')
 +'<button class="play" id="cafStartDraw">اعتماد القرعة وبدء البطولة</button>');
 bind();
}
function groupsPage(s){
 const c0=mctx(s).c;
 const gi=s.groups.findIndex(ids=>ids.includes(s.team)),m=curMatch(s);
 out(head()+stepper(s)+'<section class="coach-panel coach-event"><div class="mini">دور المجموعات • الجولة '+(s.round+1)+' من 6</div>'+(m?'<h3>'+crest(m.h,28)+' '+nm(m.h)+' × '+nm(m.a)+' '+crest(m.a,28)+'</h3>':'')+'<p>'+(s.two?'كل لاعب '+c0.n+' أسئلة بالتناوب':c0.n+' أسئلة')+' لحسم نتيجة فريقك • بقية مباريات الجولة تُحاكى تلقائيًا</p></section><section class="coach-panel"><h3>جدول المجموعة '+G[gi].name+'</h3>'+tbl(s,gi)+'</section><section class="coach-panel"><h3>المجموعات</h3>'+groups(s)+'</section><button class="play" id="cafPlay">ابدأ المباراة</button><button class="sec" id="cafSkip" style="width:100%;margin-top:8px">⏭ تخطي المباراة ومحاكاتها</button>');
 bind();
}
function groupsDonePage(s){
 out(head()+stepper(s)+'<section class="coach-hero coach-final"><div class="coach-ball">✅</div><div class="mini">GROUP STAGE COMPLETE</div><h1>انتهى دور المجموعات</h1><p>أول وثاني كل مجموعة يتأهلان إلى ربع النهائي.</p></section><section class="coach-panel"><h3>ترتيب المجموعات</h3>'+groups(s)+'</section><button class="play" id="cafAdvance">اعتماد المتأهلين وبدء ربع النهائي</button>');
 bind();
}
function koPage(s){const c0=mctx(s).c;
 const a=s.ko[s.stage],title={qf:'ربع النهائي',sf:'نصف النهائي',third:'تحديد المركز الثالث',final:'النهائي'}[s.stage];
 out(head()+stepper(s)+'<section class="coach-panel coach-event"><div class="mini">'+title+(s.stage==='third'?'':' • ذهاب وإياب')+'</div><p>'+(s.stage==='third'?'مرحلة نصف النهائي':'المباراة '+((s.koLeg||0)+1)+' من مباراتي الذهاب والإياب')+' • '+(s.two?'كل لاعب '+c0.n+' أسئلة بالتناوب':c0.n+' أسئلة')+'</p></section><section class="coach-panel"><h3>'+title+'</h3>'+(s.stage==='third'?a.map(rep).join('')+'<h3>نتيجة النهائي</h3>'+tieHTML(s.ko.final[0]):a.map(tieHTML).join('')+(s.stage==='final'?'<p class="eg-note">المركز الثالث الشرفي لأفضل الخاسرين في نصف النهائي دون مباراة إضافية.</p>':''))+'</section><button class="play" id="cafPlay">ابدأ المباراة</button><button class="sec" id="cafSkip" style="width:100%;margin-top:8px">⏭ تخطي المباراة ومحاكاتها</button>');
 bind();
}
function donePage(s){
 const pos=s.position,r=cafRewardView(s),med=pos===1?'🥇':pos===2?'🥈':pos===3?'🥉':'🏁',F=s.ko&&s.ko.final&&s.ko.final[0];
 const coins=s.rewardPending?s.pendingCoins:(s.rewarded?r[0]:0);
 out(head()+'<section class="coach-hero coach-final"><div class="coach-ball">'+med+'</div><div class="mini">CAF CHAMPIONS LEAGUE • FULL TIME</div><h1>'+(pos===1?'بطل دوري الأبطال!':pos===2?'وصيف البطولة':pos===3?'المركز الثالث الشرفي':'خرجت من البطولة')+'</h1><p>'+crest(s.team,24)+' '+nm(s.team)+(pos?'':' • '+esc(s.exitLabel||'لم تصل إلى منصة التتويج'))+'</p><p>'+(s.rewardPending?'تم حفظ نقاط الخبرة. مكافأة '+s.pendingCoins+' عملة تنتظر اعتمادًا آمنًا للمحفظة السحابية.':s.rewarded?'تم تسجيل مكافأتك في حسابك.':'')+'</p><div class="coach-stats"><div><b>+'+r[1]+'</b><small>XP</small></div><div><b>+'+coins+'</b><small>عملات</small></div><div><b>'+cafMedalText()+'</b><small>إنجازاتك</small></div></div></section>'
 +(window.L27Stats?L27Stats.html('cl',s,pos):'')+(F&&F.winner!=null?'<section class="coach-panel"><h3>🏅 منصة التتويج</h3><div class="coach-report"><span>🥇 الأول</span><b>'+crest(F.winner,18)+' '+nm(F.winner)+'</b></div><div class="coach-report"><span>🥈 الثاني</span><b>'+crest(F.loser,18)+' '+nm(F.loser)+'</b></div>'+(s.thirdId!=null?'<div class="coach-report"><span>🥉 الثالث الشرفي</span><b>'+crest(s.thirdId,18)+' '+nm(s.thirdId)+'</b></div>':'')+'</section>':'')+(s.ko&&s.ko.qf&&s.ko.qf.length?'<section class="coach-panel"><h3>مسار البطولة</h3>'+bracketSvg(s)+'</section>':'')+(window.legendCupHistoryHtml?window.legendCupHistoryHtml(D.cafChampionsHistory,cafStats()):'')
 +'<button class="play" id="cafNew">بطولة جديدة بقرعة مختلفة</button><button class="sec" id="cafBack" style="width:100%;margin-top:8px">العودة لطور المدرب</button>');
 bind();
}
function draw(){
 mount();stopTm();let s=S();if(s&&s.version!==4){D.cafChampions=null;save();s=null}if(s)normalizeState(s);
 if(!s){selectPage();return}
 if(s.quiz){quizPage(s);return}
 if(s.stage==='draw')drawPage(s);
 else if(s.stage==='groups')groupsPage(s);
 else if(s.stage==='groupsDone')groupsDonePage(s);
 else if(['qf','sf','third','final'].includes(s.stage))koPage(s);
 else donePage(s);
}
window.addEventListener('l27resume',e=>{try{if(cafSt&&cafSt.dl)cafSt.dl+=e.detail}catch(_){}});
function vsWho(s,t,o){let i=t===s.team?0:s.two&&s.team2!=null&&t===s.team2?1:!s.two?-1:o===s.team?1:s.team2!=null&&o===s.team2?0:-1;if(i<0)return '';const n=s.two?s.nm[i]:(D.name||'لاعب'),me=i===(s.two&&s.swapped?1:0);return 'data-p="'+String(n).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';')+'"'+(me?' data-me="1"':'')}
function matchIntro(){
 const s=S();if(!s)return;const m=curMatch(s);if(!m){startQuiz();return}
 if(typeof sStart==='function')sStart();
 out(head()+stepper(s)+'<p class="mini center">'+({groups:'دور المجموعات: أول الطريق للكأس 🏆',qf:'فاضلك 3 أدوار على الكأس 🏆',sf:'فاضلك دورين على الكأس 🏆',final:'النهائي بينك وبين الكأس 🏆'}[s.stage]||'')+'</p><section class="coach-hero eg-vs"><div class="mini">'+(s.stage==='groups'?'دور المجموعات • الجولة '+(s.round+1)+' من 6':STAGE[s.stage]+' • مباراة '+((s.koLeg||0)+1)+' من الذهاب والإياب')+(s.two?' • لاعبان':'')+'</div><div class="eg-vsrow"><div>'+crest(m.h,64)+'<b '+vsWho(s,m.h,m.a)+'>'+nm(m.h)+'</b></div><span class="eg-vsx">VS</span><div>'+crest(m.a,64)+'<b '+vsWho(s,m.a,m.h)+'>'+nm(m.a)+'</b></div></div><p>'+(s.two?'كل لاعب '+mctx(s).c.n+' أسئلة بالتناوب':mctx(s).c.n+' أسئلة')+' • '+mctx(s).c.t+' ثانية للسؤال'+(s.stage!=='groups'&&(s.koLeg||0)===1?' • التعادل في المجموع = ركلات ترجيح (5 ركلات)':'')+'</p>'+(s.two?'':'<p class="eg-tip">🔥 3 إجابات صحيحة متتالية = هدف إضافي (مرة في المباراة)</p>')+'</section><button class="play" id="cafKick">⚽ صافرة البداية</button>');
 try{const c=mctx(s).c,hero=A('.eg-vs'),opp=m;if(hero){const tag=window.legendBigTag(power(m.h),power(m.a),tm(m.h).country===tm(m.a).country);if(tag)hero.querySelector('.mini').insertAdjacentHTML('afterend',tag);if(s.stage==='final')hero.insertAdjacentHTML('beforebegin',L27Final.banner('cl'));const p=hero.querySelector('p');if(p)p.insertAdjacentHTML('afterend',legendPressureLine(c,c.n))}}catch(e){console.warn(e)}
 bind();const b=A('#cafKick');if(b)b.onclick=startQuiz;
}
function quizPage(s){
 const z=s.quiz,{m,c}=mctx(s),q=z.q,two=!!s.two,turn=z.pen?(two?z.pk.t:0):(two?z.i%2:0);
 const me=m?(m.h===s.team?m.h:m.a):s.team,op=m?(m.h===s.team?m.a:m.h):s.team;
 const nmv=k=>two?esc(s.nm?.[k]||('اللاعب '+(k+1))):nm(k?op:me),p=z.pk;
 const lab=z.pen?'⚡ ركلة ترجيح • جولة '+(p.r+1)+(two?' • '+nmv(turn):''):'السؤال '+(Math.floor(z.i/(two?2:1))+1)+' من '+c.n+(two?' • دور '+nmv(turn):'')+(!two&&z.streak>1?' • 🔥'+z.streak:'');
 const sc=z.pen?p.a+' - '+p.b+'<em>ركلات</em>':z.sP+' - '+z.sO,time=Math.max(5,z.pen?6:(window.legendQTime?legendQTime(c,z.i):c.t));
 out(head()+'<section class="coach-panel eg-score '+(two?'eg2':'')+'"><div class="'+(turn===0?'turn':'')+'">'+crest(me,30)+'<small>'+nmv(0)+'</small></div><b>'+sc+'</b><div class="'+(turn===1?'turn':'')+'">'+crest(op,30)+'<small>'+nmv(1)+'</small></div></section><section class="coach-panel"><div class="eg-top"><span class="mini">'+lab+' • '+['🟢 سهل','🟡 متوسط','🔴 صعب'][(q.lv||2)-1]+'</span><span class="eg-timer" id="cafTm">'+time+'</span></div><div class="bar"><i id="cafBar" style="width:100%"></i></div><h3>'+esc(q.q)+'</h3><div class="coach-answer-list">'+z.opts.map((a,i)=>'<button class="sec coach-answer" data-answer="'+i+'">'+esc(a)+'</button>').join('')+'</div>'+(two?'':'<div class="eg-jk"><button class="sec" id="cafJ50" '+(s.jk.fifty?'':'disabled')+'>✂️ حذف خيارين '+(s.jk.fifty?'(1)':'(0)')+'</button><button class="sec" id="cafJFz" '+(s.jk.freeze?'':'disabled')+'>⏸️ +3 ثوانٍ '+(s.jk.freeze?'(1)':'(0)')+'</button></div>')+'</section><div class="coach-feedback" id="cafFb" hidden></div><button class="play" id="cafNext" hidden>التالي</button>');
 try{if(s.stage==='final'){const sec=A('.eg-score');if(sec)sec.insertAdjacentHTML('beforebegin',L27Final.banner('cl',true));if(legendIsGold({...c,final:(s.koLeg||0)===1?1:0},z.i,z.n,z.pen,false)){const t=A('.eg-top');if(t)t.insertAdjacentHTML('beforebegin','<div class="l27-gold-q">🌟 السؤال الذهبي • الأصعب في النهائي</div>')}}}catch(e){console.warn(e)}
 bind();
 const reloaded=!!z.seen;z.seen=true;saveS(s);
 const st={locked:false,dl:Date.now()+time*1000,tot:time*1000,lt:null};cafSt=st;
 const j50=A('#cafJ50'),jfz=A('#cafJFz');
 if(j50)j50.onclick=()=>{if(!s.jk.fifty||st.locked)return;s.jk.fifty=0;saveS(s);sh(z.opts.map((x,i)=>i).filter(i=>z.opts[i]!==q.a)).slice(0,2).forEach(i=>{const b=app.querySelector('[data-answer="'+i+'"]');if(b){b.disabled=true;b.style.visibility='hidden'}});j50.disabled=true;j50.textContent='✂️ حذف خيارين (0)'};
 if(jfz)jfz.onclick=()=>{if(!s.jk.freeze||st.locked)return;s.jk.freeze=0;saveS(s);st.dl+=3000;jfz.disabled=true;jfz.textContent='⏸️ +3 ثوانٍ (0)';if(typeof toast==='function')toast('تم إيقاف الوقت 3 ثوانٍ')};
 if(typeof sStart==='function')sStart();
 stopTm();cafTm=setInterval(()=>{if(cafSt!==st)return stopTm();if(window.L27Paused)return;const left=Math.max(0,st.dl-Date.now()),t=A('#cafTm'),bar=A('#cafBar');if(t){t.textContent=Math.ceil(left/1000);t.classList.toggle('hot',left<=3000)}if(bar)bar.style.width=Math.min(100,left/st.tot*100)+'%';if(left<=3000&&left>0&&Math.floor(left/1000)!==st.lt){st.lt=Math.floor(left/1000);if(typeof sTick==='function')sTick()}if(left<=0)reveal(null)},150);
 if(reloaded)setTimeout(()=>reveal(null),0)
}
let cafSt=null;
function flash(x){const d=document.createElement('div');d.className='eg-flash';d.textContent=x;document.body.appendChild(d);setTimeout(()=>d.remove(),1100)}
function reveal(i){
 const s=S(),st=cafSt;if(!s||!s.quiz||!st||st.locked)return;st.locked=true;stopTm();
 const z=s.quiz,q=z.q,{c}=mctx(s),sel=i===null?null:z.opts[i],ok=sel===q.a,two=!!s.two,p=z.pk,turn=z.pen?(two?p.t:0):(two?z.i%2:0);let msg='',hat=false;
 app.querySelectorAll('[data-answer]').forEach(b=>{b.disabled=true;if(b.textContent.trim()===String(q.a).trim())b.classList.add('coach-correct')});
 if(!two){if(ok)z.streak++;else z.streak=0;try{if(window.L27Stats)L27Stats.rec(s,ok,st.tot-(st.dl-Date.now()),s.stage==='final'&&(s.koLeg||0)===1&&!z.pen&&z.i===z.n-1)}catch(e){}}
 if(z.pen){
  if(!two){const ok2=Math.random()<(z.pw||.55);p.a+=ok?1:0;p.b+=ok2?1:0;p.r++;msg=(ok?'🎯 سجّلت':'❌ أضعت')+' • '+(ok2?'والخصم سجّل':'والخصم أضاع')}
  else{if(turn===0)p.a+=ok?1:0;else{p.b+=ok?1:0;p.r++}msg=ok?'🎯 سجّل الركلة!':'❌ ضاعت الركلة'}
  if(ok)flash('🎯 GOAL')
 }else if(two){if(ok){turn===0?z.sP++:z.sO++;flash('GOAL ⚽')}msg=ok?'⚽ هدف!':'❌ لا هدف'}
 else{const R=legendResolve(ok,z.mp||70,z.op||70,z.plan[z.i],z.streak>=3&&!z.bonus,!!c.var);if(R.bonus)z.bonus=1;z.sP+=R.gm;z.sO+=R.go;hat=R.hat;if(R.gm)flash(R.hat?'🔥 هدف إضافي!':'GOAL ⚽');else if(R.go)flash('🥅 هدف للخصم');else if(R.v)flash('📺 VAR');msg=R.msg;try{if(window.L27Voice)L27Voice.say(R,ok,{final:s.stage==='final'})}catch(e){}}
 if(ok){if(typeof sOk==='function')sOk();if(typeof vib==='function')vib(40)}else{if(typeof sNo==='function')sNo();if(typeof vib==='function')vib([30,30,50])}
 const f=A('#cafFb');f.hidden=false;f.innerHTML='<b>'+msg+(sel===null?' • انتهى الوقت':'')+'</b><p>الإجابة الصحيحة: '+esc(q.a)+'</p>';
 const b=A('.eg-score b');if(b)b.innerHTML=z.pen?p.a+' - '+p.b+'<em>ركلات</em>':z.sP+' - '+z.sO;
 const nx=A('#cafNext');nx.hidden=false;nx.onclick=()=>{
  if(z.pen){if(!two||turn===1){const rem=5-p.r;const end=p.r<5?(p.a>p.b+rem||p.b>p.a+rem):p.a!==p.b;if(end)return answer(p.a>p.b)}if(two)p.t=1-p.t;return nextQ(s)}
  z.i++;if(z.i<z.n)return nextQ(s);
  if(needsPen(s,z.sP,z.sO)){z.pen=true;return nextQ(s)}
  answer(null)
 }
}
function fullTime(x){
 const s=S();if(!s){draw();return}
 const win=x.pen?x.penWin:x.goals>x.other,drw=!x.pen&&x.goals===x.other,ko=x.st!=='groups';
 const title=x.two?(drw?'تعادل':'فاز '+esc(win?((x.nm&&x.nm[0])||'اللاعب 1'):((x.nm&&x.nm[1])||'اللاعب 2'))):win?'فوز!':drw?'تعادل':'خسارة';
 const note=x.pen?'حُسمت بركلات الترجيح '+x.pen.a+' - '+x.pen.b+'.':ko?'نتيجة مباراة '+(x.leg?'الإياب':'الذهاب')+' تُحتسب ضمن مجموع المواجهتين.':(x.two?'':win?'3 نقاط في رصيدك.':drw?'نقطة لكل فريق.':'لا نقاط في هذه المباراة.');
 out(head()+'<section class="coach-hero coach-final"><div class="coach-ball">'+(drw?'🤝':win?'🏆':'💔')+'</div><div class="mini">FULL TIME</div><h1>'+title+'</h1><div class="coach-final-score">'+x.goals+' - '+x.other+'</div><p>'+note+'</p></section><button class="play" id="cafGo">متابعة</button>');
 bind();const b=A('#cafGo');if(b)b.onclick=draw;
 if(!x.two){if(win){if(typeof sWin==='function')sWin()}else if(!drw){if(typeof sNo==='function')sNo()}}
}

function answer(penWin){let s=S();const z=s.quiz,goals=z.sP,other=z.sO,penOn=!!z.pen;stopTm();s.quiz=null;const info={goals,other,st:s.stage,leg:s.koLeg||0,two:!!s.two,nm:s.nm};if(penOn){info.pen={a:z.pk.a,b:z.pk.b};info.penWin=penWin;try{if(penWin&&!s.two&&window.L27Stats)L27Stats.pen(s)}catch(e){}}
if(s.stage==='groups'){let m=s.fixtures.find(x=>x.r===s.round&&(x.h===s.team||x.a===s.team));if(m){m.hs=m.h===s.team?goals:other;m.as=m.h===s.team?other:goals}s.fixtures.filter(x=>x.r===s.round&&x.hs===null).forEach(x=>{x.hs=R(4);x.as=R(4)});s.round++;if(s.round===6)s.stage='groupsDone'}
else if(s.stage==='third'){let m=s.ko.third[0],h=m.h===s.team?goals:other,v=m.h===s.team?other:goals;m.hs=h;m.as=v;if(h===v){if(R(2))m.hs++;else m.as++}m.winner=m.hs>m.as?m.h:m.a;m.loser=m.winner===m.h?m.a:m.h;advancePhase(s)}
else{let a=s.ko[s.stage],legIndex=s.koLeg||0;for(const t of a){const m=t.legs[legIndex];if(t.legs.some(z=>z.h===s.team||z.a===s.team)){const home=m.h===s.team;m.hs=home?goals:other;m.as=home?other:goals}else{m.hs=R(4);m.as=R(4)}}if(legIndex===0){s.koLeg=1}else{if(penOn){const ut=a.find(t=>t.legs.some(z2=>z2.h===s.team||z2.a===s.team));ut.penWinner=penWin?s.team:(ut.legs[0].h===s.team?ut.legs[0].a:ut.legs[0].h)}a.forEach(resolveTie);s.koLeg=0;advancePhase(s)}}saveS(s);fullTime(info)}
function skipCurrentMatch(){let s=S();if(!s||!confirm('تخطي المباراة الحالية ومحاكاة نتيجتها تلقائيًا؟'))return;s.quiz=null;
 if(s.stage==='groups'){const m=s.fixtures.find(x=>x.r===s.round&&(x.h===s.team||x.a===s.team));if(!m)return;m.hs=R(4);m.as=R(4);s.fixtures.filter(x=>x.r===s.round&&x.hs===null).forEach(x=>{x.hs=R(4);x.as=R(4)});s.round++;if(s.round>=6)s.stage='groupsDone'}
 else if(s.stage==='third'){const m=s.ko.third[0];if(!m||m.hs!==null)return;m.hs=R(4);m.as=R(4);if(m.hs===m.as)m.hs++;m.winner=m.hs>m.as?m.h:m.a;m.loser=m.winner===m.h?m.a:m.h;advancePhase(s)}
 else if(['qf','sf','final'].includes(s.stage)){const ties=s.ko[s.stage]||[],leg=s.koLeg||0;ties.forEach(t=>{const m=t.legs[leg];if(m&&m.hs===null){m.hs=R(4);m.as=R(4)}});if(leg===0)s.koLeg=1;else{ties.forEach(resolveTie);s.koLeg=0;advancePhase(s)}}else return;saveS(s);draw()}
/* قرعة ربع النهائي: متصدر ضد وصيف من مجموعة مختلفة، وبدون فريقين من نفس الدولة (قاعدة CAF). لو استحال الشرطان معًا يُخفَّف الشرط الثاني فقط. */
function pairQF(w,r){const perms=[],walk=(cur,used)=>{if(cur.length===w.length){perms.push(cur.slice());return}for(let i=0;i<r.length;i++){if(used.has(i))continue;used.add(i);cur.push(r[i]);walk(cur,used);cur.pop();used.delete(i)}};walk([],new Set());
 const gOk=p=>w.every((x,i)=>x.g!==p[i].g),cOk=p=>w.every((x,i)=>tm(x.id).country!==tm(p[i].id).country);
 let pool=perms.filter(p=>gOk(p)&&cOk(p));if(!pool.length)pool=perms.filter(gOk);if(!pool.length)pool=perms;return pool[R(pool.length)]}
function advance(){let s=S(),w=[],r=[];if(s.two&&s.team2!=null){const ids=table(s,s.groups.findIndex(x=>x.includes(s.team))).map(x=>x.id);if(ids.indexOf(s.team2)<ids.indexOf(s.team)){s.team=s.team2;s.nm=[s.nm[1],s.nm[0]];s.swapped=!s.swapped;toast(s.nm[0]+' يكمّل بفريقه، و'+s.nm[1]+' يمسك المنافسين')}s.team2=null}G.forEach((g,i)=>{let a=table(s,i);w.push({id:a[0].id,g:i});r.push({id:a[1].id,g:i})});const perm=pairQF(w,r);const ties=sh(w.map((x,i)=>makeTie(perm[i].id,x.id)));s.ko={qf:ties,sf:[],third:[],final:[]};s.koLeg=0;if(!w.some(x=>x.id===s.team)&&!r.some(x=>x.id===s.team)){simRest(s);finish(s,0);draw();return}s.stage='qf';saveS(s);draw()}

function bind(){
 const c=A('#cafClose');if(c)c.onclick=close;
 const one=A('#cafOne');if(one)one.onclick=()=>{cafTwo=false;draw()};
 const two=A('#cafTwo');if(two)two.onclick=()=>{cafTwo=true;draw()};
 const n1=A('#cafName1'),n2=A('#cafName2');if(n1)n1.oninput=()=>cafNames[0]=n1.value;if(n2)n2.oninput=()=>cafNames[1]=n2.value;
 const db=A('#cafDashboard');if(db)db.onclick=dashboard;
 const ab=A('#cafAbandon');if(ab)ab.onclick=()=>{if(confirm('هل تريد إنهاء البطولة الحالية دون احتساب نتيجة أو مكافأة، والبدء ببطولة جديدة؟')){D.cafChampions=null;save();draw()}};
 app.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>{const a1=A('#cafName1'),a2=A('#cafName2');if(a1)cafNames[0]=a1.value;if(a2)cafNames[1]=a2.value;let second;if(cafTwo){const first=app.querySelector('[data-team][data-picked]');if(!first){b.dataset.picked='1';b.style.outline='3px solid #e9c46a';toast((cafNames[1].trim()||'اللاعب 2')+': اختار فريقك');return}if(first===b){toast('الفريق ده متاخد');return}second=Number(b.dataset.team);b=first}try{const tt=tm(Number(b.dataset.team)),[sh,pt]=crestKind(tt.id);if(window.legendSetSideClub)window.legendSetSideClub({name:tt.name,a:tt.a,b:tt.b,t:'#ffffff',l:String(tt.name).replace(/^ال/,'')[0]||'؟',cls:'caf-crest cs'+sh+' cp'+pt,cup:'دوري أبطال إفريقيا'})}catch(e){}saveS(fresh(Number(b.dataset.team),second));cafStats().played++;save();draw()});
 const d=A('#cafStartDraw');if(d)d.onclick=()=>{let s=S();s.stage='groups';saveS(s);draw()};
 const p=A('#cafPlay');if(p)p.onclick=matchIntro;
 const sk=A('#cafSkip');if(sk)sk.onclick=skipCurrentMatch;
 const a=A('#cafAdvance');if(a)a.onclick=advance;
 const n=A('#cafNew');if(n)n.onclick=()=>{D.cafChampions=null;save();draw()};
 const bk=A('#cafBack');if(bk)bk.onclick=close;
 app.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>reveal(Number(b.dataset.answer)));
}
/* كروت اختيار الفرق في الكونفدرالية فقط: أصغر قليلًا (كأس مصر لا يتأثر لأن data-team خاص بالكونفدرالية) */
if(!document.getElementById('caf-compact-cards')){const st=document.createElement('style');st.id='caf-compact-cards';st.textContent='#app .coach-screen.eg .eg-team-pick[data-team]{height:auto!important;min-height:54px!important;padding:7px 9px!important;gap:8px!important;border-radius:13px!important}'+'#app .coach-screen.eg .eg-team-pick[data-team] .eg-crest{width:25px!important;height:29px!important;min-width:25px!important;flex:0 0 25px!important;font-size:12px!important}'+'#app .coach-screen.eg .eg-team-pick[data-team] .eg-team-copy{gap:1px!important}'+'#app .coach-screen.eg .eg-team-pick[data-team] .eg-team-copy b{font-size:12px!important;line-height:1.25!important}'+'#app .coach-screen.eg .eg-team-pick[data-team] .eg-team-copy small{font-size:9.5px!important;line-height:1.2!important}'+'#app .coach-screen.eg .coach-options:has(.eg-team-pick[data-team]){gap:7px!important}'+'#app .coach-screen.eg.caf-home .coach-head button.sec,#app .coach-screen.eg.caf-home .eg-cup-nav button.sec{min-height:34px!important;height:34px!important;padding:5px 11px!important;font-size:11px!important;border-radius:10px!important}'+'#app .coach-screen.eg.caf-home .eg-pill{font-size:10px!important;padding:5px 10px!important;min-height:0!important}'+'#app .coach-screen.eg.caf-home .caf-sm{padding:10px 12px!important}'+'#app .coach-screen.eg.caf-home .caf-sm h3{font-size:13px!important;margin:0 0 6px!important}'+'#app .coach-screen.eg.caf-home .caf-sm p{font-size:10.5px!important;line-height:1.5!important;margin:6px 0 0!important}'+'#app .coach-screen.eg.caf-home .caf-sm button.sec{min-height:36px!important;height:36px!important;padding:5px 8px!important;font-size:11.5px!important;border-radius:11px!important}'+'#app .coach-screen.eg.caf-home .caf-sm input.eg-nm{min-height:36px!important;height:36px!important;padding:5px 10px!important;font-size:12px!important}';document.head.appendChild(st)}
window.startCafChampions=draw;
})();
