/* KECAK MOTOR v2 - mesin halaman unit. Jangan diedit untuk update bulanan;
   semua angka ada di data.js */
(function () {
  const D = window.KECAK_DATA;
  const U = D.units[window.UNIT_ID];
  if (!U) { document.body.innerHTML = "Unit tidak ditemukan"; return; }

  const rupiah = n => "Rp " + Math.round(n).toLocaleString("id-ID");
  const net = g => Math.round(g / (1 + D.ppnRate));
  const params = new URLSearchParams(location.search);
  const src = { loc: params.get("loc") || "", sales: params.get("sales") || "", co: params.get("co") || "" };
  const company = (D.companies && D.companies[src.co]) || null;
  const qs = location.search || "";
  // buka langsung dari komputer (file://) butuh nama berkas; di web cukup foldernya
  const IDX = location.protocol === "file:" ? "index.html" : "";
  const COLORS = U.colors || [];

  const segs = D.segments.filter(s => s.id === "umum" || (U.segDiscGross[s.id] || 0) > 0);
  let initSeg = segs[0];
  if (company) { const m = segs.find(s => s.id === company.segment); if (m) initSeg = m; }
  let state = { variant: U.variants[0], segment: initSeg, dpPct: 0.10, tenor: D.credit.tenors[1],
                color: COLORS.length ? COLORS[0] : null, openSeg: false, openSim: false };

  const discExpired = () => !!U.discUntil && (new Date() > new Date(U.discUntil + "T23:59:59"));
  const baseGrossFor = v => {
    if (v.discGross != null) return (discExpired() && v.discAfter != null) ? v.discAfter : v.discGross;
    return (discExpired() && U.baseDiscAfter != null) ? U.baseDiscAfter : U.baseDiscGross;
  };
  const baseNet = () => net(baseGrossFor(state.variant));
  const extraNet = () => net(U.segDiscGross[state.segment.id] || 0);
  const segmentApplies = () => extraNet() > 0 && extraNet() >= baseNet();
  const totalDiscount = () => Math.max(baseNet(), extraNet());
  const discForVariant = v => {
    const b = net(baseGrossFor(v));
    return Math.max(b, extraNet());
  };
  const netPrice = () => state.variant.otr - totalDiscount();
  const daysLeft = () => Math.ceil((new Date(D.periodEnd + "T23:59:59") - new Date()) / 86400000);
  const endDay = () => parseInt(D.periodEnd.split("-")[2], 10);
  const salesPerson = () => (D.salespeople && D.salespeople[src.sales]) || null;
  const routeToSales = () => !!salesPerson() && !src.loc && !src.co;
  const asset = f => f ? ("../" + f) : "";
  const thumbOf = f => f ? ("../" + f.replace(/\.jpg$/, "-t.jpg")) : "";

  function track(event) {
    try {
      const k = "kecak_stats";
      const s = JSON.parse(localStorage.getItem(k) || "{}");
      const key = event + "|" + window.UNIT_ID + "|" + (src.co || src.loc || "direct") + "|" + (src.sales || "-");
      s[key] = (s[key] || 0) + 1;
      localStorage.setItem(k, JSON.stringify(s));
      if (D.trackEndpoint) navigator.sendBeacon(D.trackEndpoint, JSON.stringify({
        event, unit: window.UNIT_ID, loc: src.loc, co: src.co, sales: src.sales,
        variant: state.variant.id, segment: state.segment.id, t: Date.now()
      }));
    } catch (e) {}
  }

  const css = document.createElement("style");
  css.textContent = `
  :root{--red:#D81233;--red-deep:#A50E27;--ink:#17171b;--ink-2:#45454f;--grey:#7b7b87;
        --line:#e5e3df;--bg:#f6f5f2;--card:#ffffff;--green:#0b7a45;--green-bg:#e7f6ee;--amber:#9a5b00;--r:16px;}
  *{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
  body{font-family:'Plus Jakarta Sans',sans-serif;background:var(--bg);color:var(--ink);
       min-height:100vh;padding-bottom:104px;}
  .wrap{max-width:480px;margin:0 auto;padding:0 16px;}

  .topbar{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.94);
    backdrop-filter:blur(10px);border-bottom:1px solid var(--line);}
  .topbar-in{display:flex;align-items:center;gap:10px;max-width:480px;margin:0 auto;padding:10px 16px;}
  .back{display:flex;align-items:center;justify-content:center;width:34px;height:34px;flex:0 0 auto;
    border-radius:10px;background:#fff;border:1px solid var(--line);color:var(--ink);
    text-decoration:none;font-size:18px;font-weight:700;line-height:1;}
  .brand{display:flex;align-items:center;gap:8px;font-family:'Archivo',sans-serif;font-weight:900;
    font-size:15px;letter-spacing:.03em;text-transform:uppercase;color:var(--ink);text-decoration:none;}
  .brand em{color:var(--red);font-style:normal;}
  .brand img{height:26px;width:auto;}
  .updated{margin-left:auto;font-size:10px;color:var(--grey);text-align:right;line-height:1.35;}

  .hero{padding:16px 0 2px;}
  .chipline{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:11px;}
  .month-tag{background:var(--red);color:#fff;font-family:'Archivo',sans-serif;font-weight:700;
    font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:5px 11px;border-radius:5px;}
  .mini{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--line);
    border-radius:999px;padding:4px 11px;font-size:11px;color:var(--ink-2);font-weight:600;}
  .mini .dot{width:6px;height:6px;border-radius:50%;background:var(--green);}
  .mini.warn{color:var(--amber);border-color:#f0d9b0;background:#fdf6e9;}
  h1{font-family:'Archivo',sans-serif;font-weight:900;font-style:italic;text-transform:uppercase;
     font-size:clamp(30px,8.6vw,40px);line-height:.95;margin-bottom:4px;}
  h1 .thin{display:block;font-size:.4em;font-style:normal;font-weight:700;color:var(--grey);letter-spacing:.09em;}

  .photo{margin-top:14px;background:var(--card);border:1px solid var(--line);border-radius:var(--r);
    position:relative;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.05);}
  .photo img{display:block;width:100%;height:214px;object-fit:contain;padding:10px 12px;animation:fade .3s ease;}
  @keyframes fade{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}
  .photo .count{position:absolute;right:12px;bottom:10px;background:#f2f1ee;color:var(--grey);
    font-size:10.5px;font-weight:700;padding:5px 10px;border-radius:999px;}
  .ribbon{position:absolute;left:0;top:14px;background:var(--red);color:#fff;font-family:'Archivo',sans-serif;
    font-weight:900;font-size:13px;letter-spacing:.03em;padding:7px 14px 7px 12px;
    border-radius:0 8px 8px 0;box-shadow:0 3px 10px rgba(216,18,51,.3);}
  .ribbon small{display:block;font-size:9px;font-weight:700;letter-spacing:.1em;opacity:.88;}

  .sec{margin-top:22px;}
  .sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:10px;}
  .sec-t{font-family:'Archivo',sans-serif;font-weight:900;text-transform:uppercase;font-size:12.5px;letter-spacing:.09em;}
  .sec-v{font-size:12.5px;font-weight:700;text-align:right;}

  .sw-row{display:flex;flex-wrap:wrap;gap:9px;}
  .sw{width:40px;height:40px;border-radius:50%;cursor:pointer;padding:0;position:relative;
    border:2px solid #d8d6d1;transition:transform .14s;box-shadow:0 1px 3px rgba(0,0,0,.09);}
  .sw:active{transform:scale(.9);}
  .sw.active{border-color:var(--red);box-shadow:0 0 0 3px rgba(216,18,51,.22);}
  .sw.dual{background-image:linear-gradient(135deg,var(--c1) 0 50%,var(--c2) 50% 100%);}
  .chint{font-size:11px;color:var(--grey);margin-top:9px;}

  .vlist{display:flex;flex-direction:column;gap:8px;}
  .vrow{display:flex;align-items:center;gap:11px;width:100%;text-align:left;cursor:pointer;
    background:var(--card);border:1.5px solid var(--line);border-radius:13px;
    padding:12px 13px;font-family:inherit;color:var(--ink);transition:border-color .15s;}
  .vrow.active{border-color:var(--red);background:#fff6f7;}
  .vrow .tick{width:19px;height:19px;flex:0 0 auto;border-radius:50%;border:2px solid #cfcdc8;position:relative;}
  .vrow.active .tick{border-color:var(--red);}
  .vrow.active .tick::after{content:"";position:absolute;inset:3px;border-radius:50%;background:var(--red);}
  .vmid{flex:1;min-width:0;}
  .vrow .vn{display:block;font-size:13.5px;font-weight:700;line-height:1.25;}
  .vrow .vp{display:block;font-size:12px;color:var(--ink-2);margin-top:3px;}
  .vrow .vp s{color:var(--grey);}
  .vrow .vsave{margin-left:auto;flex:0 0 auto;font-size:11.5px;font-weight:900;color:#fff;
    background:var(--red);padding:5px 10px;border-radius:7px;white-space:nowrap;}

  .pricebox{margin-top:12px;background:var(--card);border:1px solid var(--line);border-radius:var(--r);
    overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.05);}
  .savebar{background:linear-gradient(100deg,var(--red),var(--red-deep));color:#fff;
    padding:11px 18px;display:flex;align-items:baseline;gap:9px;flex-wrap:wrap;}
  .savebar .lb{font-family:'Archivo',sans-serif;font-weight:900;font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.92;}
  .savebar .am{font-family:'Archivo',sans-serif;font-weight:900;font-size:21px;line-height:1;}
  .savebar .who{width:100%;font-size:10.5px;font-weight:600;opacity:.9;}
  .pbody{padding:15px 18px 17px;}
  .pl{font-size:10px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;color:var(--grey);}
  .po{font-size:14px;color:var(--grey);text-decoration:line-through;margin-top:6px;font-weight:600;}
  .pn{font-family:'Archivo',sans-serif;font-weight:900;font-size:clamp(28px,8.4vw,36px);
      color:var(--red-deep);line-height:1.04;}
  .pnote{font-size:11.5px;color:var(--amber);margin-top:8px;font-weight:700;line-height:1.4;}
  .pdisc{font-size:10.5px;color:var(--grey);margin-top:12px;padding-top:11px;line-height:1.45;border-top:1px solid var(--line);}

  .fold{background:var(--card);border:1px solid var(--line);border-radius:13px;overflow:hidden;}
  .fold-h{display:flex;align-items:center;gap:10px;width:100%;cursor:pointer;background:none;border:none;
    padding:13px 14px;font-family:inherit;color:var(--ink);text-align:left;}
  .fold-h .ft{font-size:13px;font-weight:700;}
  .fold-h .fs{font-size:11.5px;color:var(--ink-2);margin-top:2px;}
  .fold-h .fa{margin-left:auto;color:var(--red);font-size:19px;font-weight:900;
    font-family:'Archivo',sans-serif;transition:transform .2s;}
  .fold.open .fa{transform:rotate(90deg);}
  .fold-b{padding:0 14px 14px;display:none;}
  .fold.open .fold-b{display:block;}

  .chips{display:flex;flex-wrap:wrap;gap:7px;}
  .chip{border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;
    padding:8px 13px;font-size:12.5px;font-weight:600;cursor:pointer;font-family:inherit;}
  .chip.active{background:var(--red);border-color:var(--red);color:#fff;}
  .chip-note{font-size:11.5px;color:var(--amber);margin-top:9px;min-height:15px;font-weight:600;}

  .rows{display:flex;flex-direction:column;gap:8px;}
  .row{display:flex;justify-content:space-between;align-items:flex-start;gap:11px;background:var(--card);
    border:1px solid var(--line);border-radius:12px;padding:11px 13px;}
  .row .t{font-size:12.8px;font-weight:700;line-height:1.3;}
  .row .d{font-size:11px;color:var(--grey);margin-top:2px;line-height:1.35;}
  .row .v{font-size:12.8px;font-weight:800;color:var(--green);white-space:nowrap;}
  .row.total{background:var(--red);border-color:var(--red);}
  .row.total .t,.row.total .v{color:#fff;}
  .row.total .d{color:rgba(255,255,255,.82);}
  .row.total .v{font-size:15px;font-family:'Archivo',sans-serif;font-weight:900;}

  .srow{display:flex;justify-content:space-between;font-size:12px;color:var(--ink-2);font-weight:600;margin-bottom:7px;}
  .srow b{color:var(--ink);font-size:13.5px;}
  input[type=range]{width:100%;appearance:none;height:6px;border-radius:3px;
    background:linear-gradient(90deg,var(--red) var(--fill,30%),#e2e0db var(--fill,30%));outline:none;margin:4px 0 15px;}
  input[type=range]::-webkit-slider-thumb{appearance:none;width:25px;height:25px;border-radius:50%;
    background:#fff;border:6px solid var(--red);cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.2);}
  .tgrid{display:flex;gap:6px;}
  .tb{flex:1;padding:9px 0;border-radius:9px;border:1.5px solid var(--line);background:#fff;
    color:var(--ink-2);font-weight:700;font-size:12.5px;cursor:pointer;font-family:inherit;}
  .tb.active{border-color:var(--red);background:var(--red);color:#fff;}
  .tb small{display:block;font-size:8.5px;font-weight:500;}
  .sres{text-align:center;margin-top:15px;padding-top:14px;border-top:1px dashed var(--line);}
  .sres .l{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--grey);font-weight:800;}
  .sres .n{font-family:'Archivo',sans-serif;font-weight:900;font-size:31px;color:var(--ink);margin-top:3px;}
  .sres .n span{font-size:14px;font-weight:700;color:var(--grey);}
  .sres .pd{font-size:11.5px;color:var(--green);font-weight:800;margin-top:4px;}
  .dis{font-size:10px;color:var(--grey);line-height:1.45;margin-top:10px;text-align:center;}

  .other{display:block;text-align:center;margin-top:22px;color:var(--ink-2);font-size:12.5px;font-weight:700;
    text-decoration:none;border:1.5px dashed #d5d3ce;border-radius:12px;padding:13px;background:#fff;}
  footer{margin-top:20px;padding-bottom:10px;text-align:center;font-size:10px;color:var(--grey);line-height:1.6;}

  .cta{position:fixed;left:0;right:0;bottom:0;z-index:50;padding:14px 16px 16px;
    background:linear-gradient(transparent,rgba(246,245,242,.97) 32%);}
  .wa{display:flex;align-items:center;justify-content:center;gap:10px;max-width:448px;margin:0 auto;
    padding:15px;background:#25D366;color:#05331a;border-radius:14px;font-family:inherit;font-weight:800;
    font-size:15.5px;text-decoration:none;box-shadow:0 6px 20px rgba(37,211,102,.4);}
  .wa svg{width:21px;height:21px;}
  .wa .sub{display:block;font-size:10.5px;font-weight:600;opacity:.8;margin-top:1px;}

  .expired{position:fixed;inset:0;z-index:100;background:rgba(246,245,242,.98);display:none;
    align-items:center;justify-content:center;text-align:center;padding:30px;}
  .expired.show{display:flex;}
  @media (prefers-reduced-motion:reduce){ .photo img{animation:none!important;} }

  .photo{cursor:zoom-in;}
  .zoomhint{position:absolute;left:12px;bottom:10px;display:flex;align-items:center;gap:5px;
    background:#f2f1ee;color:var(--grey);font-size:10.5px;font-weight:700;padding:5px 10px;border-radius:999px;}
  .zoomhint svg{width:12px;height:12px;}
  .lb{position:fixed;inset:0;z-index:200;background:#fff;display:none;
    flex-direction:column;}
  .lb.show{display:flex;}
  .lb-top{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line);}
  .lb-ttl{font-family:'Archivo',sans-serif;font-weight:900;text-transform:uppercase;font-size:13px;letter-spacing:.05em;}
  .lb-x{margin-left:auto;width:36px;height:36px;border-radius:50%;border:1px solid var(--line);
    background:#fff;color:var(--ink);font-size:20px;line-height:1;cursor:pointer;font-family:inherit;}
  .lb-stage{flex:1;position:relative;display:flex;align-items:center;justify-content:center;
    padding:8px 12px;min-height:0;}
  .lb-stage img{max-width:100%;max-height:100%;object-fit:contain;animation:fade .25s ease;}
  .lb-nav{position:absolute;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;
    border:1px solid var(--line);background:rgba(255,255,255,.95);color:var(--ink);font-size:21px;
    font-weight:900;font-family:'Archivo',sans-serif;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.1);}
  .lb-nav.prev{left:10px;} .lb-nav.next{right:10px;}
  .lb-bot{padding:10px 16px 20px;border-top:1px solid var(--line);text-align:center;}
  .lb-nm{font-size:14px;font-weight:800;}
  .lb-sub{font-size:11.5px;color:var(--grey);margin-top:2px;}
  .lb-row{display:flex;justify-content:center;flex-wrap:wrap;gap:9px;margin-top:11px;}

  .sumbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:11px;
    padding:13px;border:1.5px solid var(--red);background:#fff;color:var(--red-deep);border-radius:12px;
    font-family:inherit;font-weight:800;font-size:13.5px;cursor:pointer;}
  .sumbtn svg{width:16px;height:16px;}

  .ov{position:fixed;inset:0;z-index:210;background:var(--bg);display:none;flex-direction:column;}
  .ov.show{display:flex;}
  .ov-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 14px 0;}
  .ov-bar{display:flex;gap:9px;padding:12px 14px calc(14px + env(safe-area-inset-bottom));
    border-top:1px solid var(--line);background:#fff;}
  .ov-bar button{flex:1;padding:13px;border-radius:12px;font-family:inherit;font-weight:800;font-size:13.5px;cursor:pointer;}
  .ov-bar .sec2{border:1.5px solid var(--line);background:#fff;color:var(--ink);}
  .ov-bar .pri{border:none;background:var(--red);color:#fff;}
  .ov-tip{text-align:center;font-size:11px;color:var(--grey);padding:9px 14px 2px;font-weight:600;}

  .sc{max-width:400px;margin:0 auto 14px;background:#fff;border:1px solid var(--line);border-radius:18px;
    overflow:hidden;box-shadow:0 5px 22px rgba(0,0,0,.08);}
  .sc-hd{display:flex;align-items:center;gap:9px;padding:13px 17px;border-bottom:1px solid var(--line);}
  .sc-hd img{height:28px;}
  .sc-bn{font-family:'Archivo',sans-serif;font-weight:900;font-size:13.5px;text-transform:uppercase;letter-spacing:.04em;}
  .sc-bn em{color:var(--red);font-style:normal;}
  .sc-no{margin-left:auto;text-align:right;font-size:9.5px;color:var(--grey);line-height:1.4;font-weight:600;}
  .sc-ttl{padding:14px 17px 0;}
  .sc-ttl .k{font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--grey);}
  .sc-ttl h2{font-family:'Archivo',sans-serif;font-weight:900;font-style:italic;text-transform:uppercase;
    font-size:24px;line-height:1;margin-top:4px;}
  .sc-ttl .vr{font-size:12.5px;color:var(--ink-2);margin-top:5px;font-weight:600;}
  .sc-ph{display:block;width:100%;height:142px;object-fit:contain;margin:4px 0 2px;}
  .sc-tbl{padding:4px 17px 0;}
  .sc-tr{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:8px 0;
    border-bottom:1px dashed var(--line);font-size:12.8px;}
  .sc-tr .l{color:var(--ink-2);font-weight:600;}
  .sc-tr .l small{display:block;font-size:10px;color:var(--grey);font-weight:600;}
  .sc-tr .v{font-weight:700;white-space:nowrap;}
  .sc-tr.cut .v{color:var(--red);font-weight:800;}
  .sc-net{display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--red);
    color:#fff;margin:12px 17px 0;padding:13px 15px;border-radius:12px;}
  .sc-net .l{font-family:'Archivo',sans-serif;font-weight:900;font-size:10px;letter-spacing:.12em;text-transform:uppercase;opacity:.93;}
  .sc-net .l small{display:block;font-size:9px;letter-spacing:.05em;opacity:.85;font-weight:700;text-transform:none;}
  .sc-net .v{font-family:'Archivo',sans-serif;font-weight:900;font-size:22px;white-space:nowrap;}
  .sc-sub{padding:9px 17px 0;font-size:11.5px;color:var(--ink-2);font-weight:600;}
  .sc-blk{padding:13px 17px 0;}
  .sc-blk .h{font-size:9.5px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:var(--grey);margin-bottom:7px;}
  .sc-blk li{list-style:none;font-size:12px;font-weight:600;color:var(--ink-2);padding:3px 0 3px 17px;position:relative;}
  .sc-blk li::before{content:"";position:absolute;left:3px;top:9px;width:6px;height:6px;border-radius:50%;background:var(--green);}
  .sc-vld{margin:13px 17px 0;background:#fdf6e9;border:1px solid #f0d9b0;border-radius:11px;padding:10px 12px;
    font-size:11.5px;color:#7a4a00;font-weight:700;line-height:1.45;}
  .sc-ft{margin-top:12px;padding:10px 17px 14px;border-top:1px solid var(--line);font-size:9.5px;color:var(--grey);line-height:1.55;}

  .loc{background:var(--card);border:1px solid var(--line);border-radius:13px;padding:14px;}
  .loc .nm{font-size:13.5px;font-weight:800;}
  .loc .ad{font-size:12px;color:var(--ink-2);margin-top:4px;line-height:1.5;}
  .loc .hr{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);}
  .loc .hr .r{display:flex;justify-content:space-between;gap:12px;font-size:12px;padding:3px 0;}
  .loc .hr .r .d{color:var(--ink-2);font-weight:600;}
  .loc .hr .r .h{font-weight:700;white-space:nowrap;}
  .loc .nt{font-size:11px;color:var(--amber);font-weight:700;margin-top:8px;}
  .loc .mp{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:11px;padding:11px;
    border:1.5px solid var(--line);border-radius:11px;text-decoration:none;color:var(--ink);
    font-weight:800;font-size:12.5px;}
  .loc .mp svg{width:15px;height:15px;color:var(--red);}
  .expired h2{font-family:'Archivo',sans-serif;font-weight:900;text-transform:uppercase;font-size:24px;margin-bottom:10px;}
  .expired p{color:var(--ink-2);font-size:13.5px;line-height:1.6;}
  .expired .wa{margin-top:20px;}`;
  document.head.appendChild(css);

  const parts = U.name.split(" "); const brandWord = parts.shift();
  document.title = U.name + " - Promo " + D.monthLabel + " | " + D.dealer;
  document.body.innerHTML = `
  <div class="topbar"><div class="topbar-in">
    <a class="back" href="../${IDX}${qs}" aria-label="Kembali">&lsaquo;</a>
    <a class="brand" href="../${IDX}${qs}"><img src="../logo-icon-light.png" alt=""><span>Kecak <em>Motor</em></span></a>
    <div class="updated">Diperbarui<br><b id="upd"></b></div>
  </div></div>
  <div class="wrap">
    <div class="hero">
      <div class="chipline">
        <span class="month-tag">Promo ${D.monthLabel}</span>
        <span class="mini" id="srcChip" style="display:none"><span class="dot"></span><span id="srcTxt"></span></span>
        <span class="mini warn" id="cd" style="display:none"></span>
      </div>
      <h1><span class="thin">${brandWord}</span>${parts.join(" ")}</h1>
    </div>

    <div class="photo" id="pw" style="display:none">
      <img id="ph" alt="">
      <span class="ribbon" id="rib" style="display:none"><small>Hemat</small><span id="ribAmt"></span></span>
      <span class="count" id="cc"></span>
      <span class="zoomhint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.2-3.2M11 8.5v5M8.5 11h5"/></svg>Ketuk untuk perbesar</span>
    </div>

    <div class="sec" id="colorSec" style="display:none">
      <div class="sec-h"><span class="sec-t">Pilihan warna</span><span class="sec-v" id="cvar"></span></div>
      <div class="sw-row" id="swRow"></div>
      <div class="chint" id="ccount"></div>
    </div>

    <div class="sec">
      <div class="sec-h"><span class="sec-t">Pilih tipe</span><span class="sec-v" id="vcount"></span></div>
      <div class="vlist" id="vlist"></div>
      <div class="pricebox">
        <div class="savebar" id="savebar">
          <span class="lb">Hemat</span><span class="am" id="saveAmt"></span>
          <span class="who" id="saveWho"></span>
        </div>
        <div class="pbody">
        <div class="pl">Harga OTR Bali setelah promo</div>
        <div class="po" id="po"></div>
        <div class="pn" id="pn"></div>
        <div class="pnote" id="pnote" style="display:none"></div>
        <div class="pdisc">Harga &amp; promo tidak mengikat dan dapat berubah sewaktu-waktu
          tanpa pemberitahuan. Mohon konfirmasi harga final ke tim kami.</div>
        </div>
      </div>
      <button class="sumbtn" id="sumBtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5V20l-3-2-2.5 2L12 18l-2.5 2L7 18l-3 2V5.5z"/><path d="M8.5 9h7M8.5 13h4.5"/></svg>
        Simpan ringkasan harga
      </button>
    </div>

    <div class="sec" id="segSec">
      <div class="fold" id="segFold">
        <button class="fold-h" id="segBtn">
          <div><div class="ft">Punya diskon khusus?</div><div class="fs" id="segSum"></div></div>
          <span class="fa">&rsaquo;</span>
        </button>
        <div class="fold-b">
          <div class="chips" id="chips"></div>
          <div class="chip-note" id="chipNote"></div>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-h"><span class="sec-t">Rincian promo</span></div>
      <div class="rows" id="rows"></div>
    </div>

    <div class="sec">
      <div class="fold" id="simFold">
        <button class="fold-h" id="simBtn">
          <div><div class="ft">Simulasi kredit</div><div class="fs" id="simSum"></div></div>
          <span class="fa">&rsaquo;</span>
        </button>
        <div class="fold-b">
          <div class="srow"><span>Uang muka (DP)</span><b id="dpl"></b></div>
          <input type="range" id="dp" min="10" max="60" value="10" step="1">
          <div class="srow"><span>Tenor</span></div>
          <div class="tgrid" id="tg"></div>
          <div class="sres"><div class="l">Estimasi cicilan</div><div class="n" id="cic"></div><div class="pd" id="pd"></div></div>
          <div class="dis">*Estimasi, bukan penawaran resmi leasing. Angka pasti dikonfirmasi tim kami via WhatsApp.</div>
        </div>
      </div>
    </div>

    <div class="sec" id="locSec" style="display:none">
      <div class="sec-h"><span class="sec-t">Lokasi &amp; jam buka</span></div>
      <div class="loc" id="locBox"></div>
    </div>

    <a class="other" href="../${IDX}${qs}">Lihat semua unit &rsaquo;</a>
    <footer>Halaman promo resmi <b>${D.dealer}</b> &middot; Program berlaku 1-${endDay()} ${D.monthLabel}<br>
      Harga &amp; promo tidak mengikat dan dapat berubah sewaktu-waktu tanpa pemberitahuan.<br>
      Hadiah &amp; bonus berlaku selama persediaan masih ada.</footer>
  </div>
  <div class="cta"><a class="wa" id="wa" target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.83 14.12c-.25.7-1.45 1.33-2.02 1.42-.52.08-1.17.11-1.89-.12-.44-.14-1-.32-1.71-.63-3.02-1.3-4.99-4.34-5.14-4.54-.15-.2-1.23-1.63-1.23-3.12 0-1.48.78-2.21 1.05-2.51.28-.3.6-.38.8-.38h.58c.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.37 2.46 1.52.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.13.07.72-.18 1.41z"/></svg>
    <span><span id="waT"></span><span class="sub" id="waS"></span></span></a></div>
  <div class="expired" id="exp"><div>
    <h2>Promo bulan ini sudah berakhir</h2>
    <p>Program promo baru biasanya terbit di awal bulan.<br>Chat kami untuk info terbaru!</p>
    <a class="wa" id="waE" target="_blank" rel="noopener">Tanya promo terbaru</a>
  </div></div>

  <div class="ov" id="ov" role="dialog" aria-modal="true" aria-label="Ringkasan penawaran">
    <div class="ov-tip">Screenshot halaman ini, lalu tunjukkan saat datang ke showroom.</div>
    <div class="ov-scroll"><div class="sc" id="sc"></div></div>
    <div class="ov-bar">
      <button class="sec2" id="ovX">Tutup</button>
      <button class="pri" id="ovWa">Kirim ke WhatsApp</button>
    </div>
  </div>

  <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Foto unit">
    <div class="lb-top">
      <span class="lb-ttl">${U.name.replace("Honda ", "")}</span>
      <button class="lb-x" id="lbX" aria-label="Tutup">&times;</button>
    </div>
    <div class="lb-stage" id="lbStage">
      <button class="lb-nav prev" id="lbPrev" aria-label="Warna sebelumnya">&lsaquo;</button>
      <img id="lbImg" alt="">
      <button class="lb-nav next" id="lbNext" aria-label="Warna berikutnya">&rsaquo;</button>
    </div>
    <div class="lb-bot">
      <div class="lb-nm" id="lbNm"></div>
      <div class="lb-sub" id="lbSub"></div>
      <div class="lb-row" id="lbRow"></div>
    </div>
  </div>`;

  const $ = id => document.getElementById(id);
  const norm = s => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "")
                      .replace("standard", "std").replace("deluxe", "dlx");

  function currentPhoto() {
    if (state.color && state.color.img) return state.color.img;
    if (U.photo) return U.photo;
    const w = COLORS.find(c => c.img); return w ? w.img : "";
  }
  function ensureColor() {
    if (!COLORS.length) return;
    const list = colorsFor(state.variant);
    if (list.indexOf(state.color) === -1) state.color = list[0];
  }
  function renderPhoto() {
    const s = currentPhoto();
    if (!s) { $("pw").style.display = "none"; return; }
    $("pw").style.display = "";
    const img = $("ph"), full = asset(s);
    if (img.getAttribute("src") !== full) {
      img.setAttribute("src", full);
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    }
    img.alt = U.name + (state.color ? " warna " + state.color.name : "");
    img.onerror = () => { $("pw").style.display = "none"; };
    const dsc = totalDiscount();
    $("rib").style.display = dsc > 0 ? "" : "none";
    $("ribAmt").textContent = rupiah(dsc);
    const lst = colorsFor(state.variant);
    $("cc").textContent = lst.length ? (lst.indexOf(state.color) + 1) + " / " + lst.length : "";
  }
  // Warna dipasangkan ke tipe lewat petunjuk di nama file (mis. "- ABS").
  // Tiap tipe memakai petunjuk yang PALING SPESIFIK yang cocok, sehingga
  // "ABS RoadSync" hanya menampilkan warna RoadSync, bukan warna ABS biasa.
  // Sumber petunjuk tipe: (a) keterangan di nama file, (b) kata pertama nama warna
  // yang persis sama dengan nama tipe (mis. Scoopy "Fashion Black" -> tipe "Fashion").
  const VSEG = U.variants.map(v => norm(v.label.split("·")[0]));
  function hintOf(c) {
    if (c.variant) return norm(c.variant);
    const w = c.name.split(" ");
    for (let k = Math.min(3, w.length); k >= 1; k--) {
      const cand = norm(w.slice(0, k).join(" "));
      if (cand && VSEG.indexOf(cand) !== -1) return cand;
    }
    return "";
  }
  COLORS.forEach(c => { c._h = hintOf(c); });
  const HINTS = [...new Set(COLORS.map(c => c._h).filter(Boolean))];
  function hintFor(v) {
    const full = norm(v.label);
    const ok = HINTS.filter(h => h && full.includes(h));
    if (!ok.length) return null;
    return ok.sort((a, b) => b.length - a.length)[0];
  }
  function colorsFor(v) {
    if (!HINTS.length) return COLORS;
    const h = hintFor(v);
    const list = COLORS.filter(c => !c._h || (h && c._h === h));
    return list.length ? list : COLORS;
  }
  function renderColors() {
    if (!COLORS.length) { $("colorSec").style.display = "none"; return; }
    $("colorSec").style.display = "";
    const list = colorsFor(state.variant);
    const row = $("swRow"); row.innerHTML = "";
    list.forEach(c => {
      const b = document.createElement("button");
      b.className = "sw" + (state.color === c ? " active" : "") + (c.hex2 ? " dual" : "");
      b.title = c.name + (c.variant ? " (" + c.variant + ")" : "");
      b.setAttribute("aria-label", b.title);
      if (c.hex2) { b.style.setProperty("--c1", c.hex); b.style.setProperty("--c2", c.hex2); }
      else b.style.background = c.hex;
      b.onclick = () => {
        state.color = c;
        if (c.variant) {
          const h = norm(c.variant);
          const m = U.variants.find(v => { const n = norm(v.label.split("·")[0]); return n.includes(h) || h.includes(n); });
          if (m) state.variant = m;
        }
        renderAll(); track("color_" + c.name.toLowerCase().replace(/\s+/g, "-"));
      };
      row.appendChild(b);
    });
    $("cvar").textContent = state.color ? state.color.name : "";
    const hv = hintFor(state.variant);
    $("ccount").textContent = (HINTS.length && hv)
      ? list.length + " warna untuk tipe " + state.variant.label.split("·")[0].trim()
      : "Menampilkan semua " + list.length + " warna yang tersedia";
  }
  function renderVariants() {
    const el = $("vlist"); el.innerHTML = "";
    $("vcount").textContent = U.variants.length + " tipe";
    U.variants.forEach(v => {
      const b = document.createElement("button");
      b.className = "vrow" + (v.id === state.variant.id ? " active" : "");
      const d = discForVariant(v);
      b.innerHTML = '<span class="tick"></span><span class="vmid"><span class="vn">' + v.label +
        '</span><span class="vp">' + rupiah(v.otr - d) + (d > 0 ? ' <s style="opacity:.55">' + rupiah(v.otr) + '</s>' : '') + '</span></span>' +
        (d > 0 ? '<span class="vsave">-' + rupiah(d) + '</span>' : '');
      b.onclick = () => { state.variant = v; renderAll(); track("variant_" + v.id); };
      el.appendChild(b);
    });
  }
  function renderPrice() {
    const d = totalDiscount();
    $("po").textContent = d > 0 ? rupiah(state.variant.otr) : "";
    $("pn").textContent = rupiah(netPrice());
    const bar = $("savebar");
    if (d > 0) {
      bar.style.display = "";
      $("saveAmt").textContent = rupiah(d);
      $("saveWho").textContent = segmentApplies() ? "khusus " + state.segment.label : "";
    } else bar.style.display = "none";
    const note = $("pnote");
    const n = (discExpired() && U.baseNoteAfter != null ? U.baseNoteAfter : U.baseNote) || "";
    if (n && !segmentApplies()) { note.style.display = ""; note.textContent = n; } else note.style.display = "none";
  }
  function renderSeg() {
    if (segs.length <= 1) { $("segSec").style.display = "none"; return; }
    $("segSec").style.display = "";
    const best = Math.max(...segs.map(s => net(U.segDiscGross[s.id] || 0)));
    $("segSum").textContent = state.segment.id === "umum"
      ? (best > 0 ? "Karyawan hotel, villa, tukar tambah - hemat s.d. " + rupiah(best) : "Pilih bila sesuai")
      : state.segment.label;
    const c = $("chips"); c.innerHTML = "";
    segs.forEach(s => {
      const b = document.createElement("button");
      b.className = "chip" + (s.id === state.segment.id ? " active" : "");
      b.textContent = s.label;
      b.onclick = () => { state.segment = s; renderAll(); track("segment_" + s.id); };
      c.appendChild(b);
    });
    $("chipNote").textContent = state.segment.note || "";
    $("segFold").classList.toggle("open", state.openSeg);
  }
  function renderRows() {
    const el = $("rows"); el.innerHTML = "";
    const rows = []; const bg = baseGrossFor(state.variant);
    if (segmentApplies()) {
      rows.push({ t: "Diskon khusus: " + state.segment.label,
        d: (state.segment.note ? state.segment.note + " - " : "") + "Menggantikan diskon umum (tidak digabung)",
        v: D.showSegmentAmounts ? "- " + rupiah(extraNet()) : "Spesial" });
    } else if (bg > 0) {
      rows.push({ t: "Diskon " + D.monthLabel.split(" ")[0] + " (semua pembeli)",
        d: (discExpired() && U.baseNoteAfter != null ? U.baseNoteAfter : U.baseNote) || ("Berlaku 1-" + endDay() + " " + D.monthLabel.split(" ")[0]),
        v: "- " + rupiah(net(bg)) });
      const ex = extraNet();
      if (ex > 0 && ex <= net(bg)) rows.push({ t: "Info: diskon " + state.segment.label,
        d: "Tidak digabung - kamu otomatis dapat yang terbesar", v: rupiah(ex) });
    }
    (U.gifts || []).filter(g => g.stock).forEach(g =>
      rows.push({ t: "Bonus: " + g.label, d: g.desc, v: g.value > 0 ? "senilai " + rupiah(g.value) : "Gratis" }));
    if (!rows.length) rows.push({ t: "Harga spesial - hubungi kami", d: "Promo unit ini bisa berubah sewaktu-waktu", v: "" });
    rows.forEach(r => {
      const dv = document.createElement("div"); dv.className = "row";
      dv.innerHTML = '<div><div class="t">' + r.t + '</div><div class="d">' + (r.d || "") + '</div></div><div class="v">' + r.v + "</div>";
      el.appendChild(dv);
    });
    const gv = (U.gifts || []).filter(g => g.stock).reduce((a, g) => a + g.value, 0);
    if (totalDiscount() + gv > 0) {
      const t = document.createElement("div"); t.className = "row total";
      t.innerHTML = '<div><div class="t">Total keuntungan kamu</div><div class="d">Diskon harga + nilai bonus</div></div><div class="v">' + rupiah(totalDiscount() + gv) + "</div>";
      el.appendChild(t);
    }
  }
  function renderSim() {
    const el = $("dp");
    el.style.setProperty("--fill", ((state.dpPct * 100 - 10) / 50 * 100) + "%");
    const dpAmt = netPrice() * state.dpPct;
    $("dpl").textContent = rupiah(dpAmt) + " (" + Math.round(state.dpPct * 100) + "%)";
    const tg = $("tg"); tg.innerHTML = "";
    D.credit.tenors.forEach(t => {
      const b = document.createElement("button");
      b.className = "tb" + (t === state.tenor ? " active" : "");
      b.innerHTML = t + "<small>bulan</small>";
      b.onclick = () => { state.tenor = t; renderAll(); track("tenor_" + t); };
      tg.appendChild(b);
    });
    const pokok = netPrice() - dpAmt;
    const cic = (pokok + pokok * D.credit.flatMonthly * state.tenor) / state.tenor;
    $("cic").innerHTML = rupiah(cic) + " <span>/bln</span>";
    $("pd").textContent = "setara " + rupiah(Math.round(cic / 30 / 1000) * 1000) + " per hari";
    $("simSum").textContent = "DP " + Math.round(state.dpPct * 100) + "% - " + state.tenor + " bln - " + rupiah(cic) + "/bln";
    $("simFold").classList.toggle("open", state.openSim);
  }
  function waLink(custom) {
    const sp = salesPerson();
    const target = routeToSales() ? sp.wa : D.waNumber;
    let msg = custom;
    if (!msg) {
      msg = "Halo " + D.dealer + ", saya tertarik " + U.name + " " + state.variant.label + " promo " + D.monthLabel + ".";
      if (state.color) msg += "\nWarna: " + state.color.name + ".";
      if (company) msg += "\nSaya karyawan " + company.name + ".";
      else if (segmentApplies()) msg += "\nSaya termasuk: " + state.segment.label + ".";
      if (src.sales) msg += "\n(Sales: " + (sp ? sp.name : src.sales) + ")";
    }
    return "https://wa.me/" + target + "?text=" + encodeURIComponent(msg);
  }
  function renderCTA() {
    const b = $("wa"); b.href = waLink(); b.onclick = () => track("wa_click");
    $("waT").textContent = routeToSales() ? "Chat " + salesPerson().name : "Tanya via WhatsApp";
    $("waS").textContent = state.variant.label + (state.color ? " - " + state.color.name : "");
    const e = $("waE");
    e.href = waLink("Halo " + D.dealer + ", promo " + U.name + " bulan ini apa saja?");
    e.onclick = () => track("wa_click_expired");
  }
  function renderStatic() {
    $("upd").textContent = new Date(D.lastUpdated).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    // chip hanya tampil bila membawa informasi berguna (perusahaan / nama sales)
    let chip = "";
    if (company) chip = "Khusus karyawan " + company.name;
    else if (routeToSales()) chip = "Dilayani " + salesPerson().name;
    $("srcChip").style.display = chip ? "" : "none";
    $("srcTxt").textContent = chip;
    const dl = daysLeft(), cd = $("cd");
    if (dl > 0 && dl <= 7) { cd.style.display = ""; cd.textContent = "Berakhir " + dl + " hari lagi"; }
    if (dl <= 0) $("exp").classList.add("show");
  }
  /* ---------- Perbesar foto ---------- */
  function lbList() { return colorsFor(state.variant); }
  function lbRender() {
    const lst = lbList(), i = lst.indexOf(state.color);
    $("lbImg").src = asset(currentPhoto() || "");
    $("lbImg").alt = U.name + (state.color ? " warna " + state.color.name : "");
    $("lbNm").textContent = state.color ? state.color.name : U.name;
    // kalau warna tidak terikat tipe, jangan mengaku khusus tipe itu
    const tied = HINTS.length && hintFor(state.variant);
    $("lbSub").textContent = (tied ? "Tipe " + state.variant.label.split("\u00b7")[0].trim()
                                   : "Semua warna tersedia")
      + (lst.length > 1 ? "  \u00b7  " + (i + 1) + " dari " + lst.length : "");
    const multi = lst.length > 1;
    $("lbPrev").style.display = multi ? "" : "none";
    $("lbNext").style.display = multi ? "" : "none";
    const row = $("lbRow"); row.innerHTML = "";
    if (multi) lst.forEach(c => {
      const b = document.createElement("button");
      b.className = "sw" + (state.color === c ? " active" : "") + (c.hex2 ? " dual" : "");
      b.setAttribute("aria-label", c.name);
      if (c.hex2) { b.style.setProperty("--c1", c.hex); b.style.setProperty("--c2", c.hex2); }
      else b.style.background = c.hex;
      b.onclick = () => { state.color = c; lbRender(); renderAll(); };
      row.appendChild(b);
    });
  }
  function lbStep(d) {
    const lst = lbList(); if (lst.length < 2) return;
    const i = (lst.indexOf(state.color) + d + lst.length) % lst.length;
    state.color = lst[i]; lbRender(); renderAll();
  }
  function lbOpen() {
    if (!currentPhoto()) return;
    lbRender(); $("lb").classList.add("show");
    document.body.style.overflow = "hidden"; track("perbesar_foto");
  }
  function lbClose() { $("lb").classList.remove("show"); document.body.style.overflow = ""; }
  $("pw").onclick = lbOpen;
  $("lbX").onclick = lbClose;
  $("lbPrev").onclick = () => lbStep(-1);
  $("lbNext").onclick = () => lbStep(1);
  $("lbStage").onclick = e => { if (e.target.id === "lbStage") lbClose(); };
  document.addEventListener("keydown", e => {
    if (!$("lb").classList.contains("show")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbStep(-1);
    if (e.key === "ArrowRight") lbStep(1);
  });
  // geser kiri/kanan di layar sentuh
  let tx = 0, ty = 0;
  $("lbStage").addEventListener("touchstart", e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  $("lbStage").addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) lbStep(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- Lokasi & jam buka ---------- */
  const SR = D.showroom || {};
  const srHours = () => (SR.hours || []).filter(h => h && h.d && h.h);
  function locHtml() {
    let s = "";
    if (SR.name) s += '<div class="nm">' + SR.name + "</div>";
    s += '<div class="ad">' + SR.address + "</div>";
    const hrs = srHours();
    if (hrs.length) s += '<div class="hr">' + hrs.map(h =>
      '<div class="r"><span class="d">' + h.d + '</span><span class="h">' + h.h + "</span></div>").join("") + "</div>";
    if (SR.note) s += '<div class="nt">' + SR.note + "</div>";
    return s;
  }
  function renderLoc() {
    if (!SR.address) return;
    $("locSec").style.display = "";
    let s = locHtml();
    if (SR.mapUrl) s += '<a class="mp" href="' + SR.mapUrl + '" target="_blank" rel="noopener">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1116 0z"/><circle cx="12" cy="10" r="2.6"/></svg>Buka di Google Maps</a>';
    $("locBox").innerHTML = s;
    const a = $("locBox").querySelector("a.mp");
    if (a) a.onclick = () => track("buka_maps");
  }

  /* ---------- Ringkasan penawaran ---------- */
  const tglID = d => d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  function sumHtml() {
    const bg = baseGrossFor(state.variant), seg = segmentApplies();
    const disc = totalDiscount();
    const label = seg ? "Diskon khusus " + state.segment.label
                      : "Diskon " + D.monthLabel.split(" ")[0];
    const sub = seg ? "Menggantikan diskon umum, tidak digabung"
                    : ((discExpired() && U.baseNoteAfter != null ? U.baseNoteAfter : U.baseNote) || "");
    const gifts = (U.gifts || []).filter(g => g.stock);
    const ph = currentPhoto();
    const sp = routeToSales() ? salesPerson() : null;
    let s = '<div class="sc-hd"><img src="../logo-icon-light.png" alt=""><span class="sc-bn">Kecak <em>Motor</em></span>'
      + '<span class="sc-no">Ringkasan penawaran<br>' + tglID(new Date()) + "</span></div>"
      + '<div class="sc-ttl"><span class="k">Honda</span><h2>' + U.name.replace("Honda ", "") + "</h2>"
      + '<div class="vr">Tipe ' + state.variant.label.replace(" \u00b7 ", " \u00b7 ")
      + (state.color ? " \u00b7 " + state.color.name : "") + "</div></div>";
    if (ph) s += '<img class="sc-ph" src="' + asset(ph) + '" alt="">';
    // tanpa diskon, jangan tampilkan baris harga dua kali
    if (disc > 0) {
      s += '<div class="sc-tbl"><div class="sc-tr"><span class="l">Harga OTR Bali</span><span class="v">'
        + rupiah(state.variant.otr) + "</span></div>"
        + '<div class="sc-tr cut"><span class="l">' + label
        + (sub ? "<small>" + sub + "</small>" : "") + '</span><span class="v">&minus; ' + rupiah(disc) + "</span></div></div>";
    }
    s += '<div class="sc-net"><span class="l">'
      + (disc > 0 ? "Harga setelah diskon" : "Harga OTR Bali")
      + '<small>sudah termasuk PPN</small></span>'
      + '<span class="v">' + rupiah(netPrice()) + "</span></div>";
    if (company) s += '<div class="sc-sub">Harga khusus karyawan ' + company.name + ".</div>";
    if (sp) s += '<div class="sc-sub">Dilayani ' + sp.name + " \u00b7 " + sp.wa.replace(/^62/, "0") + "</div>";
    if (gifts.length) s += '<div class="sc-blk"><div class="h">Bonus</div><ul>'
      + gifts.map(g => "<li>" + g.label + (g.desc ? " \u2014 " + g.desc.toLowerCase() : "") + "</li>").join("")
      + "</ul></div>";
    if (SR.address) s += '<div class="sc-blk"><div class="h">Showroom</div><div class="loc" style="border:none;padding:0;background:none">'
      + locHtml() + "</div></div>";
    s += '<div class="sc-vld">Berlaku sampai ' + new Date(D.periodEnd + "T00:00:00")
      .toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
      + ".<br>Tunjukkan ringkasan ini saat datang ke showroom.</div>";
    s += '<div class="sc-ft">Harga tidak mengikat dan dapat berubah sewaktu-waktu. '
      + "Diskon tidak dapat digabung dengan program lain. "
      + "Ringkasan dibuat otomatis dari program resmi bulan berjalan.</div>";
    return s;
  }
  function sumOpen() {
    $("sc").innerHTML = sumHtml();
    $("ov").classList.add("show");
    document.body.style.overflow = "hidden";
    track("ringkasan");
  }
  function sumClose() { $("ov").classList.remove("show"); document.body.style.overflow = ""; }
  $("sumBtn").onclick = sumOpen;
  $("ovX").onclick = sumClose;
  $("ovWa").onclick = () => {
    const seg = segmentApplies();
    let m = "Halo " + D.dealer + ", ini ringkasan yang saya lihat di web:\n\n"
      + U.name + " \u2014 tipe " + state.variant.label + (state.color ? ", warna " + state.color.name : "") + "\n"
      + "OTR " + rupiah(state.variant.otr) + "\n";
    if (totalDiscount() > 0) m += "Diskon " + rupiah(totalDiscount())
      + (seg ? " (" + state.segment.label + ")" : "") + "\n";
    m += "Harga setelah diskon " + rupiah(netPrice()) + "\n"
      + "Berlaku sampai " + endDay() + " " + D.monthLabel + "\n\n"
      + "Mohon dikonfirmasi, terima kasih.";
    track("ringkasan_wa");
    window.open(waLink(m), "_blank", "noopener");
  };
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && $("ov").classList.contains("show")) sumClose();
  });

  function renderAll() { ensureColor(); renderPhoto(); renderColors(); renderVariants(); renderPrice(); renderSeg(); renderRows(); renderSim(); renderCTA(); }

  $("dp").addEventListener("input", e => { state.dpPct = e.target.value / 100; renderAll(); });
  $("segBtn").onclick = () => { state.openSeg = !state.openSeg; renderSeg(); if (state.openSeg) track("open_segmen"); };
  $("simBtn").onclick = () => { state.openSim = !state.openSim; renderSim(); if (state.openSim) track("open_simulasi"); };
  if (company) state.openSeg = true;
  renderStatic(); renderLoc(); renderAll(); track("scan");
})();
