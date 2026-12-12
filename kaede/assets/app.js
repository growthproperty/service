/* ===== 共通：データ保管（モックなのでブラウザのlocalStorageに保存） ===== */
const KEY = "kaede_portal_v1";

const Store = {
  load(){
    let d = null;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch(e){}
    const SEED = window.KAEDE_SEED;
    if(!SEED){ return (d && d.properties) ? d : {companies:[],properties:[],requests:[]}; }
    if(!d || !d.properties || (d.version||0) < (SEED.version||0)){
      d = JSON.parse(JSON.stringify(SEED)); this.save(d);
    }
    return d;
  },
  save(d){ localStorage.setItem(KEY, JSON.stringify(d)); },
  reset(){ localStorage.removeItem(KEY); localStorage.removeItem("kaede_user"); },
  companies(){ return this.load().companies; },
  company(id){ return this.companies().find(c=>c.id===id) || {name:"—"}; },
  all(){ return this.load().properties; },
  published(){ return this.all().filter(p=>p.status==="published"); },
  byCompany(cid){ return this.all().filter(p=>p.companyId===cid); },
  get(id){ return this.all().find(p=>p.id===id); },
  upsert(p){
    const d = this.load();
    const i = d.properties.findIndex(x=>x.id===p.id);
    if(i>=0) d.properties[i] = p; else d.properties.unshift(p);
    this.save(d);
  },
  remove(id){ const d=this.load(); d.properties = d.properties.filter(p=>p.id!==id); this.save(d); },
  setStatus(id,s){ const p=this.get(id); if(p){ p.status=s; p.updated=today(); this.upsert(p); } },
  newId(){
    const n = this.all().map(p=>parseInt((p.id||"").replace(/\D/g,""),10)).filter(x=>!isNaN(x));
    return "P-" + String((n.length?Math.max(...n):0)+1).padStart(4,"0");
  },
  requests(){ return this.load().requests || []; },
  addRequest(r){ const d=this.load(); d.requests = d.requests||[]; d.requests.unshift(r); this.save(d); },
  setRequestStatus(id,s){ const d=this.load(); const r=(d.requests||[]).find(x=>x.id===id); if(r){ r.status=s; this.save(d);} }
};

/* ===== ログイン状態 ===== */
const Auth = {
  user(){ try{ return JSON.parse(localStorage.getItem("kaede_user")); }catch(e){ return null; } },
  login(loginId, pass){
    const c = Store.companies().find(c=>c.login===loginId && c.pass===pass);
    if(c){ localStorage.setItem("kaede_user", JSON.stringify({id:c.id,name:c.name,type:c.type})); return c; }
    return null;
  },
  logout(){ localStorage.removeItem("kaede_user"); },
  require(){ const u=this.user(); if(!u){ location.href="login.html"; } return u; }
};

