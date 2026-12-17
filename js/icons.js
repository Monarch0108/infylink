/* InfyLink — inline SVG icon library (stroke-based, currentColor). */
(function(){
  const P = {
    infinity:'<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>',
    home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 9.5V20h11V9.5"/>',
    flag:'<path d="M6 21V4"/><path d="M6 5h12l-2.4 4L18 13H6"/>',
    users:'<circle cx="9" cy="8.5" r="3"/><path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1"/><path d="M15.5 5.6a3 3 0 0 1 0 5.8M18 20v-1a5 5 0 0 0-2.5-4.3"/>',
    trophy:'<path d="M8 21h8M12 17v4"/><path d="M7 4h10v4.5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4.5a2 2 0 0 0 2 4H7M17 6h2.5a2 2 0 0 1-2 4H17"/>',
    rupee:'<path d="M6 3.5h12M6 8h12M6 12.5h3.3a3.6 3.6 0 0 0 0-7.2M9 12.5l8 8"/>',
    plusCircle:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/>',
    user:'<circle cx="12" cy="8.2" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    shield:'<path d="M12 3l7 2.8v5.7c0 4.6-3 7.6-7 9.5-4-1.9-7-4.9-7-9.5V5.8L12 3Z"/><path d="M9.5 12l2 2 3.5-3.6"/>',
    check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    checkCircle:'<circle cx="12" cy="12" r="8.5"/><path d="m8.8 12.3 2.4 2.4 4.2-4.6"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/>',
    bookmark:'<path d="M6.5 4h11v16l-5.5-3.8L6.5 20V4Z"/>',
    bookmarkFill:'<path fill="currentColor" stroke="currentColor" d="M6.5 4h11v16l-5.5-3.8L6.5 20V4Z"/>',
    star:'<path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 17.4 6.7 19.7l1-5.8L3.5 9.7l5.9-.9L12 3Z"/>',
    starFill:'<path fill="currentColor" stroke="currentColor" stroke-linejoin="round" d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 17.4 6.7 19.7l1-5.8L3.5 9.7l5.9-.9L12 3Z"/>',
    flame:'<path d="M12 21.5c3.9 0 6.5-2.5 6.5-6 0-2.7-1.4-4.6-2.8-6.6-.3 1.9-1.3 2.8-2.7 3.3.4-2.4-.6-6-3.5-8.7-.4 2.8-1.9 4.4-3.4 6.4-1.3 1.8-2.1 3.4-2.1 5.6 0 3.5 2.6 6 8 6Z"/>',
    target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    heart:'<path d="M12 20.5s-7-4.3-9.3-8.7C1.4 8.2 3.6 5.5 6.9 5.5c2 0 3.6 1 5.1 2.9 1.5-1.9 3.1-2.9 5.1-2.9 3.3 0 5.5 2.7 4.2 6.3-2.3 4.4-9.3 8.7-9.3 8.7Z"/>',
    heartFill:'<path fill="currentColor" stroke="currentColor" d="M12 20.5s-7-4.3-9.3-8.7C1.4 8.2 3.6 5.5 6.9 5.5c2 0 3.6 1 5.1 2.9 1.5-1.9 3.1-2.9 5.1-2.9 3.3 0 5.5 2.7 4.2 6.3-2.3 4.4-9.3 8.7-9.3 8.7Z"/>',
    sparkles:'<path d="M12 3l1.9 4.6 4.6 1.9-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z"/><path d="M18.5 13.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/>',
    mapPin:'<path d="M12 21s6.5-5.2 6.5-10.4a6.5 6.5 0 1 0-13 0C5.5 15.8 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.3"/>',
    calendar:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    briefcase:'<rect x="3.5" y="8" width="17" height="12" rx="2"/><path d="M9 8V6.2A1.7 1.7 0 0 1 10.7 4.5h2.6A1.7 1.7 0 0 1 15 6.2V8"/>',
    code:'<path d="M8.5 7 4 12l4.5 5M15.5 7 20 12l-4.5 5"/>',
    building:'<path d="M4 20.5h16M6 20.5V6l6-3.5L18 6v14.5"/><path d="M10 9.5h1M13 9.5h1M10 13h1M13 13h1M10 16.5h1M13 16.5h1"/>',
    medal:'<circle cx="12" cy="9.5" r="5"/><path d="M8.6 13.5 7 21l5-2.8L17 21l-1.6-7.5"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    gradCap:'<path d="M12 4 2 9.2l10 5.2 10-5.2L12 4Z"/><path d="M6 11.4V16c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.6M22 9.2V15"/>',
    arrowRight:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    arrowLeft:'<path d="M19 12H5m6 6-6-6 6-6"/>',
    info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11.5v5M12 8h.01"/>',
    send:'<path d="M21.5 2.5 11 13"/><path d="M21.5 2.5 14.8 21.5 10.8 13.5 2.5 9.5 21.5 2.5Z"/>',
    network:'<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.2 5.8 17M12 7.2 18.2 17M7.2 19h9.6"/>',
    chart:'<path d="M4 4v16h16"/><path d="M8 15l4-4 3.5 3.5L20 9"/>',
    database:"<ellipse cx='12' cy='5.5' rx='7.5' ry='2.8'/><path d='M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13'/><path d='M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8'/>",
    layers:"<path d='M12 3 3 8.5l9 5.5 9-5.5L12 3Z'/><path d='m4.5 12.5 7.5 4.6 7.5-4.6M4.5 16.5l7.5 4.6 7.5-4.6'/>",
    fileText:"<path d='M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z'/><path d='M14 3v5h5M9.5 12h5M9.5 16h5'/>",
    quote:'<path d="M9.5 6H5.5v6h4v4.5L8 18.5M19 6h-4v6h4v4.5l-1.5 2"/>'
  };
  function ILIcon(name, cls){
    const body = P[name] || '';
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  window.ILIcon = ILIcon;
  window.ILICONS = P;
})();
