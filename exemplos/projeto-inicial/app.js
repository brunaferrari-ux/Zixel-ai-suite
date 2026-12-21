/* ===== Projeto inicial · Zixel AI Suite =====
   Casca comum a todos os produtos: header, menu lateral, cabeçalho de página e grade.
   Para começar um projeto: troque o CONFIG abaixo e crie as páginas em PAGES.
   Use só componentes e tokens do DS. Nada daqui é específico de um produto. */
const CONFIG={
  product:"zetti",                 // vyzio, taxz, geniuz, zalia, bit ou zetti (troca logo e cores)
  productName:"Zetti",
  style:"futuristic",              // futuristic, modern ou clean
  nav:[["painel","Painel"],["lista","Lista"],["formulario","Formulário"]],   // navegação do topo
  user:{name:"Nome Sobrenome",initials:"NS",email:"nome@empresa.com.br"},
  context:null                     // opcional: seletor no header (ex.: lojas). null esconde.
};
const PRODUCTS={[CONFIG.product]:CONFIG.productName};
const STYLES=[["futuristic","Futurista"],["modern","Moderno"],["clean","Clean"]];
const STORES=CONFIG.context?CONFIG.context.options:[];
const root=document.documentElement;
const S={product:CONFIG.product,style:CONFIG.style,mode:"light",menu:window.innerWidth<=1180,store:CONFIG.context?CONFIG.context.options[0]:"",user:CONFIG.user};
const I=(n,cls="")=>{const x=ICONS[n]; if(!x) return ""; return `<span class="icon ${cls}" aria-hidden="true"><svg viewBox="${x.vb}">${x.d.map(d=>`<path d="${d}"/>`).join("")}</svg></span>`;};
const Z=()=>I("zalia","icon--zalia");
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const SEC=()=>S.style==="futuristic"?"button--glass":"button--secondary";
const btn=(label,o={})=>{const kind=o.kind||"secondary"; const cls=kind==="secondary"?SEC():"button--"+kind;
  return `<button type="button" class="button ${cls} ${o.cls||""}" ${kind==="secondary"?"data-swap":""} ${o.attrs||""}>${o.icon?I(o.icon,o.icon==="zalia"?"icon--zalia":""):""}<span class="button__label">${label}</span></button>`;};
const ibtn=(icon,label,o={})=>{const kind=o.kind||"secondary"; const cls=kind==="secondary"?SEC():"button--"+kind;
  return `<button type="button" class="button ${cls} icon-button ${o.cls||""}" ${kind==="secondary"?"data-swap":""} aria-label="${label}" title="${label}" ${o.attrs||""}>${I(icon,icon==="zalia"?"icon--zalia":"")}</button>`;};
const acts=list=>`<span class="card-actions">${list.map(a=>a==="|"?`<i class="card-actions__divider"></i>`:`<button type="button" class="card-actions__action" aria-label="${a[1]}" title="${a[1]}" ${a[2]||""}>${I(a[0],a[0]==="zalia"?"icon--zalia":"")}</button>`).join("")}</span>`;
const logo=()=>{const L=BRAND.logo[S.product]; return `<img class="lg-light" src="${L.light}" alt="${PRODUCTS[S.product]} by Zetti"><img class="lg-dark" src="${L.dark}" alt="" aria-hidden="true">`;};
function applyTheme(){
  [root,document.getElementById("appBg"),document.getElementById("mscreen"),document.getElementById("loginBg")].filter(Boolean).forEach(el=>{el.dataset.product=S.product; el.dataset.style=S.style; el.dataset.mode=S.mode;});
  root.style.colorScheme=S.mode;
  document.querySelectorAll("[data-swap]").forEach(b=>{b.classList.toggle("button--glass",S.style==="futuristic"); b.classList.toggle("button--secondary",S.style!=="futuristic");});
  document.querySelectorAll("[data-mode-icon]").forEach(b=>{b.innerHTML=I(S.mode==="dark"?"dark_mode":"sun"); const l=S.mode==="dark"?"Usar modo claro":"Usar modo escuro"; b.setAttribute("aria-label",l); b.title=l;});
  document.querySelectorAll("[data-theme-toggle]").forEach(t=>t.checked=S.mode==="dark");
  document.querySelectorAll("[data-style-choice]").forEach(b=>b.setAttribute("aria-checked",b.dataset.value===S.style));
  try{localStorage.setItem("zixel-starter",JSON.stringify({style:S.style,mode:S.mode,product:S.product}))}catch(e){}
}
(function(){ let saved=false; try{const s=JSON.parse(localStorage.getItem("zixel-starter")||"{}"); if(STYLES.some(x=>x[0]===s.style)) S.style=s.style; if(s.product&&BRAND.logo[s.product]) S.product=s.product; if(s.mode){S.mode=s.mode; saved=true;}}catch(e){}
  if(!saved){ const vt=root.getAttribute("data-theme"); if(vt==="dark"||vt==="light") S.mode=vt; else if(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches) S.mode="dark"; } })();