/* ===== 小物 ===== */
const yen = n => (n==null||n==="") ? "—" : "¥" + Number(n).toLocaleString();
const today = () => new Date().toISOString().slice(0,10);
const esc = s => String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const qs = k => new URLSearchParams(location.search).get(k);
const STATUS_LABEL = { published:"公開中", pending:"承認待ち", draft:"下書き", closed:"募集終了" };
function toast(msg){
  let t = document.getElementById("toast");
  if(!t){ t=document.createElement("div"); t.id="toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("on");
  clearTimeout(t._t); t._t = setTimeout(()=>t.classList.remove("on"), 2200);
}
const TAG_ICON = {"段差なし":"flat","エレベーター":"elevator","手すり":"rail","浴室乾燥":"shield"};
function tagIco(n){ return n ? `<svg class="ic"><use href="#ic-${n}"></use></svg>` : ""; }
function badge(s){ return `<span class="badge ${s}">${STATUS_LABEL[s]||s}</span>`; }

/* ===== 公開側：物件一覧 ===== */
function initList(){
  const F = {
    city:  document.getElementById("f-city"),
    rent:  document.getElementById("f-rent"),
    layout:document.getElementById("f-layout"),
    walk:  document.getElementById("f-walk"),
    sort:  document.getElementById("f-sort")
  };
  const chips = [...document.querySelectorAll(".chip input")];
  const rows = Store.published();

  // エリアの選択肢
  [...new Set(rows.map(r=>r.city))].sort().forEach(c=>{
    F.city.insertAdjacentHTML("beforeend", `<option value="${esc(c)}">${esc(c)}</option>`);
  });

  function layoutRank(l){ const m=(l||"").match(/^(\d+)/); return m?parseInt(m[1],10):1; }

  function apply(){
    let list = rows.slice();
    if(F.city.value)   list = list.filter(r=>r.city===F.city.value);
    if(F.rent.value)   list = list.filter(r=>r.rent <= +F.rent.value);
    if(F.layout.value) list = list.filter(r=>layoutRank(r.layout) >= +F.layout.value && (F.layout.value!=="1" || layoutRank(r.layout)===1));
    if(F.walk.value)   list = list.filter(r=>(r.walk||99) <= +F.walk.value);
    chips.filter(c=>c.checked).forEach(c=>{
      const k = c.dataset.k;
      if(k==="elderly") list = list.filter(r=>r.elderly==="可");
      if(k==="watch")   list = list.filter(r=>r.watch);
      if(k==="noguar")  list = list.filter(r=>/連帯保証人なし|不要/.test(r.guarantor||""));
      if(k==="flat")    list = list.filter(r=>(r.barrier||[]).includes("段差なし"));
      if(k==="ev")      list = list.filter(r=>(r.barrier||[]).includes("エレベーター"));
    });
    const s = F.sort.value;
    if(s==="rent-asc")  list.sort((a,b)=>a.rent-b.rent);
    if(s==="rent-desc") list.sort((a,b)=>b.rent-a.rent);
    if(s==="new")       list.sort((a,b)=>(b.updated||"").localeCompare(a.updated||""));

    document.getElementById("count").textContent = list.length;
    current = list; shown = PAGE; draw();
  }
  const PAGE = 24; let current = [], shown = PAGE;
  function draw(){
    document.getElementById("cards").innerHTML = current.length
      ? current.slice(0, shown).map(card).join("")
      : `<div class="empty">条件に合うお部屋が見つかりませんでした。<br>条件を広げてお試しください。</div>`;
    const wrap = document.getElementById("more-wrap");
    if(!wrap) return;
    const rest = current.length - shown;
    wrap.innerHTML = rest > 0
      ? `<button class="btn-ghost" type="button" id="more-btn">さらに表示する（残り${rest}件）</button>`
      : (current.length > PAGE ? `<p class="more-end">${current.length}件すべてを表示しました</p>` : "");
    const b = document.getElementById("more-btn");
    if(b) b.onclick = () => { shown += PAGE; draw(); };
  }
  function card(r){
    const img = (r.images&&r.images[0])
      ? `<img src="${r.images[0]}" alt="">`
      : `<div class="noimg"><svg class="ic" style="width:40px;height:40px"><use href="#ic-house"></use></svg>写真は準備中です</div>`;
    const tags = [];
    if(r.elderly==="可") tags.push(`<span class="tag g">${tagIco("elder")}高齢の方 相談可</span>`);
    if(r.elderly==="要相談") tags.push(`<span class="tag">年齢 要相談</span>`);
    if(r.watch) tags.push(`<span class="tag">${tagIco("shield")}見守り付き</span>`);
    (r.barrier||[]).forEach(b=>tags.push(`<span class="tag">${tagIco(TAG_ICON[b])}${esc(b)}</span>`));
    if(/連帯保証人なし/.test(r.guarantor||"")) tags.push(`<span class="tag g">保証人なし相談可</span>`);
    return `<a class="card" href="property.html?id=${encodeURIComponent(r.id)}">
      <div class="ph">${img}</div>
      <div class="body">
        <h3>${esc(r.building)}　${esc(r.room)}</h3>
        <div class="addr">${esc(r.address)}</div>
        <div class="rent">${yen(r.rent)}<small>／月（管理費 ${yen(r.admin_fee)}）</small></div>
        <div class="spec">${esc(r.layout)}・${r.area}㎡・${esc((r.stations||[])[0]||"")}</div>
        <div class="tags">${tags.join("")}</div>
        <div class="by">登録：${esc(Store.company(r.companyId).name)}　／　更新 ${esc(r.updated)}</div>
      </div></a>`;
  }
  [F.city,F.rent,F.layout,F.walk,F.sort].forEach(e=>e.addEventListener("change",apply));
  chips.forEach(c=>c.addEventListener("change",()=>{ c.closest(".chip").classList.toggle("on",c.checked); apply(); }));
  document.getElementById("f-reset").addEventListener("click",()=>{
    [F.city,F.rent,F.layout,F.walk].forEach(e=>e.value="");
    F.sort.value="new";
    chips.forEach(c=>{ c.checked=false; c.closest(".chip").classList.remove("on"); });
    apply();
  });
  document.getElementById("total").textContent = rows.length;
  apply();
}

/* ===== 公開側：物件詳細 ===== */
function initDetail(){
  const r = Store.get(qs("id"));
  const root = document.getElementById("detail");
  if(!r){ root.innerHTML = `<div class="empty">お探しの物件は見つかりませんでした。<br><a href="index.html" style="color:var(--maple);text-decoration:underline">物件一覧へ戻る</a></div>`; return; }
  document.title = `${r.building} ${r.room}｜すまいポータル`;
  const imgs = r.images||[];
  const main = imgs.length
    ? `<img id="mainimg" src="${imgs[0]}" alt="">`
    : `<span>写真は準備中です</span>`;
  const thumbs = imgs.map((s,i)=>`<img src="${s}" class="${i?"":"on"}" onclick="document.getElementById('mainimg').src=this.src;[...this.parentNode.children].forEach(x=>x.classList.remove('on'));this.classList.add('on')">`).join("");
  const tags = [];
  if(r.elderly==="可") tags.push(`<span class="tag g">${tagIco("elder")}高齢の方 相談可</span>`);
  if(r.watch) tags.push(`<span class="tag">${tagIco("shield")}見守りサービス付き</span>`);
  (r.barrier||[]).forEach(b=>tags.push(`<span class="tag">${tagIco(TAG_ICON[b])}${esc(b)}</span>`));

  root.innerHTML = `
    <div class="gallery">
      <div class="main">${main}</div>
      <div class="thumbs">${thumbs}</div>
      <table class="spec">
        <tr><th>間取り</th><td>${esc(r.layout)}</td></tr>
        <tr><th>専有面積</th><td>${r.area} ㎡</td></tr>
        <tr><th>所在階 / 構造</th><td>${esc(r.floor)}　${esc(r.structure)}</td></tr>
        <tr><th>築年月</th><td>${esc(r.built)}</td></tr>
        <tr><th>最寄駅</th><td>${(r.stations||[]).map(esc).join("<br>")}</td></tr>
        <tr><th>敷金 / 礼金</th><td>${esc(r.deposit)} / ${esc(r.key_money)}</td></tr>
        <tr><th>入居可能時期</th><td>${esc(r.move_in)}</td></tr>
        <tr><th>高齢の方の入居</th><td>${esc(r.elderly)}</td></tr>
        <tr><th>見守りサービス</th><td>${r.watch?"あり":"なし"}</td></tr>
        <tr><th>設備・バリアフリー</th><td>${(r.barrier||[]).map(esc).join("／")||"—"}</td></tr>
        <tr><th>連帯保証人</th><td>${esc(r.guarantor)}</td></tr>
        <tr><th>備考</th><td>${esc(r.note)||"—"}</td></tr>
        <tr><th>情報提供</th><td>${esc(Store.company(r.companyId).name)}</td></tr>
        <tr><th>情報更新日</th><td>${esc(r.updated)}</td></tr>
      </table>
    </div>
    <div>
      <div class="dtitle">
        <h1>${esc(r.building)}　${esc(r.room)}</h1>
        <div class="addr">${esc(r.address)}</div>
        <div class="tags" style="margin-top:10px">${tags.join("")}</div>
      </div>
      <div class="dprice">
        <div class="big">${yen(r.rent)}<small> ／月</small></div>
        <div class="sub">管理費・共益費 ${yen(r.admin_fee)}／月</div>
        <div class="sub">敷金 ${esc(r.deposit)}　礼金 ${esc(r.key_money)}</div>
      </div>
      <div class="cta">
        <p>このお部屋について、「すまい相談窓口かえで」の相談員がお話をうかがいます。<br>ご本人・ご家族・ケアマネジャーさま、どなたからでも。</p>
        <a class="btn" href="#" onclick="toast('モックのため送信は行いません');return false;">このお部屋を相談する</a>
        <p style="margin-top:10px;font-size:12.5px">お電話：03-0000-0000（平日 9:00〜17:00）</p>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:14px">
        掲載内容は情報提供会社から提供されたものです。最新の募集状況は相談時にご確認ください。
      </p>
      <p style="margin-top:18px"><a href="index.html" style="color:var(--maple);text-decoration:underline">← 物件一覧へ戻る</a></p>
    </div>`;
}

/* ===== ヘッダーのログイン表示を切り替え ===== */
function initHeader(){
  const u = Auth.user();
  const el = document.getElementById("hdr-login");
  if(!el) return;
  if(u){
    el.outerHTML = `<a class="btn-login" href="${u.type==="事務局"?"office.html":"admin.html"}">管理画面（${esc(u.name)}）</a>`;
  }
}
