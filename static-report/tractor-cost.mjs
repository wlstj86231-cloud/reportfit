import { faviconLink } from "./favicon.mjs";
import { base, breadcrumbNode, jsonLd, limitsSection, metaBlock, orgRef, sharedCss, siteFooter, sourcesSection, websiteId } from "./site-shared.mjs";

const path = "/tools/used-tractor-total-cost/";
const canonical = `${base}${path}`;
const updated = "2026-10-26";
const sourceChecked = "2026-10-26";
const utm = "utm_source=reportools.com&amp;utm_medium=referral&amp;utm_campaign=support";

const money = (id, label, hint = "미확인이면 비워두고, 해당 없으면 0") => `<label class="field">${label} (원)<input id="${id}" type="number" min="0" step="1" inputmode="numeric" placeholder="${hint}"></label>`;
const candidate = (p, name) => `<fieldset class="card"><legend><h3>후보 ${name}</h3></legend><div class="fields"><label class="field">매입가 (원)<input id="${p}-price" type="number" min="0" step="1" inputmode="numeric" placeholder="필수 입력" required></label>${money(`${p}-transport`, "운송·상하차")}${money(`${p}-repair`, "인수 직후 정비·소모품")}${money(`${p}-attachment`, "별도 구매할 작업기")}${money(`${p}-other`, "그 밖의 확정 비용")}</div></fieldset>`;
const running = (p, name) => `<fieldset class="card"><legend><h3>후보 ${name}</h3></legend><div class="fields">${money(`${p}-fuel`, "연간 연료비")}${money(`${p}-maint`, "연간 정비·수리비")}${money(`${p}-insure`, "연간 보험·보관·기타")}${money(`${p}-interest`, "보유 기간 대출 이자 총액", "대출이 없으면 0")}${money(`${p}-resale`, "보유 기간 뒤 예상 처분가", "모르면 비워두세요")}</div></fieldset>`;

const css = `:root{--ink:#183128;--green:#176144;--pale:#edf5f0;--line:#d9e6de;--muted:#41584d;--warm:#fff8e9}*{box-sizing:border-box}body{margin:0;background:#fafcf9;color:var(--ink);font-family:Arial,'Noto Sans KR','Malgun Gothic',sans-serif;font-size:17px;line-height:1.65;word-break:keep-all;overflow-wrap:anywhere}a{color:var(--green)}header{background:#fff;border-bottom:1px solid var(--line);padding:10px max(16px,calc((100% - 1040px)/2));display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px 16px}.src,.limits{background:#fff;border:1px solid var(--line);border-radius:13px;padding:18px;margin-top:18px}nav{display:flex;gap:4px 14px;flex-wrap:wrap}nav a{display:inline-flex;align-items:center;min-height:44px;font-weight:700}header a{text-decoration:none}header>a{display:inline-flex;align-items:center;min-height:48px}header strong{color:var(--green);font-size:21px}main{max-width:1040px;margin:auto;padding:24px 16px}.eyebrow{color:var(--green);font-weight:700;margin:0}h1{font-size:clamp(29px,5vw,44px);line-height:1.22;margin:8px 0}h2{font-size:23px;line-height:1.35;margin:0 0 6px}h3{font-size:20px;margin:0}.lead{max-width:780px;color:var(--muted)}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.card,.panel{background:#fff;border:1px solid var(--line);border-radius:13px;padding:18px;margin:0;min-width:0}.panel{margin-top:18px}.step{margin-top:22px}.step>p{color:var(--muted);margin:2px 0 12px}.fields{display:grid;gap:11px}.field{display:grid;gap:5px;color:var(--muted);font-weight:700;font-size:16px}input{border:1px solid #93a89b;border-radius:8px;padding:0 12px;min-height:50px;font:inherit;width:100%;color:var(--ink);background:#fff}input:focus,button:focus-visible,a:focus-visible{outline:3px solid #e2a722;outline-offset:2px}input:invalid:not(:placeholder-shown){border:2px solid #a8322a}.common{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:14px}button{border:0;cursor:pointer;font:inherit}.actions{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 14px}.action{min-height:50px;padding:10px 18px;background:#fff;color:var(--green);border:1px solid var(--green);border-radius:9px;font-weight:700}.action.primary{background:var(--green);color:#fff}.result{background:var(--pale);border-radius:12px;padding:18px;margin:4px 0 24px}.result h3{margin:14px 0 4px}.result strong{font-size:20px}.result p{margin:6px 0}.result ul{margin:4px 0 8px;padding-left:22px}.verdict{font-weight:700;font-size:18px;background:#fff;border-radius:9px;padding:10px 12px}.warning{padding:14px 16px;background:var(--warm);border-left:4px solid #d89a28;margin:16px 0}.fine{font-size:16px;color:var(--muted)}.crumb{font-size:16px;color:var(--muted)}.links{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;padding:0;list-style:none}.links a{display:block;min-height:48px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:#fff;text-decoration:none;font-weight:700}.links small{display:block;font-weight:400;font-size:16px;color:var(--muted)}.table-scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:520px}th,td{border-bottom:1px solid var(--line);padding:9px 8px;text-align:right}th:first-child,td:first-child{text-align:left}thead th{background:var(--pale)}tr.key td{font-weight:700}.formula{padding-left:22px}.formula li{margin:5px 0}@media print{header nav,footer,.actions,.links,.no-print{display:none!important}.grid{display:block}.card,.panel,.result{break-inside:avoid}body{background:#fff;font-size:12pt}input{border:0;padding:0;min-height:0}}@media(max-width:700px){.grid,.common{grid-template-columns:1fr}.actions{flex-direction:column}.action{width:100%}}`;