function setStyle(st){ S.style=st; applyTheme(); toast("Estilo "+STYLES.find(s=>s[0]===st)[1]); }
function setMode(m){ S.mode=m; applyTheme(); toast(m==="dark"?"Modo escuro":"Modo claro"); }

/* ---------- aviso (Toast) ---------- */
function toast(t){ const el=document.getElementById("toast");
  el.innerHTML=`<div class="toast surface" role="status"><div class="toast__content"><span class="toast__status-icon" style="color:var(--content-feedback-success)">${I("check_circle")}</span><div class="toast__texts"><div class="toast__title">${t}</div></div></div></div>`;
  el.classList.add("is-visible"); clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove("is-visible"),1800); }

/* ---------- barra superior ---------- */
function userMenuPanel(view){
  if(view==="stores") return `<button type="button" class="user-menu__back" data-um="back">${I("chevron_left")}Escolher loja</button><div class="user-menu__separator"><hr class="user-menu__divider"></div>
   ${STORES.map(s=>`<button type="button" class="option-list__option" role="menuitemradio" aria-checked="${s===S.store}" data-um-store="${s}">${I("storefront")}<span class="user-menu__label">${s}</span>${s===S.store?I("check"):""}</button>`).join("")}`;
  return `<div class="user-menu__header"><span class="avatar avatar--40">${S.user.initials}</span><div class="user-menu__texts"><span class="user-menu__name">${S.user.name}</span><span class="user-menu__email">${S.user.email}</span></div></div>
   <div class="user-menu__separator"><hr class="user-menu__divider"></div>
   <button type="button" class="option-list__option" role="menuitem" data-um="stores">${I("storefront")}<span class="user-menu__label">Loja</span><span class="user-menu__store">${S.store}</span></button>
   <button type="button" class="option-list__option" role="menuitem" data-um="perfil">${I("person")}<span class="user-menu__label">Meu perfil</span></button>
   <button type="button" class="option-list__option" role="menuitem" data-um="configuracoes">${I("settings")}<span class="user-menu__label">Configurações</span></button>
   <div class="option-list__option user-menu__theme" role="menuitem" data-um="theme" tabindex="-1">${I("dark_mode")}<span class="user-menu__label">Tema escuro</span><label class="toggle"><input type="checkbox" role="switch" data-theme-toggle aria-label="Tema escuro" ${S.mode==="dark"?"checked":""}><span class="toggle__track"></span></label></div>
   <button type="button" class="option-list__option" role="menuitem" data-um="ajuda">${I("help")}<span class="user-menu__label">Ajuda</span></button>
   <div class="user-menu__separator"><hr class="user-menu__divider"></div>
   <button type="button" class="option-list__option" role="menuitem" data-um="sair">${I("logout")}<span class="user-menu__label">Sair</span></button>`; }
