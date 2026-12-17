/* InfyLink — prototype auth (simulated). localStorage/sessionStorage session. */
(function(){
  const SESSION_KEY = "infylink_session_v1";
  const PUBLIC_PAGES = ["index.html", "login.html", "register.html", ""];

  const DEMO_ACCOUNTS = [
    {email:"harshal@example.com",      password:"demo1234", name:"Harshal Walunj",  headline:"Student • Technology enthusiast", type:"Student"},
    {email:"aarav@example.com",        password:"demo1234", name:"Aarav Kulkarni",  headline:"Freelance web developer",        type:"Freelancer"},
    {email:"ashadeep.ngo@example.org", password:"demo1234", name:"Asha Deep NGO",   headline:"NGO representative",             type:"NGO"}
  ];

  function storage(){ try { return window.localStorage; } catch(e){ return null; } }
  function sessionStorageSafe(){ try { return window.sessionStorage; } catch(e){ return null; } }
  function getSession(){
    const read = s => { try { const v = s && s.getItem(SESSION_KEY); return v ? JSON.parse(v) : null; } catch(e){ return null; } };
    return read(storage()) || read(sessionStorageSafe());
  }
  function persist(session, remember){
    const raw = JSON.stringify(session);
    const ls = storage();
    if (remember) { if (ls) ls.setItem(SESSION_KEY, raw); }
    else { const ss = sessionStorageSafe(); if (ss) { try { ss.setItem(SESSION_KEY, raw); } catch(e){} } if (ls) { try { ls.removeItem(SESSION_KEY); } catch(e){} } }
  }
  function signIn(email, password, remember){
    const account = DEMO_ACCOUNTS.find(a => a.email.toLowerCase() === String(email).trim().toLowerCase());
    if (!account) return {ok:false, error:"No InfyLink account found for that email."};
    if (account.password !== String(password)) return {ok:false, error:"Incorrect password. Try “demo1234” for demo accounts."};
    const session = {email:account.email, name:account.name, headline:account.headline, type:account.type, ts:Date.now(), remember:!!remember};
    persist(session, remember);
    return {ok:true, session};
  }
  function signInRaw(profile, remember){
    const session = {email:profile.email||"member@infylink.app", name:profile.name||"InfyLink member", headline:profile.headline||profile.type||"Member", type:profile.type||"Member", ts:Date.now(), remember:remember!==false};
    persist(session, remember!==false);
    return session;
  }
  function signOut(){
    const ls = storage(); if (ls) { try { ls.removeItem(SESSION_KEY); } catch(e){} }
    const ss = sessionStorageSafe(); if (ss) { try { ss.removeItem(SESSION_KEY); } catch(e){} }
    window.location.href = "login.html";
  }
  function currentPage(){
    const p = window.location.pathname.split("/").pop() || "index.html";
    return p;
  }
  function safeNext(){
    const next = new URLSearchParams(window.location.search).get("next") || "";
    return /^[a-z0-9-]+\.html$/i.test(next) ? next : "overview.html";
  }
  // Route guard: workspace pages require a session.
  const page = currentPage();
  if (!PUBLIC_PAGES.includes(page) && !getSession()) {
    window.location.replace("login.html?next=" + encodeURIComponent(page));
  }

  window.ILAuth = { DEMO_ACCOUNTS, getSession, signIn, signInRaw, signOut, safeNext };
})();
