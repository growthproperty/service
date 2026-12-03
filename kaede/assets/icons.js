/* 線画アイコン（SVGスプライト）。<svg class="ic"><use href="#ic-xxx"></use></svg> で使う */
(function(){
  const P = {
   "talk":'<path d="M3.5 6.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8l-3.5 3v-3h-1z"/><path d="M7 8.3h5M7 10.8h3"/><path d="M11.5 17.3a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v2.2l-2.6-2.2"/><path d="M14.3 18.4h3.2"/>',
   "search-home":'<path d="M2.8 10.3 10.5 4l7.7 6.3"/><path d="M4.9 9.6V19a1 1 0 0 0 1 1h4.3"/><path d="M16.1 9.6v2.2"/><circle cx="16.6" cy="16.6" r="3.9"/><path d="m19.5 19.5 2.3 2.3"/>',
   "register":'<rect x="3.2" y="3.8" width="12.4" height="16.4" rx="2"/><path d="M6.4 8.4h6M6.4 11.8h6M6.4 15.2h3.4"/><path d="M19.2 10.6a1.7 1.7 0 0 1 2.4 2.4l-5.2 5.2-3.2.8.8-3.2z"/>',
   "handover":'<path d="M2 10.3h2.6v6.4H2z"/><path d="M19.4 9.2H22v7h-2.6z"/><path d="M4.6 12.2h3.6l2.2 1.9 2-1.4 2.3 1.7"/><path d="M8.2 12.2 10.6 9.7c.6-.6 1.5-.7 2.2-.3l3.5 2.4"/><path d="M16.3 11.8a1.9 1.9 0 0 0 2.6-2.8l-2.5-2.3a4 4 0 0 0-2.7-1.1h-3.1L8 7.6"/>',
   "shield":'<path d="M12 3.2 19.8 6v6c0 4.5-3.2 7.6-7.8 8.8C7.4 19.6 4.2 16.5 4.2 12V6z"/><path d="m8.8 12.1 2.2 2.2 4.3-4.4"/>',
   "flat":'<path d="M3 17.6h18"/><path d="M6.6 14h10.8"/><path d="m9.2 10.4 2.8-2.6 2.8 2.6"/><path d="M12 7.8v5.6"/>',
   "elevator":'<rect x="4" y="3.4" width="16" height="17.2" rx="2"/><path d="M12 3.4v17.2"/><path d="M8.2 10.6 6.6 8.2 5 10.6"/><path d="M5 14.2l1.6 2.4 1.6-2.4"/><path d="M14.6 9.4h4"/><path d="M14.6 12.4h4"/><path d="M14.6 15.4h2.6"/>',
   "rail":'<path d="M3 8.4h18"/><path d="M6.4 8.4v9.2M17.6 8.4v9.2"/><path d="M10 12.2h4"/>',
   "elder":'<circle cx="9.6" cy="5.8" r="2.6"/><path d="M9.6 9c-2.3 0-3.9 1.5-4.2 3.8l-.7 5.4"/><path d="M9.6 9c1.6 0 2.8.7 3.5 2l1.5 2.9"/><path d="m8.2 14.2-.5 6.6"/><path d="m11.8 15.3.6 5.5"/><path d="M19 9.4v11.4"/><path d="M17.5 10a1.5 1.5 0 1 1 3 0"/>',
   "mail":'<rect x="3" y="5.4" width="18" height="13.2" rx="2"/><path d="m3.8 6.8 7.1 5.2c.7.5 1.5.5 2.2 0l7.1-5.2"/>',
   "key":'<circle cx="7.8" cy="12" r="4.1"/><path d="M11.9 12H21"/><path d="M18.2 12v3.1M15.2 12v2.2"/>',
   "house":'<path d="M3 11.2 12 4.2l9 7"/><path d="M5.5 10.2V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-8.8"/><path d="M9.9 20v-5.1h4.2V20"/>',
   "yen":'<circle cx="12" cy="12" r="8.8"/><path d="m8.6 7.8 3.4 4.5 3.4-4.5"/><path d="M12 12.3v4.6"/><path d="M9.1 13.3h5.8M9.1 15.2h5.8"/>'
  };
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' +
    Object.keys(P).map(n =>
      `<symbol id="ic-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[n]}</symbol>`
    ).join("") + '</svg>';
  function inject(){
    const d = document.createElement("div");
    d.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    d.innerHTML = svg;
    document.body.insertBefore(d, document.body.firstChild);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", inject); else inject();
})();