function userMenu(){ return `<div class="user-menu" id="userMenu"><button type="button" class="user-menu__trigger" aria-expanded="false" aria-haspopup="menu" aria-controls="userMenuPanel" aria-label="Conta de ${S.user.name}"><span class="avatar avatar--32">${S.user.initials}</span>${I("keyboard_arrow_down","user-menu__chevron")}</button>
  <div class="user-menu__panel" id="userMenuPanel" role="menu" aria-label="Conta" hidden>${userMenuPanel()}</div></div>`; }

/* ---------- campos com lista (Dropdown, Date Picker, Icon Dropdown) ---------- */
function closeDropdowns(except){ document.querySelectorAll("[data-dropdown].is-open").forEach(d=>{ if(d!==except){ d.classList.remove("is-open"); const t=d.querySelector("[aria-expanded]"); if(t) t.setAttribute("aria-expanded","false"); } }); }
function bindDropdowns(scope){ scope.querySelectorAll("[data-dropdown]").forEach(dd=>{ const trig=dd.querySelector("[aria-haspopup]");
  trig.onclick=e=>{ e.stopPropagation(); const open=!dd.classList.contains("is-open"); closeDropdowns(dd); closeUserMenu(); dd.classList.toggle("is-open",open); trig.setAttribute("aria-expanded",open); if(open){ const sel=dd.querySelector('[aria-selected="true"]')||dd.querySelector(".option-list__option"); sel&&sel.focus(); } };
  dd.querySelectorAll(".option-list__option").forEach(o=>o.onclick=e=>{ e.stopPropagation(); const id=dd.dataset.dropdown, v=o.dataset.value||o.dataset.tab;
    dd.querySelectorAll(".option-list__option").forEach(x=>{ x.setAttribute("aria-selected",x===o); const c=x.querySelector(".option-list__check"); if(c) c.remove(); }); o.insertAdjacentHTML("beforeend",I("check","option-list__check"));
    const val=dd.querySelector(".field__value"); if(val&&v) val.textContent=v;
    dd.classList.remove("is-open"); trig.setAttribute("aria-expanded","false"); trig.focus();
    if(id==="store"||id==="store-default"){ setStore(v); }
    if(id==="product"){ const p=PRODUCT_ORDER.find(k=>PRODUCTS[k]===v); setProduct(p); }
    if(id==="views"){ const t=[...document.querySelectorAll(".group-tabs__tab")].find(x=>x.title===v); t&&t.click(); }
    if(id==="period") toast("Período: "+v); });
  dd.addEventListener("keydown",e=>{ if(!dd.classList.contains("is-open")) return; const opts=[...dd.querySelectorAll(".option-list__option")]; const i=opts.indexOf(document.activeElement);
    if(e.key==="ArrowDown"){ e.preventDefault(); (opts[i+1]||opts[0]).focus(); } if(e.key==="ArrowUp"){ e.preventDefault(); (opts[i-1]||opts[opts.length-1]).focus(); }
    if(e.key==="Escape"){ e.preventDefault(); closeDropdowns(); trig.focus(); } }); }); }
function setStore(v){ if(!v||v===S.store) return; S.store=v; document.querySelectorAll(".app-header__store .field__value").forEach(x=>x.textContent=v); const t=document.querySelector(".app-header__store .field__container"); if(t) t.setAttribute("aria-label","Loja: "+v); toast("Vendo: "+v); }
function setProduct(p){ if(!p||p===S.product) return; S.product=p; applyTheme(); route(); toast(PRODUCTS[p]); }

