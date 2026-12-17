/* InfyLink — shared workspace chrome (sidebar, topbar) + UI helpers. */
(function(){
  const S = window.ILStore;
  const esc = S.escapeHTML;

  const NAV = [
    {label:"WORKSPACE", items:[
      {page:"overview",     href:"overview.html",     icon:"home", text:"Overview"},
      {page:"problems",     href:"problems.html",     icon:"flag", text:"Problem Board"},
      {page:"mentors",      href:"mentors.html",      icon:"medal", text:"Mentors"},
      {page:"leaderboard",  href:"leaderboard.html",  icon:"trophy", text:"Leaderboard"},
      {page:"transparency", href:"transparency.html", icon:"rupee", text:"Transparency"}
    ]},
    {label:"CREATE & MANAGE", items:[
      {page:"post-problem", href:"post-problem.html", icon:"plusCircle", text:"Post a Problem"},
      {page:"profile",      href:"profile.html",      icon:"user", text:"My Profile"},
      {page:"register",     href:"register.html",     icon:"checkCircle", text:"Join / Register"}
    ]},
    {label:"NETWORK", items:[
      {page:"connections",  href:"connections.html",  icon:"network", text:"Connections", badge:"connectionBadge"},
      {page:"messages",     href:"messages.html",     icon:"mail", text:"Messages"},
      {page:"saved",        href:"saved.html",        icon:"bookmark", text:"Saved"}
    ]},
    {label:"PROJECT", items:[
      {page:"report",       href:"report.html",       icon:"chart", text:"Project Report"}
    ]}
  ];
  const CRUMBS = {overview:"Overview",problems:"Problem Board",mentors:"Mentors",leaderboard:"Leaderboard",transparency:"Transparency","post-problem":"Post a Problem",profile:"My Profile",register:"Join / Register",connections:"Connections",messages:"Messages",saved:"Saved",report:"Project Report",problem:"Problem Detail"};

  function sidebarHTML(){
    const u = S.db.user;
    const initial = (u.name||"I").trim().charAt(0).toUpperCase();
    return `
      <a class="brand" href="overview.html">
        <span class="brand-mark"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" style="width:22px;height:22px;stroke:#fff;stroke-width:1.8"><path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/></svg></span>
        <span><b>InfyLink</b><small>ONE LINK. ENDLESS OPPORTUNITIES.</small></span>
      </a>
      ${NAV.map(group => `
        <div class="nav-label">${group.label}</div>
        <nav aria-label="${group.label.charAt(0) + group.label.slice(1).toLowerCase()}">
          ${group.items.map(i => `<a class="nav-item" data-nav="${i.page}" href="${i.href}">${window.ILIcon(i.icon)}<span style="all:unset">${i.text}</span>${i.badge ? ` <i id="${i.badge}">0</i>` : ""}</a>`).join("")}
        </nav>`).join("")}
      <div class="sidebar-bottom">
        <div class="help-card"><span class="help-icon">${window.ILIcon("sparkles")}</span><b>Solve a real problem</b><p>Post what you need, or apply to solve something nearby — every outcome becomes verified proof of work.</p><a class="text-button" href="post-problem.html">Post a problem →</a></div>
        <div class="user-mini"><div class="avatar" id="miniAvatar">${initial}</div><div><b id="miniName">${esc(u.name.split(" ")[0])}</b><small id="miniRole">${esc(u.headline)}</small></div><button class="dots" id="signOutBtn" title="Sign out" aria-label="Sign out"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg></button></div>
      </div>`;
  }

  function topbarHTML(){
    const u = S.db.user;
    const initial = (u.name||"I").trim().charAt(0).toUpperCase();
    return `
      <button class="mobile-menu" id="menuBtn" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false"><svg class="icon" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <div class="crumb" id="breadcrumb">Overview <span>/</span> InfyLink workspace</div>
      <div class="top-actions">
        <label class="top-search"><span aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></span><input id="globalSearch" aria-label="Search problems and people" placeholder="Search problems, skills, orgs..." /><kbd aria-hidden="true">↵</kbd></label>
        <a class="icon-button" href="messages.html" aria-label="Open messages" title="Messages" style="display:grid;place-items:center"><svg class="icon" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/></svg></a>
        <a class="top-avatar" href="profile.html" id="topAvatar" aria-label="Open your profile" title="Your profile" style="display:grid;place-items:center;text-decoration:none">${initial}</a>
      </div>`;
  }

  const page = document.body.dataset.page || "overview";
  const sb = document.getElementById("sidebar");
  const tb = document.getElementById("topbar");
  if (sb) sb.innerHTML = sidebarHTML();
  if (tb) tb.innerHTML = topbarHTML();

  // Active nav state + breadcrumb
  document.querySelectorAll("[data-nav]").forEach(a => {
    if (a.dataset.nav === page) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
  });
  const crumb = document.getElementById("breadcrumb");
  if (crumb) crumb.innerHTML = `${CRUMBS[page]||"Workspace"} <span>/</span> InfyLink workspace`;
  const badge = document.getElementById("connectionBadge");
  if (badge) badge.textContent = S.db.connections.length;

  // ---- UI helpers ----
  function toast(msg){ const t=document.getElementById("toast"); if(!t) return; t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2400); }
  let lastFocused=null;
  function showModal(html){
    lastFocused=document.activeElement;
    const mc=document.getElementById("modalContent"); mc.innerHTML=html;
    associateLabels(mc);
    const title=mc.querySelector("h2"); if(title) title.id="modalTitle";
    document.getElementById("modalBackdrop").classList.remove("hidden");
    document.getElementById("modalClose").focus();
  }
  function closeModal(){ document.getElementById("modalBackdrop").classList.add("hidden"); if(lastFocused&&lastFocused.focus) lastFocused.focus(); }
  function associateLabels(root){ root.querySelectorAll("label:not([for])").forEach((label,i)=>{ const c=label.parentElement&&label.parentElement.querySelector("input,select,textarea"); if(c){ if(!c.id)c.id=`f-${Date.now()}-${i}`; label.htmlFor=c.id; } }); }

  function problemCard(p, opts={}){
    const saved = S.db.saved.includes(p.id);
    const applied = S.db.applications.some(a=>a.problemId===p.id && a.name===S.db.user.name);
    const own = p.postedBy === S.db.user.name || p.postedBy === S.db.user.email;
    const pct = p.fundingGoal ? Math.min(100, Math.round(p.raised/p.fundingGoal*100)) : 0;
    const funding = p.fundingGoal ? `
      <div class="funding"><div class="funding-top"><span><b>${S.inr(p.raised)}</b> raised of ${S.inr(p.fundingGoal)}</span><span>${pct}%</span></div>
      <div class="funding-bar"><div class="funding-fill ${pct>=100?"full":""}" style="width:${pct}%"></div></div></div>` : "";
    const statusPill = p.status==="solved" ? `<span class="pill green">${window.ILIcon('check')} Solved</span>` : p.status==="in-progress" ? `<span class="pill blue">In progress</span>` : `<span class="pill">Open</span>`;
    return `<article class="listing-card problem-card type-${esc(p.type.toLowerCase())}">
      <div class="card-top"><span class="pill ${p.type==="Internship"?"blue":p.type==="Campaign"?"magenta":p.type==="Problem"?"purple":""}">${esc(p.type)}</span>${statusPill}<span class="muted card-date">${esc(p.posted)}</span></div>
      <h3><a href="problem.html?id=${p.id}" style="color:inherit;text-decoration:none">${esc(p.title)}</a></h3>
      <p>${esc(p.description.slice(0,110))}${p.description.length>110?"…":""}</p>
      <div class="tag-row">${p.skills.slice(0,3).map(t=>`<span class="tag">${esc(t)}</span>`).join("")}${p.sdg?p.sdg.map(s=>`<span class="sdg">${esc(s)}</span>`).join(""):""}</div>
      ${funding}
      <div class="card-meta"><span title="Posted by">${window.ILIcon("building")} ${esc(p.org)} ${p.verified?`<span class="verified-org">${window.ILIcon("shield")} verified</span>`:""}</span><span title="Location">${window.ILIcon("mapPin")} ${esc(p.city)}</span><span title="Budget">${window.ILIcon("rupee")} ${esc(p.budget)}</span><span title="Applicants">${window.ILIcon("users")} ${p.applicants||0} applied</span></div>
      <div class="card-actions">
        <a class="btn btn-primary btn-sm" href="problem.html?id=${p.id}">${p.status==="solved"?"View outcome":"View & apply"} ${window.ILIcon("arrowRight")}</a>
        <button class="btn btn-ghost btn-sm save-toggle" data-save="${p.id}" aria-pressed="${saved}">${window.ILIcon(saved?"bookmarkFill":"bookmark")} ${saved?"Saved":"Save"}</button>
      </div>
    </article>`;
  }

  window.IL = { esc, toast, showModal, closeModal, associateLabels, problemCard };

  // ---- Wiring ----
  const menuBtn=document.getElementById("menuBtn");
  if (menuBtn && sb) menuBtn.addEventListener("click", () => {
    const open = sb.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open?"Close navigation":"Open navigation");
  });
  document.addEventListener("click", e => { const m=document.getElementById("menuBtn"); if (sb && sb.classList.contains("open") && !sb.contains(e.target) && m && !m.contains(e.target)) { sb.classList.remove("open"); m.setAttribute("aria-expanded","false"); } });
  const search=document.getElementById("globalSearch");
  if (search) search.addEventListener("keydown", e => { if (e.key==="Enter") { e.preventDefault(); location.href = "problems.html?search=" + encodeURIComponent(search.value.trim()); } });
  const closeBtn=document.getElementById("modalClose"); if(closeBtn) closeBtn.innerHTML = window.ILIcon("x");
  if (closeBtn) { closeBtn.setAttribute("aria-label","Close dialog"); closeBtn.addEventListener("click", closeModal); }
  const backdrop=document.getElementById("modalBackdrop");
  if (backdrop) backdrop.addEventListener("click", e => { if (e.target.id==="modalBackdrop") closeModal(); });
  const signOut=document.getElementById("signOutBtn");
  if (signOut) signOut.addEventListener("click", () => { if (window.ILAuth) window.ILAuth.signOut(); else toast("Signed out"); });
  document.addEventListener("keydown", e => {
    if (e.key==="Escape") { if (backdrop && !backdrop.classList.contains("hidden")) closeModal(); else if (sb) { sb.classList.remove("open"); if(menuBtn){menuBtn.setAttribute("aria-expanded","false");menuBtn.setAttribute("aria-label","Open navigation");} } }
    if (e.key==="Tab" && backdrop && !backdrop.classList.contains("hidden")) {
      const f=[...backdrop.querySelectorAll("button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex]:not([tabindex='-1'])")];
      if(!f.length) return;
      const first=f[0], last=f[f.length-1];
      if (e.shiftKey && document.activeElement===first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement===last) { e.preventDefault(); first.focus(); }
    }
  });
})();