const published = "2026-09-24";
const sources = [
  { title: "조세특례제한법 제106조의2(농업·임업·어업용 석유류에 대한 부가가치세 등의 감면 등) — 시행 2026. 9. 18.", org: "국가법령정보센터", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A1%B0%EC%84%B8%ED%8A%B9%EB%A1%80%EC%A0%9C%ED%95%9C%EB%B2%95", checked: sourceChecked },
  { title: "농작업 안전 자가점검표(PDF)", org: "농촌진흥청 농업인 안전보건", url: "https://farmer.rda.go.kr/farmAttach/healthSafety/leaflet/243945_MF_ATTACH_01.pdf", checked: sourceChecked },
];
const limits = [
  "판매자가 준 견적과 내 예상치를 같은 항목으로 나누어 더하는 산술 도구입니다. 장비 상태·안전·적정 시세를 평가하지 않으며, 장비를 현장에서 검사하거나 정비 전문가에게 감수받은 결과가 아닙니다.",
  "입력값은 이 페이지의 브라우저에서만 계산하며 자동 저장·서버 전송하지 않습니다. 복사·인쇄하면 이용자가 고른 앱이나 인쇄 대상으로만 전달됩니다.",
  "대출 이자·할부 조건은 거래 금융기관의 약정서가 기준입니다. 이 계산은 금융·투자 자문이 아닙니다.",
  "농업용 면세유를 받으려면 농기계 보유 현황과 영농 사실을 면세유류 관리기관인 조합(지역 농협 등)에 신고하고 구입카드를 발급받아야 합니다(조세특례제한법 제106조의2제3항·제4항). 적용 여부와 실제 기름값은 해당 조합에 확인하세요.",
  "등록·보험·세금이 적용되는지는 판매자, 보험사, 관할 기관에 확인한 뒤 금액을 넣으세요. 매물의 작동 상태는 현장 점검과 정비업체로 확인하세요.",
];
const description = "중고 트랙터 두 후보의 구입 총액과 보유 기간의 연료·정비·보험·이자·처분가를 넣어 총 보유비용, 연평균·시간당 비용을 비교합니다.";
const schema = jsonLd({ "@type": "WebApplication", "@id": `${canonical}#app`, name: "중고 트랙터 구입·보유 총비용 비교 계산기", url: canonical, applicationCategory: "FinanceApplication", operatingSystem: "Any", inLanguage: "ko-KR", isAccessibleForFree: true, description, offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" }, isPartOf: { "@id": websiteId }, datePublished: published, dateModified: updated, author: orgRef, publisher: orgRef }, breadcrumbNode(path, [["손익 계산기", "/"], ["트랙터 총비용", path]]));

const script = `
const BUY=[['price','매입가'],['transport','운송·상하차'],['repair','인수 직후 정비·소모품'],['attachment','별도 작업기'],['other','그 밖의 확정 비용']];
const RUN=[['fuel','연간 연료비'],['maint','연간 정비·수리비'],['insure','연간 보험·보관·기타']];
const ONCE=[['interest','대출 이자 총액'],['resale','예상 처분가']];
const example={note:'가상 예시(실제 견적·시세 아님)',years:5,hours:250,rent:6000000,a:{price:28000000,transport:400000,repair:1200000,attachment:0,other:300000,fuel:1800000,maint:800000,insure:300000,interest:0,resale:15000000},b:{price:24000000,transport:600000,repair:3000000,attachment:2500000,other:300000,fuel:2000000,maint:1200000,insure:300000,interest:0,resale:11000000}};
const won=new Intl.NumberFormat('ko-KR',{style:'currency',currency:'KRW',maximumFractionDigits:0});
const W=x=>{const v=Math.round(x);return won.format(v===0?0:v)};
const $=id=>document.getElementById(id);
function num(raw){raw=String(raw??'').trim();if(raw==='')return null;const v=Number(raw);return Number.isFinite(v)?v:NaN}
function computeTco(d){
 const errors=[];
 const okMoney=(v,label)=>{if(v!==null&&(!Number.isSafeInteger(v)||v<0))errors.push(label+': 0원 이상의 정수로 입력하세요');};
 if(d.years!==null&&!(d.years>0&&d.years<=40))errors.push('보유 기간: 0보다 크고 40년 이하로 입력하세요');
 if(d.hours!==null&&!(d.hours>0&&d.hours<=8760))errors.push('연간 사용 시간: 0보다 크고 8,760시간 이하로 입력하세요');
 okMoney(d.rent,'맡기거나 빌리는 연간 비용');
 const own=d.years!==null;
 const cands=['a','b'].map(p=>{
  const c=d[p],name=p.toUpperCase();
  if(c.price===null)errors.push('후보 '+name+' 매입가를 입력하세요');
  const buy=BUY.map(([k,label])=>{okMoney(c[k],'후보 '+name+' '+label);return{label,value:c[k]}});
  const buyTotal=buy.reduce((s,v)=>s+(v.value??0),0);
  const out={name,buy,buyTotal,buyMissing:buy.filter(v=>v.value===null).map(v=>v.label)};
  const run=RUN.map(([k,label])=>{okMoney(c[k],'후보 '+name+' '+label);return{label,value:c[k]}});
  const once=ONCE.map(([k,label])=>{okMoney(c[k],'후보 '+name+' '+label);return{label,value:c[k]}});
  if(own){
   out.annual=run.reduce((s,v)=>s+(v.value??0),0);
   out.operating=out.annual*d.years;
   out.interest=once[0].value??0;out.resale=once[1].value??0;
   out.total=buyTotal+out.operating+out.interest-out.resale;
   out.perYear=out.total/d.years;
   out.perHour=d.hours?out.perYear/d.hours:null;
   out.runMissing=[...run,...once].filter(v=>v.value===null).map(v=>v.label);
  }else{out.runFilled=[...run,...once].some(v=>v.value!==null)}
  return out;
 });
 return{errors,own,years:d.years,hours:d.hours,rent:d.rent,cands};
}
function readForm(){
 const d={years:num($('years').value),hours:num($('hours').value),rent:num($('rent').value)};
 for(const p of['a','b']){d[p]={};for(const[k]of[...BUY,...RUN,...ONCE])d[p][k]=num($(p+'-'+k).value)}
 return d;
}
function add(tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;result.append(e);return e}
function render(r){
 result.replaceChildren();
 if(r.errors.length){add('strong','입력값을 확인하세요');const ul=add('ul','');for(const m of r.errors){const li=document.createElement('li');li.textContent=m;ul.append(li)}return false}
 add('strong','입력한 비용 비교');
 add('p','견적 기준일·출처: '+($('quote-note').value.trim()||'미입력')+' · 결과 작성: '+new Date().toLocaleString('ko-KR'));
 const [a,b]=r.cands;
 for(const c of r.cands){
  add('h3','후보 '+c.name);
  add('p',(c.buyMissing.length?'구입 비용 확인 금액 소계: ':'구입 총액: ')+W(c.buyTotal)+(c.buyMissing.length?' (미확인: '+c.buyMissing.join(', ')+')':''));
  const ul=add('ul','');for(const v of c.buy){const li=document.createElement('li');li.textContent=v.label+': '+(v.value===null?'미확인':W(v.value));ul.append(li)}
  if(r.own){
   add('p',r.years+'년 보유 총비용'+(c.runMissing.length?'(확인된 금액만)':'')+': '+W(c.total)+' = 구입 '+W(c.buyTotal)+' + 운영비 '+W(c.operating)+'(연 '+W(c.annual)+' × '+r.years+'년) + 이자 '+W(c.interest)+' − 처분가 '+W(c.resale));
   add('p','연평균 '+W(c.perYear)+(c.perHour===null?' · 시간당 비용은 연간 사용 시간을 넣으면 계산합니다.':' · 시간당 '+W(c.perHour)+' (연 '+r.hours+'시간 사용 기준)'));
   if(c.resale>c.buyTotal)add('p','확인 필요: 후보 '+c.name+'의 예상 처분가('+W(c.resale)+')가 구입 총액('+W(c.buyTotal)+')보다 큽니다. 산 값보다 비싸게 되판다고 본 것이니 처분가를 다시 확인하세요.','warning');
   if(c.runMissing.length)add('p','보유 단계 미확인: '+c.runMissing.join(', ')+' — 합계에서 뺐습니다. 처분가를 비우면 0원으로 본 것과 같아 총비용이 크게 나옵니다.');
   if(r.rent!==null&&(c.runMissing.length||c.buyMissing.length))add('p','미확인 비용이 있어 맡기거나 빌리는 비용과 비교하지 않습니다.');else if(r.rent!==null){const diff=c.perYear-r.rent;add('p',Math.round(diff)===0?'같은 작업을 맡기거나 빌리는 연간 비용 '+W(r.rent)+'과 같습니다.':diff<0?'같은 작업을 맡기거나 빌리면 연 '+W(r.rent)+' — 후보 '+c.name+'를 사는 편이 연 '+W(-diff)+' 적게 듭니다.':'같은 작업을 맡기거나 빌리면 연 '+W(r.rent)+' — 맡기거나 빌리는 편이 연 '+W(diff)+' 적게 듭니다.')}
  }
 }
 const buyMissing=a.buyMissing.length||b.buyMissing.length,runMissing=r.own&&(a.runMissing.length||b.runMissing.length);
 let v;
 if(buyMissing||runMissing)v='미확인 비용이 있어 우열과 확정 총액을 판단하지 않습니다. 빈칸을 견적으로 채우거나, 해당 없으면 0을 넣으세요.';
 else if(r.own){const d=a.total-b.total,dp=a.buyTotal-b.buyTotal;v=(Math.round(d)===0?r.years+'년 보유 총비용이 같습니다.':r.years+'년 보유 총비용은 '+(d<0?'A':'B')+'가 '+W(Math.abs(d))+' 낮습니다.')+(Math.round(dp)===0?' 구입 총액은 같습니다.':' 구입 총액만 보면 '+(dp<0?'A':'B')+'가 '+W(Math.abs(dp))+' 낮습니다.')}
 else{const dp=a.buyTotal-b.buyTotal;v=Math.round(dp)===0?'구입 총액이 같습니다.':(dp<0?'A':'B')+'의 구입 총액이 '+W(Math.abs(dp))+' 낮습니다.'}
 add('p',v,'verdict');
 if(!r.own&&r.cands.some(c=>c.runFilled))add('p','보유 기간(년)을 넣어야 연료·정비·처분가를 반영한 보유 총비용을 계산합니다.');
 add('p','계산식: 구입 총액 = 매입가 + 운송·상하차 + 인수 직후 정비 + 별도 작업기 + 그 밖의 확정 비용. 보유 총비용 = 구입 총액 + (연료 + 정비·수리 + 보험·보관) × 보유 연수 + 대출 이자 − 예상 처분가. 미래 물가·고장은 예측하지 않고 입력한 금액만 더합니다. 장비 상태·안전은 평가하지 않습니다. 도구: '+location.origin+location.pathname,'fine');
 return true;
}
const form=$('calculator'),result=$('result');
function calculate(){if(!form.reportValidity()){result.replaceChildren();add('strong','입력값을 확인하세요');add('p','매입가가 비었거나, 금액 칸에 소수·음수처럼 받을 수 없는 값이 있습니다. 표시된 칸을 고친 뒤 다시 계산하세요.');return false}return render(computeTco(readForm()))}
form.addEventListener('submit',e=>{e.preventDefault();calculate()});
$('load-example').addEventListener('click',()=>{$('quote-note').value=example.note;for(const k of['years','hours','rent'])$(k).value=example[k];for(const p of['a','b'])for(const k in example[p])$(p+'-'+k).value=example[p][k];calculate();result.scrollIntoView({behavior:'smooth',block:'start'})});
$('copy-result').addEventListener('click',async()=>{if(!calculate())return;try{await navigator.clipboard.writeText(result.innerText);$('copy-result').textContent='복사 완료'}catch{const p=document.createElement('p');p.textContent='복사 권한이 없습니다. 아래 결과를 선택해 복사하거나 인쇄하세요.';result.prepend(p)}});
$('print-result').addEventListener('click',()=>{if(calculate())window.print()});
`;

const exampleTable = `<div class="table-scroll" role="region" aria-label="가상 예시 계산표" tabindex="0"><table><thead><tr><th scope="col">항목</th><th scope="col">후보 A</th><th scope="col">후보 B</th></tr></thead><tbody><tr><td>매입가</td><td>₩28,000,000</td><td>₩24,000,000</td></tr><tr><td>운송·정비·작업기·기타</td><td>₩1,900,000</td><td>₩6,400,000</td></tr><tr class="key"><td>구입 총액</td><td>₩29,900,000</td><td>₩30,400,000</td></tr><tr><td>연간 연료+정비+보험·보관</td><td>₩2,900,000</td><td>₩3,500,000</td></tr><tr><td>5년 운영비</td><td>₩14,500,000</td><td>₩17,500,000</td></tr><tr><td>5년 뒤 예상 처분가</td><td>−₩15,000,000</td><td>−₩11,000,000</td></tr><tr class="key"><td>5년 보유 총비용</td><td>₩29,400,000</td><td>₩36,900,000</td></tr><tr><td>연평균 비용</td><td>₩5,880,000</td><td>₩7,380,000</td></tr><tr><td>시간당 비용 (연 250시간)</td><td>₩23,520</td><td>₩29,520</td></tr></tbody></table></div>`;

const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large"><title>중고 트랙터 구입·보유 총비용 비교 계산기 | 농가 손익 계산기</title><meta name="description" content="중고 트랙터 두 후보의 매입가·운송·정비·작업기 비용에 보유 기간의 연료·정비·보험·이자와 예상 처분가를 더해 총 보유비용과 연평균·시간당 비용을 비교합니다."><link rel="canonical" href="${canonical}"><meta property="og:title" content="중고 트랙터 구입·보유 총비용 비교 계산기 | 농가 손익 계산기"><meta property="og:description" content="싼 매물이 정말 싼지, 5년 보유 총비용과 시간당 비용으로 비교합니다."><meta property="og:url" content="${canonical}"><meta property="og:type" content="website">${faviconLink}<style>${css}${sharedCss}</style>${schema}<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5877883031077615" crossorigin="anonymous"></script></head><body><header><a href="/"><strong>농가 손익 계산기</strong></a><nav aria-label="주요 메뉴"><a href="/">농가 손익</a><a href="/guides/">정산 가이드</a><a href="${path}" aria-current="page">트랙터 총비용</a><a href="/about/">소개</a></nav></header><main><nav class="crumb" aria-label="현재 위치"><a href="/">홈</a> › 트랙터 총비용</nav><section><p class="eyebrow">내가 받은 견적과 예상치를 직접 입력</p><h1>중고 트랙터 두 대의<br>구입·보유 총비용 비교</h1><p class="lead">매입가가 싼 매물이 몇 년 쓰고 나면 더 비쌀 수 있습니다. 운송·인수 정비·작업기까지 더한 구입 총액에, 쓰는 동안의 연료·정비·보험·이자를 더하고 되팔 값을 빼면 보유 총비용과 연평균·시간당 비용이 나옵니다. 이 도구는 매물·시세를 가져오지 않으며 입력값은 브라우저 안에서만 계산됩니다.</p>${metaBlock({ published, sources: sources.length })}</section><p class="fine">확인된 포함 비용이나 해당 없음만 0원으로 넣으세요. 빈칸은 ‘미확인’으로 남기며, 미확인 칸이 있으면 우열을 판단하지 않습니다.</p><form id="calculator" novalidate><label class="field">견적 기준일·출처 메모 (선택)<input id="quote-note" maxlength="180" placeholder="예: 10월 15일 받은 견적, 상하차 별도"></label><section class="step" aria-labelledby="buy-title"><h2 id="buy-title">① 살 때 드는 돈</h2><p>판매가격에 작업기·수리·탁송이 포함됐는지 먼저 확인하고, 포함된 비용은 다시 더하지 마세요.</p><div class="grid">${candidate("a", "A")}${candidate("b", "B")}</div></section><section class="step" aria-labelledby="own-title"><h2 id="own-title">② 쓰는 동안 드는 돈과 되팔 값 (선택)</h2><p>보유 기간을 넣으면 보유 총비용을 계산합니다. 연료비는 시간당 연료 사용량 × 연간 사용 시간 × 실제 기름값으로 어림하세요.</p><div class="common"><label class="field">보유 예정 기간 (년)<input id="years" type="number" min="0" max="40" step="any" inputmode="decimal" placeholder="예: 5"></label><label class="field">연간 사용 시간 (시간)<input id="hours" type="number" min="0" max="8760" step="any" inputmode="decimal" placeholder="예: 250"></label></div><div class="grid">${running("a", "A")}${running("b", "B")}</div></section><section class="step" aria-labelledby="rent-title"><h2 id="rent-title">③ 사지 않고 맡기거나 빌리면 (선택)</h2><p>같은 작업을 이웃에게 맡기거나 농기계 임대사업소에서 빌릴 때 1년에 드는 비용을 받은 견적으로 넣으면, 사는 쪽과 연간 비용을 비교합니다. 빌릴 때 내가 따로 내는 연료비·운반비도 더해 넣어야 사는 쪽(연료비 포함)과 같은 기준이 됩니다.</p><div class="common"><label class="field">맡기거나 빌리는 연간 비용 (원)<input id="rent" type="number" min="0" step="1" inputmode="numeric" placeholder="비교하지 않으면 비워두세요"></label></div></section><div class="actions"><button class="action primary" type="submit">계산하기</button><button class="action" id="load-example" type="button">가상 예시 넣어보기</button><button class="action" id="copy-result" type="button">입력·결과 복사</button><button class="action" id="print-result" type="button">입력·결과 인쇄</button></div></form><section class="result" id="result" aria-live="polite">두 후보의 견적을 입력하고 ‘계산하기’를 누르세요.</section><section class="panel" aria-labelledby="formula-title"><h2 id="formula-title">계산식</h2><ol class="formula"><li>구입 총액 = 매입가 + 운송·상하차 + 인수 직후 정비·소모품 + 별도 작업기 + 그 밖의 확정 비용</li><li>운영비 = (연간 연료비 + 연간 정비·수리비 + 연간 보험·보관·기타) × 보유 연수</li><li>보유 총비용 = 구입 총액 + 운영비 + 보유 기간 대출 이자 − 예상 처분가</li><li>연평균 비용 = 보유 총비용 ÷ 보유 연수, 시간당 비용 = 연평균 비용 ÷ 연간 사용 시간</li></ol><p class="fine">물가 상승, 큰 고장, 현금으로 샀을 때 잃는 예금 이자(기회비용)는 예측하지 않습니다. 넣고 싶다면 예상 금액을 해당 칸에 직접 더하세요. 결과는 입력한 금액의 산술 합계이며 시세나 감가 기준이 아닙니다.</p><p class="fine">연료비: 농어민이 농업에 쓰는 석유류는 부가가치세 등을 면제하는 면세유 제도가 있으며, 현행 조세특례제한법 제106조의2는 2026년 12월 31일 공급분까지 적용한다고 정하고 있습니다. 이후 연장 여부는 바뀔 수 있으니 실제로 넣는 기름값으로 계산하세요(<a href="https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A1%B0%EC%84%B8%ED%8A%B9%EB%A1%80%EC%A0%9C%ED%95%9C%EB%B2%95">국가법령정보센터 조세특례제한법</a>, 확인일 ${sourceChecked}). 중고 트랙터를 사거나 팔면 30일 안에 조합에 변동신고를 해야 면세유를 계속 받을 수 있습니다. 서류와 연료비 계산 예시는 <a href="/guides/used-tractor-tax-free-fuel/">중고 트랙터 면세유 신고와 연료비 계산</a>에 정리했습니다.</p></section><section class="panel" aria-labelledby="example-title"><h2 id="example-title">가상 예시: 2,800만 원 A와 2,400만 원 B</h2><p>아래 숫자는 계산 방법을 보여주려는 가정이며 실제 견적·시세가 아닙니다. ‘가상 예시 넣어보기’를 누르면 같은 숫자가 입력됩니다.</p>${exampleTable}<p>매입가는 B가 400만 원 싸지만, 인수 정비 300만 원과 작업기 250만 원을 더하면 구입 총액이 오히려 50만 원 비쌉니다. 5년 동안 연료·정비가 더 들고 되팔 값도 400만 원 낮다고 보면, 보유 총비용은 A가 750만 원 적습니다. 같은 작업을 맡기는 데 연 600만 원이 든다면 A는 사는 편이 연 12만 원 적게 들고, B는 맡기는 편이 연 138만 원 적게 듭니다.</p></section><section class="panel" aria-labelledby="check-title"><h2 id="check-title">계산 전후에 확인할 것</h2><ol><li><strong>가격 범위:</strong> 매입가에 포함된 작업기·수리·탁송을 판매자에게 먼저 확인하고 포함 비용을 다시 더하지 않습니다.</li><li><strong>실제 비용:</strong> 운송 견적의 상하차, 바로 필요한 수리의 부품·공임, 별도 작업기의 가격을 후보별로 적습니다. 모르는 비용은 0원으로 확정하지 말고 빈칸으로 두세요.</li><li><strong>현장 확인:</strong> 총액이 낮아도 작업기 호환, 명판, 사용시간·정비 증빙, 누유·유압·PTO 상태를 현장에서 확인해야 합니다. 이 계산은 장비 상태나 안전을 평가하지 않습니다.</li></ol><p class="warning">등록·보험·세금은 실제 적용 여부와 견적이 확인된 경우에만 넣으세요. 선입금 요구나 계좌 변경 요청이 있으면 거래를 멈추고 확인하세요.</p><p class="fine">농기계 사용 전 점검은 <a href="https://farmer.rda.go.kr/farmAttach/healthSafety/leaflet/243945_MF_ATTACH_01.pdf">농촌진흥청 농작업 안전 자가점검표(PDF)</a>를 참고하세요(확인일 ${sourceChecked}).</p></section><section class="panel no-print" aria-labelledby="next-title"><h2 id="next-title">다음 단계</h2><ul class="links"><li><a href="https://boribay.com/?category=MACHINERY&amp;${utm}">보리장터 중고 농기계 매물<small>같은 지역의 비슷한 매물과 조건 비교</small></a></li><li><a href="https://boribay.com/?category=TRANSPORT&amp;${utm}">보리장터 농기계 탁송 업체<small>운송·상하차 견적 받기</small></a></li><li><a href="https://boribay.com/guides/used-tractor-buying-checklist?utm_source=reportools.com&amp;utm_medium=owned_referral&amp;utm_campaign=tractor_cost&amp;utm_content=field_check">중고 트랙터 현장 점검 항목<small>명판·사용시간·누유·PTO</small></a></li><li><a href="https://boribay.com/guides/used-tractor-price-comparison-guide?utm_source=reportools.com&amp;utm_medium=owned_referral&amp;utm_campaign=tractor_cost&amp;utm_content=price_context">동일 조건 가격 비교법<small>연식·마력·작업기를 맞춰 비교</small></a></li><li><a href="https://tripmarking.com/agri/quote-compare/?${utm}">농기계 탁송 견적 비교<small>받은 탁송 견적의 항목 맞추기</small></a></li><li><a href="https://megapureunasset.kr/?${utm}">농기계 자산 수첩<small>인수 상태·정비 이력·보험 기록</small></a></li></ul><p class="fine">보리장터, 농기계 탁송 견적 비교, 농기계 자산 수첩은 이 계산기와 같은 운영자 제이 미디어가 운영합니다.</p></section>${limitsSection(limits)}${sourcesSection(sources, "가상 예시의 매입가·운영비·처분가는 실제 견적·시세가 아닌 설명용 가정입니다.")}<section class="panel" aria-labelledby="about-title"><h2 id="about-title">제작 책임과 수정 기록</h2><p>제작·수정 책임: 농가 손익 계산기 운영자 제이 미디어(J MEDIA). 계산식과 가상 예시의 숫자는 배포 전에 자동 검사로 서로 맞는지 확인합니다.</p><p>2026-10-26: 예상 처분가가 구입 총액보다 크면 확인 문구를 띄우고, 매입가 누락 등 입력 오류 때 이전 결과 대신 오류 안내를 보여주도록 고쳤습니다. 같은 날 보유 기간의 연료·정비·보험·이자·처분가와 연평균·시간당 비용, 맡기거나 빌리는 비용과의 비교, 가상 예시를 추가하고 출처와 범위와 한계를 정리했습니다. 2026-10-15: 미확인 비용과 확인된 0원을 구분하고 복사·인쇄를 추가했습니다. 오류 제보는 <a href="/contact/">문의</a>, 전체 기록은 <a href="/corrections/">정정·수정 기록</a>에 있습니다.</p></section></main>${siteFooter}<script>${script}</script></body></html>`;

export const tractorCostUrls = [path];
export const tractorCostLastModified = { [path]: updated };
export const tractorCostPages = { [path]: html };