/* ---------- menu do usuário (navegável) ---------- */
function closeUserMenu(){ const um=document.getElementById("userMenu"); if(!um||!um.classList.contains("is-open")) return; um.classList.remove("is-open"); um.querySelector(".user-menu__trigger").setAttribute("aria-expanded","false"); um.querySelector(".user-menu__panel").hidden=true; }
function bindUserMenu(){ const um=document.getElementById("userMenu"); if(!um) return; const trig=um.querySelector(".user-menu__trigger"), panel=um.querySelector(".user-menu__panel");
  const items=()=>[...panel.querySelectorAll('[role^="menuitem"],.user-menu__back')];
  const draw=view=>{ panel.innerHTML=userMenuPanel(view); wire(); const f=items()[0]; f&&f.focus(); };
  const open=()=>{ closeDropdowns(); panel.innerHTML=userMenuPanel(); wire(); um.classList.add("is-open"); panel.hidden=false; trig.setAttribute("aria-expanded","true"); const f=items()[0]; f&&f.focus(); };
  trig.onclick=e=>{ e.stopPropagation(); um.classList.contains("is-open")?closeUserMenu():open(); };
  trig.onkeydown=e=>{ if(e.key==="ArrowDown"){ e.preventDefault(); open(); } };
  function wire(){
    panel.querySelectorAll("[data-um]").forEach(it=>{ const a=it.dataset.um;
      it.onclick=e=>{ e.stopPropagation(); if(a==="theme"){ if(e.target.closest(".toggle")) return; setMode(S.mode==="dark"?"light":"dark"); return; }
        if(a==="stores") return draw("stores"); if(a==="back") return draw();
        closeUserMenu(); toast(a==="sair"?"Você saiu da conta":"Abrir: "+it.textContent.trim()); }; });
    panel.querySelectorAll("[data-um-store]").forEach(it=>it.onclick=e=>{ e.stopPropagation(); setStore(it.dataset.umStore); draw(); });
    const tg=panel.querySelector("[data-theme-toggle]"); if(tg){ tg.onclick=e=>e.stopPropagation(); tg.onchange=()=>setMode(tg.checked?"dark":"light"); } }
  panel.onclick=e=>e.stopPropagation();
  panel.onkeydown=e=>{ const list=items(), i=list.indexOf(document.activeElement.closest('[role^="menuitem"],.user-menu__back')||document.activeElement);
    if(e.key==="ArrowDown"){ e.preventDefault(); (list[i+1]||list[0]).focus(); }
    if(e.key==="ArrowUp"){ e.preventDefault(); (list[i-1]||list[list.length-1]).focus(); }
    if(e.key==="Escape"){ e.preventDefault(); closeUserMenu(); trig.focus(); }
    if((e.key==="Enter"||e.key===" ")&&document.activeElement.dataset.um==="theme"){ e.preventDefault(); setMode(S.mode==="dark"?"light":"dark"); }
    if(e.key==="Tab") closeUserMenu(); }; }
document.addEventListener("click",()=>{ closeUserMenu(); closeDropdowns(); });

/* ---------- header ---------- */
function storeDropdown(){ if(!CONFIG.context) return ""; return `<div class="dropdown field app-header__store" data-dropdown="store"><button type="button" class="field__container" aria-haspopup="listbox" aria-expanded="false" aria-label="${CONFIG.context.label}: ${S.store}">${I(CONFIG.context.icon)}<span class="field__value">${S.store}</span>${I("keyboard_arrow_down","field__chevron")}</button>
  <div class="option-list" role="listbox" aria-label="${CONFIG.context.label}">${STORES.map(s=>`<button type="button" class="option-list__option" role="option" data-value="${s}" aria-selected="${s===S.store}">${s}${s===S.store?I("check","option-list__check"):""}</button>`).join("")}</div></div>`; }
function setStore(v){ S.store=v; toast(v); }
function header(active){
  return `<header class="app-header">
  <a class="app-header__logo" href="#${CONFIG.nav[0][0]}" aria-label="${CONFIG.productName}, ir para o início">${logo()}</a>
  <nav class="top-navigation surface" aria-label="Principal">${CONFIG.nav.map(([k,l])=>`<button type="button" class="top-navigation__item ${active===k?"is-active":""}" data-go="${k}" ${active===k?'aria-current="page"':""}>${l}</button>`).join("")}</nav>
  <div class="app-header__actions">${storeDropdown()}${ibtn("palette","Mudar estilo visual",{attrs:'data-act="style"'})}${ibtn(S.mode==="dark"?"dark_mode":"sun",S.mode==="dark"?"Usar modo claro":"Usar modo escuro",{attrs:'data-act="mode" data-mode-icon'})}${userMenu()}</div>
  </header>`; }

/* ---------- menu lateral ---------- */
const MENU={btn:"Novo item",groups:[["Grupo",["Item ativo","Item","Item"]],["Outro grupo",["Item","Item"]]]};
function sideMenu(){
  if(S.menu) return `<div class="app-side is-collapsed" id="side"><button type="button" class="side-menu is-collapsed" data-act="menu" aria-label="Expandir menu" title="Expandir menu">${I("menu")}</button></div>`;
  return `<div class="app-side" id="side"><nav class="side-menu surface" aria-label="Menu lateral">
   <button type="button" class="button button--primary" style="width:100%">${I("add")}<span class="button__label">${MENU.btn}</span></button>
   ${MENU.groups.map(([t,items],g)=>`<div class="side-menu__group"><span class="side-menu__group-title">${t}</span>${items.map((l,i)=>`<button type="button" class="menu-item ${g===0&&i===0?"is-active":""}" ${g===0&&i===0?'aria-current="page"':""}><span class="menu-item__label">${l}</span></button>`).join("")}</div>`).join("")}
   <hr class="side-menu__divider"><button type="button" class="menu-item side-menu__collapse" data-act="menu">${I("back")}Recolher menu</button>
  </nav></div>`; }

/* ---------- moldura de página: toda página usa esta função ---------- */
function page(key,{title,subtitle,actions=""},content){
  return `${header(key)}<div class="app-body">${sideMenu()}
  <main class="app-main"><div class="app-main__inner">
   <div class="page-header"><div class="page-header__texts"><h1 class="page-title">${title}</h1>${subtitle?`<p class="page-subtitle">${subtitle}</p>`:""}</div>${actions?`<div class="page-header__actions">${actions}</div>`:""}</div>
   ${content}
  </div></main></div>`; }
const more=l=>acts([["more_horiz",l,'aria-haspopup="menu"']]);

/* ---------- PAGES: três modelos de página ---------- */
function painel(){
  const kpi=(t,v,d,pos)=>`<section class="kpi-card surface module" style="--span:3"><div class="kpi-card__header"><span class="kpi-card__label">${t}</span>${more("Mais ações")}</div><span class="kpi-card__value">${v}</span><div class="kpi-card__variation"><span class="status-tag status-tag--${pos?"success":"error"}">${I(pos?"trending_up":"trending_down")}${d}</span><span class="kpi-card__comparison">vs. período anterior</span></div></section>`;
  const card=(span,t,s)=>`<section class="card surface module" style="--span:${span}"><div class="card__header"><div class="card__texts"><h5 class="card__title">${t}</h5><p class="card__description">${s}</p></div><div class="module__header-actions">${more("Mais ações")}</div></div>
    <div class="empty-state">${I("dashboard","empty-state__icon")}<h3 class="empty-state__title">Conteúdo do card</h3><p class="empty-state__description">Gráfico, lista ou texto, sempre com componentes do DS.</p></div></section>`;
  return page("painel",{title:"Painel",subtitle:"Modelo de página com indicadores e cards",actions:btn("Ação secundária")+`<button type="button" class="button button--primary">${I("add")}<span class="button__label">Ação principal</span></button>`},
   `<div class="module-grid">${kpi("Indicador","R$ 2,48 mi","+8,2%",1)}${kpi("Indicador","87,4","+3,1%",1)}${kpi("Indicador","31,6%","−0,4 p.p.",0)}${kpi("Indicador","28.412","+5,7%",1)}
    ${card(7,"Título do card","Descrição curta")}${card(5,"Título do card","Descrição curta")}</div>`); }
function lista(){
  const rows=[["Registro A","Categoria 1","12/11/2026","Ativo",1],["Registro B","Categoria 2","11/11/2026","Ativo",1],["Registro C","Categoria 1","10/11/2026","Pendente",0],["Registro D","Categoria 3","09/11/2026","Ativo",1],["Registro E","Categoria 2","08/11/2026","Pendente",0]];
  const th=(l,n)=>`<th class="table__header-cell ${n?"table__header-cell--number":""}">${l} ${I("swap_vert","table__sort")}</th>`;
  return page("lista",{title:"Lista",subtitle:"Modelo de página com tabela, filtros e paginação",actions:btn("Baixar",{icon:"download"})+`<button type="button" class="button button--primary">${I("add")}<span class="button__label">Novo registro</span></button>`},
   `<section class="table-card surface" style="width:100%;box-sizing:border-box"><div class="page-list__toolbar"><div class="page-list__filters">
     <div class="input field search-field" style="flex:1;max-width:360px"><div class="field__container">${I("search")}<input class="field__input" placeholder="Buscar" aria-label="Buscar"></div></div>
     ${btn("Filtros",{icon:"filter_list"})}</div></div>
    <div class="page-list__table"><table class="table"><thead><tr class="table__row">${th("Nome")}${th("Categoria")}${th("Data")}${th("Situação")}</tr></thead>
    <tbody class="table__body">${rows.map(r=>`<tr class="table__row"><td class="table__cell table__emphasized-cell">${r[0]}</td><td class="table__cell">${r[1]}</td><td class="table__cell">${r[2]}</td><td class="table__cell"><span class="status-tag status-tag--${r[4]?"success":"warning"}">${r[3]}</span></td></tr>`).join("")}</tbody></table></div>
    <div class="page-list__footer"><span class="page-list__rows">1 de 4 páginas</span><nav class="pagination" aria-label="Paginação"><button type="button" class="pagination__arrow" aria-label="Anterior">${I("chevron_left")}</button><button type="button" class="pagination__page" aria-current="page">1</button><button type="button" class="pagination__page">2</button><button type="button" class="pagination__page">3</button><button type="button" class="pagination__arrow" aria-label="Próxima">${I("chevron_right")}</button></nav></div></section>`); }
function formulario(){
  const f=(l,v,ph="")=>`<div class="input field"><label class="field__label">${l}</label><div class="field__container"><input class="field__input" value="${v}" placeholder="${ph}"></div></div>`;
  return page("formulario",{title:"Formulário",subtitle:"Modelo de página para cadastro e edição"},
   `<section class="card surface" style="max-width:720px"><div class="card__header"><div class="card__texts"><h5 class="card__title">Dados principais</h5><p class="card__description">Campos agrupados por assunto</p></div></div>
    <div class="form-grid">${f("Nome","","Digite o nome")}${f("E-mail","","nome@empresa.com.br")}${f("Telefone","","(00) 00000-0000")}${f("Cargo","","Digite o cargo")}</div>
    <div class="form-actions">${btn("Cancelar")}<button type="button" class="button button--primary" data-act="save">${I("check")}<span class="button__label">Salvar</span></button></div></section>`); }
const PAGES={painel,lista,formulario};

/* ---------- rotas e ligações ---------- */
function go(k){ if(location.hash==="#"+k) route(); else location.hash=k; }
function closePopover(){}
function route(){ const h=location.hash.slice(1); const key=PAGES[h]?h:CONFIG.nav[0][0];
  const app=document.getElementById("app"); app.innerHTML=PAGES[key](); window.scrollTo(0,0); applyTheme(); bind();
  document.title=CONFIG.nav.find(n=>n[0]===key)[1]+" · "+CONFIG.productName; }
function bind(){ const app=document.getElementById("app");
  app.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
  bindUserMenu(); bindDropdowns(app);
  app.querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",()=>{ const a=b.dataset.act;
    if(a==="style"){ const i=STYLES.findIndex(s=>s[0]===S.style); setStyle(STYLES[(i+1)%3][0]); }
    if(a==="mode") setMode(S.mode==="dark"?"light":"dark");
    if(a==="menu"){ S.menu=!S.menu; route(); }
    if(a==="save") toast("Dados salvos com sucesso!"); })); }
addEventListener("hashchange",route); route();
