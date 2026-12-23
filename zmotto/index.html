<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Zmotto · UDOM Study Hub</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
body{background:#f8fafc;color:#1e293b;line-height:1.5;min-height:100vh;display:flex;flex-direction:column;position:relative;overflow-x:hidden}
body::before{content:"";position:fixed;inset:0;background-image:url('assets/images/udom-main.jpg');background-repeat:no-repeat;background-position:center;background-size:cover;opacity:.10;filter:grayscale(12%) blur(.4px);z-index:-2;pointer-events:none}
body::after{content:"";position:fixed;inset:0;background:linear-gradient(135deg,rgba(248,250,252,.82),rgba(255,247,237,.65));z-index:-1;pointer-events:none}

#splash{position:fixed;inset:0;background:rgba(15,23,42,.96);z-index:9999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1.5rem;transition:opacity .5s ease, visibility .5s ease}
#splash.hidden{opacity:0;visibility:hidden}
.splash-logo{width:160px;height:160px;border-radius:50%;background:linear-gradient(135deg,#f97316,#dc2626);display:flex;align-items:center;justify-content:center;box-shadow:0 0 60px rgba(249,115,22,.65);animation:spinPulse 1.8s ease-in-out infinite;position:relative}
.splash-logo::before{content:"";position:absolute;inset:-12px;border-radius:50%;border:4px solid transparent;border-top-color:#fb923c;border-right-color:#f97316;animation:spin 1.2s linear infinite}
.splash-logo i{font-size:4.8rem;color:#fff;text-shadow:0 4px 16px rgba(0,0,0,.4)}
@keyframes spinPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes spin{to{transform:rotate(360deg)}}
.splash-text{color:#fff;font-size:1.4rem;font-weight:800;letter-spacing:.5px}
.splash-sub{color:#94a3b8;font-size:.88rem}

.sidebar{position:fixed;top:0;left:0;height:100vh;width:270px;background:#fff;box-shadow:4px 0 24px rgba(15,23,42,.15);transform:translateX(-100%);transition:transform .3s cubic-bezier(.22,1,.36,1);z-index:1500;display:flex;flex-direction:column;overflow-y:auto}
.sidebar.active{transform:translateX(0)}
.sidebar-header{display:flex;align-items:center;justify-content:space-between;padding:1.2rem 1.4rem;border-bottom:1px solid #e2e8f0}
.sidebar-logo{display:flex;align-items:center;gap:.6rem;cursor:pointer}
.sidebar-logo i{font-size:1.8rem;color:#f97316}
.sidebar-logo span{font-size:1.4rem;font-weight:800;background:linear-gradient(135deg,#f97316,#ea580c,#dc2626);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.sidebar-close{background:none;border:none;font-size:1.3rem;color:#64748b;cursor:pointer;padding:.4rem;border-radius:10px;transition:background .2s}
.sidebar-close:hover{background:#f1f5f9}
.sidebar ul{list-style:none;padding:.8rem 0;flex:1}
.sidebar li a{display:flex;align-items:center;gap:.9rem;padding:.85rem 1.4rem;font-size:.95rem;font-weight:600;color:#334155;text-decoration:none;transition:all .2s ease;border-left:4px solid transparent}
.sidebar li a i{width:1.4rem;font-size:1.1rem;color:#f97316}
.sidebar li a:hover{background:#fff7ed;color:#ea580c;border-left-color:#f97316}
.sidebar .nav-badge{background:#dc2626;color:#fff;font-size:.68rem;font-weight:800;padding:.1rem .5rem;border-radius:20px;margin-left:auto}
.sidebar-footer{padding:1rem 1.4rem;border-top:1px solid #e2e8f0}
.logout-side-btn{display:flex;align-items:center;justify-content:center;gap:.6rem;width:100%;padding:.75rem 1rem;border:none;border-radius:14px;background:#fee2e2;color:#b91c1c;font-weight:700;font-size:.9rem;cursor:pointer;transition:all .2s ease}
.logout-side-btn:hover{background:#fecaca;transform:translateY(-1px)}
.sidebar-overlay{position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:1400;display:none;backdrop-filter:blur(2px)}
.sidebar-overlay.active{display:block}

.orb{position:fixed;border-radius:50%;filter:blur(70px);z-index:-1;pointer-events:none;animation:floatOrb 14s ease-in-out infinite alternate}
.orb-1{width:340px;height:340px;background:rgba(249,115,22,.28);top:-80px;left:-80px}
.orb-2{width:420px;height:420px;background:rgba(56,189,248,.22);bottom:-120px;right:-100px;animation-delay:-5s}
.orb-3{width:260px;height:260px;background:rgba(168,85,247,.18);top:40%;left:65%;animation-delay:-9s}
@keyframes floatOrb{0%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-35px) scale(1.08)}100%{transform:translate(-25px,25px) scale(.96)}}

.wrapper{max-width:1280px;margin:0 auto;padding:0 2rem;width:100%;position:relative;z-index:1}
.header{position:sticky;top:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;padding:1rem 0;margin-bottom:1.5rem;flex-wrap:wrap;gap:1rem;background:rgba(248,250,252,.88);backdrop-filter:blur(14px);border-bottom:1px solid rgba(226,232,240,.7)}
.logo-area{display:flex;align-items:center;gap:.5rem;cursor:pointer}
.logo-icon{font-size:2.2rem;color:#f97316;filter:drop-shadow(0 2px 8px rgba(249,115,22,.45));animation:flamePulse 2.4s ease-in-out infinite}
@keyframes flamePulse{0%,100%{transform:scale(1) rotate(-2deg)}50%{transform:scale(1.12) rotate(3deg)}}
.logo-text{font-size:1.9rem;font-weight:800;letter-spacing:-.6px;background:linear-gradient(135deg,#f97316,#ea580c,#dc2626);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.header-right{display:flex;align-items:center;gap:.7rem}
.user-chip{display:none;align-items:center;gap:.5rem;background:rgba(255,255,255,.85);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.95);padding:.35rem .9rem;border-radius:40px;font-size:.85rem;font-weight:600;color:#1e293b;box-shadow:0 4px 12px rgba(0,0,0,.04)}
.user-chip i{color:#f97316}
.user-chip .role{font-size:.7rem;text-transform:uppercase;letter-spacing:.5px;background:#f97316;color:#fff;padding:.15rem .55rem;border-radius:20px}
.menu-toggle{background:rgba(255,255,255,.85);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.95);font-size:1.7rem;color:#1e293b;cursor:pointer;padding:.35rem .75rem;border-radius:14px;transition:all .25s ease;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.05)}
.menu-toggle:hover{background:#fff;transform:scale(1.05)}

.main-content{padding-bottom:2rem}
.view{display:none}
.view.active{display:block;animation:fadeView .4s ease both}
@keyframes fadeView{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}

.hero{position:relative;border-radius:36px;overflow:hidden;margin:.5rem 0 2.5rem;min-height:440px;display:flex;align-items:center;box-shadow:0 30px 70px -20px rgba(15,23,42,.35);border:1px solid rgba(255,255,255,.5)}
.hero-bg{position:absolute;inset:0;background-image:url('assets/images/udom-main.jpg');background-size:cover;background-position:center;transform:scale(1.03);animation:slowZoom 18s ease-in-out infinite alternate}
@keyframes slowZoom{from{transform:scale(1.03)}to{transform:scale(1.12)}}
.hero-overlay{position:absolute;inset:0;background:linear-gradient(100deg,rgba(15,23,42,.82) 0%,rgba(15,23,42,.55) 45%,rgba(249,115,22,.28) 100%)}
.hero-content{position:relative;z-index:2;padding:3rem 2.8rem;max-width:620px;color:#fff}
.hero-tag{display:inline-flex;align-items:center;gap:.45rem;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(8px);color:#fff;font-size:.78rem;font-weight:700;letter-spacing:.7px;text-transform:uppercase;padding:.35rem 1rem;border-radius:40px;margin-bottom:1.2rem}
.hero-tag i{color:#fb923c}
.hero-content h1{font-size:2.9rem;font-weight:800;line-height:1.12;letter-spacing:-1.2px;margin-bottom:1rem;text-shadow:0 4px 20px rgba(0,0,0,.35)}
.hero-content h1 span{background:linear-gradient(135deg,#fb923c,#f97316,#fbbf24);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-content p{font-size:1.08rem;color:#e2e8f0;max-width:500px;margin-bottom:1.8rem;line-height:1.6}
.hero-actions{display:flex;gap:.9rem;flex-wrap:wrap}
.hero-btn{display:inline-flex;align-items:center;gap:.55rem;padding:.85rem 1.7rem;border-radius:40px;font-size:.98rem;font-weight:700;text-decoration:none;cursor:pointer;border:none;transition:all .25s ease}
.hero-btn.primary{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;box-shadow:0 14px 28px -8px rgba(249,115,22,.7)}
.hero-btn.primary:hover{transform:translateY(-3px)}
.hero-btn.ghost{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.45);backdrop-filter:blur(8px)}
.hero-btn.ghost:hover{background:rgba(255,255,255,.25);transform:translateY(-3px)}
.stats-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1rem;margin-bottom:2.8rem}
.stat{background:rgba(255,255,255,.6);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.85);border-radius:24px;padding:1.2rem 1rem;text-align:center;box-shadow:0 12px 28px -12px rgba(15,23,42,.12);transition:transform .25s ease}
.stat:hover{transform:translateY(-4px)}
.stat i{font-size:1.5rem;color:#f97316;margin-bottom:.4rem;background:#fff7ed;width:52px;height:52px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center}
.stat h4{font-size:1.35rem;font-weight:800;color:#0f172a}
.stat p{font-size:.8rem;color:#64748b;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
.section-head{text-align:center;margin-bottom:1.8rem}
.section-head h2{font-size:2rem;font-weight:800;color:#0f172a;letter-spacing:-.6px;margin-bottom:.35rem}
.section-head p{color:#64748b;font-size:.95rem}
.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1.2rem;margin-bottom:3rem}
.gallery-item{position:relative;border-radius:28px;overflow:hidden;height:220px;box-shadow:0 18px 36px -16px rgba(15,23,42,.35);border:3px solid rgba(255,255,255,.75);cursor:pointer;transition:transform .3s ease;background:#e2e8f0}
.gallery-item img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.22,1,.36,1);display:block}
.gallery-item:hover{transform:translateY(-6px)}
.gallery-item:hover img{transform:scale(1.09)}
.gallery-caption{position:absolute;inset:auto 0 0 0;padding:1rem 1.1rem .9rem;background:linear-gradient(to top,rgba(15,23,42,.85),transparent);color:#fff;font-size:.88rem;font-weight:700;display:flex;align-items:center;gap:.45rem;opacity:0;transform:translateY(8px);transition:all .3s ease}
.gallery-item:hover .gallery-caption{opacity:1;transform:translateY(0)}
.gallery-caption i{color:#fb923c}

.login-card{width:100%;max-width:460px;margin:0 auto;background:rgba(255,255,255,.55);backdrop-filter:blur(22px) saturate(160%);border-radius:36px;padding:2.3rem 2.2rem 2rem;box-shadow:0 30px 60px -15px rgba(15,23,42,.25);border:1px solid rgba(255,255,255,.8);position:relative;overflow:hidden}
.login-card::before{content:"";position:absolute;top:-60%;left:-60%;width:60%;height:220%;background:linear-gradient(100deg,transparent 20%,rgba(255,255,255,.55) 50%,transparent 80%);transform:rotate(25deg);animation:glassSweep 7s ease-in-out infinite;pointer-events:none}
@keyframes glassSweep{0%{left:-70%;opacity:0}15%{opacity:.7}50%{left:130%;opacity:.7}65%{opacity:0}100%{left:130%;opacity:0}}
.auth-tabs{display:flex;background:rgba(255,255,255,.55);border-radius:40px;padding:.3rem;margin-bottom:1.5rem;border:1px solid rgba(255,255,255,.9);position:relative;z-index:2}
.auth-tab{flex:1;padding:.65rem 1rem;border:none;background:transparent;font-size:.95rem;font-weight:700;color:#64748b;cursor:pointer;border-radius:40px;transition:all .28s ease}
.auth-tab.active{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;box-shadow:0 8px 18px -4px rgba(249,115,22,.55)}
.auth-pane{display:none}
.auth-pane.active{display:block;animation:fadeView .4s ease both}
.login-header{text-align:center;margin-bottom:1.4rem}
.login-badge{display:inline-flex;align-items:center;gap:.45rem;background:rgba(249,115,22,.14);border:1px solid rgba(249,115,22,.35);color:#c2410c;font-size:.78rem;font-weight:700;letter-spacing:.6px;text-transform:uppercase;padding:.3rem .95rem;border-radius:40px;margin-bottom:.8rem}
.login-header h2{font-size:1.75rem;font-weight:800;letter-spacing:-.6px;color:#0f172a;margin-bottom:.25rem}
.login-header p{font-size:.9rem;color:#475569}
.field{margin-bottom:.95rem;position:relative}
.field label{display:block;font-size:.8rem;font-weight:600;color:#334155;margin-bottom:.3rem;padding-left:.2rem}
.input-wrap{position:relative;display:flex;align-items:center}
.input-wrap i{position:absolute;left:1.05rem;color:#f97316;font-size:.95rem;pointer-events:none}
.input-wrap input,.input-wrap select,.input-wrap textarea{width:100%;padding:.82rem 1rem .82rem 2.7rem;border-radius:16px;border:1.5px solid rgba(255,255,255,.9);background:rgba(255,255,255,.65);font-size:.93rem;color:#0f172a;outline:none;transition:all .25s ease;box-shadow:0 4px 12px rgba(0,0,0,.03)}
.input-wrap textarea{padding-left:2.7rem;resize:vertical;min-height:80px}
.input-wrap input:focus,.input-wrap select:focus,.input-wrap textarea:focus{border-color:#f97316;background:#fff;box-shadow:0 0 0 4px rgba(249,115,22,.16)}
.input-wrap.no-icon input,.input-wrap.no-icon select,.input-wrap.no-icon textarea{padding-left:1rem}
.eye-toggle{position:absolute;right:1rem;top:50%;transform:translateY(-50%);color:#94a3b8;cursor:pointer;font-size:1rem;transition:color .2s;background:none;border:none;padding:.25rem;display:flex;align-items:center;justify-content:center}
.eye-toggle:hover{color:#f97316}
.eye-toggle:focus{outline:none}
.strength{margin-top:.4rem;height:6px;border-radius:10px;background:rgba(148,163,184,.25);overflow:hidden}
.strength-bar{height:100%;width:0%;border-radius:10px;transition:width .35s ease,background .35s ease}
.strength-text{font-size:.7rem;font-weight:600;margin-top:.25rem;padding-left:.2rem;color:#64748b}
.form-row{display:flex;align-items:center;justify-content:space-between;margin:.15rem 0 1.15rem;font-size:.83rem}
.remember{display:flex;align-items:center;gap:.45rem;color:#475569;cursor:pointer}
.remember input{accent-color:#f97316;width:16px;height:16px}
.forgot{color:#ea580c;font-weight:600;text-decoration:none;font-size:.83rem}
.login-btn{width:100%;padding:.88rem 1.2rem;border:none;border-radius:18px;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;font-size:1rem;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.55rem;box-shadow:0 14px 28px -8px rgba(249,115,22,.55);transition:all .25s ease}
.login-btn:hover{transform:translateY(-2px)}
.login-btn:disabled{opacity:.7;cursor:not-allowed}
.divider{display:flex;align-items:center;gap:.8rem;margin:1.2rem 0 .9rem;color:#94a3b8;font-size:.73rem;font-weight:600;text-transform:uppercase;letter-spacing:.8px}
.divider::before,.divider::after{content:"";flex:1;height:1px;background:rgba(148,163,184,.35)}
.social-row{display:flex;gap:.75rem}
.social-btn{flex:1;display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.68rem;border-radius:15px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.58);color:#1e293b;font-size:.86rem;font-weight:600;cursor:pointer;transition:all .25s ease;text-decoration:none;min-height:44px}
.social-btn:hover{background:#fff;transform:translateY(-2px)}
.social-btn.google i{color:#ea4335}
.social-btn.phone i{color:#f97316}
#googleBtn{overflow:hidden;display:flex;align-items:center;justify-content:center}
#googleBtn iframe{max-width:100%!important}
.signup-note{text-align:center;margin-top:1.1rem;font-size:.86rem;color:#475569}
.signup-note a{color:#ea580c;font-weight:700;cursor:pointer;text-decoration:none}
.terms{display:flex;align-items:flex-start;gap:.5rem;font-size:.78rem;color:#475569;margin:.3rem 0 1.05rem;line-height:1.4}
.terms input{accent-color:#f97316;width:15px;height:15px;margin-top:.15rem}
.phone-panel{display:none;margin-top:1rem}
.phone-panel.active{display:block}
.otp-hint{background:rgba(249,115,22,.12);border:1px dashed rgba(249,115,22,.5);color:#9a3412;font-size:.82rem;padding:.55rem .85rem;border-radius:12px;margin-bottom:.9rem;text-align:center;font-weight:600}
.otp-input{letter-spacing:8px;font-size:1.1rem !important;text-align:center;padding-left:1rem !important}
.resend-row{display:flex;align-items:center;justify-content:center;margin-top:.6rem;font-size:.82rem;color:#64748b;gap:.4rem}
.resend-btn{background:none;border:none;color:#ea580c;font-weight:700;cursor:pointer;font-size:.82rem;text-decoration:none;padding:.2rem .3rem}
.resend-btn:hover{text-decoration:underline}
.resend-btn:disabled{color:#94a3b8;cursor:not-allowed;text-decoration:none}

.dash-header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem}
.dash-header h2{font-size:1.7rem;font-weight:800;color:#0f172a}
.dash-header p{color:#64748b;font-size:.9rem}
.dash-tabs{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.5rem}
.dash-tab{padding:.55rem 1.2rem;border-radius:40px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.6);font-weight:700;font-size:.88rem;color:#475569;cursor:pointer;transition:all .25s ease}
.dash-tab.active{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;border-color:transparent;box-shadow:0 8px 18px -4px rgba(249,115,22,.55)}
.card{background:rgba(255,255,255,.72);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.9);border-radius:26px;padding:1.5rem;box-shadow:0 14px 32px -14px rgba(15,23,42,.15)}
.card h3{font-size:1.15rem;font-weight:800;margin-bottom:1rem;color:#0f172a}
.filter-bar{display:flex;gap:.7rem;flex-wrap:wrap;margin-bottom:1.4rem;align-items:flex-end}
.filter-bar .input-wrap{flex:1 1 170px}
.filter-bar .input-wrap.no-icon select,.filter-bar .input-wrap.no-icon input{padding-left:.9rem}
.tag-row{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.3rem}
.tag-pill{padding:.35rem .8rem;border-radius:20px;border:1px solid #e2e8f0;background:#fff;font-size:.78rem;font-weight:700;color:#475569;cursor:pointer;transition:all .2s}
.tag-pill:hover{background:#fff7ed;border-color:#fed7aa;color:#ea580c}
.tag-pill.active{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;border-color:transparent;box-shadow:0 6px 14px -4px rgba(249,115,22,.5)}

.material-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.2rem}
.material-card{background:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.95);border-radius:22px;padding:1.2rem;box-shadow:0 12px 28px -14px rgba(15,23,42,.18);transition:transform .25s ease;display:flex;flex-direction:column;gap:.6rem}
.material-card:hover{transform:translateY(-4px)}
.material-top{display:flex;align-items:center;justify-content:space-between;gap:.5rem}
.badge{font-size:.68rem;font-weight:800;letter-spacing:.5px;text-transform:uppercase;padding:.22rem .65rem;border-radius:20px}
.badge.past_paper{background:#dbeafe;color:#1d4ed8}
.badge.slide{background:#ede9fe;color:#6d28d9}
.badge.ue_solved{background:#dcfce7;color:#15803d}
.badge.status-pending{background:#fef3c7;color:#b45309}
.badge.status-approved{background:#dcfce7;color:#15803d}
.badge.status-rejected{background:#fee2e2;color:#b91c1c}
.material-card h4{font-size:1rem;font-weight:800;color:#0f172a;line-height:1.3}
.material-meta{font-size:.78rem;color:#64748b;display:flex;flex-wrap:wrap;gap:.45rem}
.material-desc{font-size:.84rem;color:#475569;line-height:1.45}
.material-actions{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:auto;padding-top:.6rem}
.btn-sm{display:inline-flex;align-items:center;gap:.35rem;padding:.42rem .85rem;border-radius:14px;font-size:.78rem;font-weight:700;cursor:pointer;border:1px solid #e2e8f0;background:#fff;color:#1e293b;text-decoration:none;transition:all .2s}
.btn-sm:hover{background:#fff7ed;border-color:#fed7aa;color:#ea580c}
.btn-sm.primary{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;border:none}
.btn-sm.danger{background:#fee2e2;color:#b91c1c;border-color:#fecaca}
.btn-sm.success{background:#dcfce7;color:#15803d;border-color:#bbf7d0}
.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:1rem;margin-bottom:1.6rem}
.stat-mini{background:rgba(255,255,255,.75);border:1px solid rgba(255,255,255,.95);border-radius:20px;padding:1rem;text-align:center}
.stat-mini h4{font-size:1.5rem;font-weight:800;color:#f97316}
.stat-mini p{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:#64748b}
.table-wrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:.85rem}
th,td{padding:.65rem .7rem;text-align:left;border-bottom:1px solid rgba(148,163,184,.2)}
th{font-size:.72rem;text-transform:uppercase;letter-spacing:.5px;color:#64748b}
td{color:#1e293b}

.announce-card{background:rgba(255,255,255,.85);border:1px solid rgba(255,255,255,.95);border-radius:22px;padding:1.3rem;box-shadow:0 12px 28px -14px rgba(15,23,42,.18);display:flex;flex-direction:column;gap:.6rem;border-left:5px solid #f97316}
.announce-card h4{font-size:1.05rem;font-weight:800;color:#0f172a}
.announce-meta{font-size:.75rem;color:#64748b;display:flex;gap:.7rem;flex-wrap:wrap}
.announce-body{font-size:.9rem;color:#334155;line-height:1.55;white-space:pre-wrap}
.announce-actions{display:flex;gap:.5rem;margin-top:.4rem}

.upload-progress{margin-top:.6rem}
.upload-progress-bar-wrap{height:10px;background:#e2e8f0;border-radius:10px;overflow:hidden}
.upload-progress-bar{height:100%;width:0%;background:linear-gradient(90deg,#f97316,#ea580c);transition:width .3s ease}
.upload-progress-text{font-size:.78rem;color:#64748b;margin-top:.3rem;text-align:center;font-weight:600}

.toast{position:fixed;top:1.2rem;left:50%;transform:translateX(-50%) translateY(-120%);background:#0f172a;color:#fff;padding:.78rem 1.35rem;border-radius:40px;font-size:.88rem;font-weight:600;z-index:2000;box-shadow:0 12px 30px rgba(0,0,0,.25);transition:transform .35s cubic-bezier(.22,1,.36,1)}
.toast.show{transform:translateX(-50%) translateY(0)}
.toast.error{background:#b91c1c}
.toast.success{background:#15803d}
.toast.announce{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff}

.footer{margin-top:2rem;padding:1.8rem 1.5rem 1.4rem;text-align:center;border-top:1px solid rgba(255,255,255,.7);color:#334155;background:rgba(255,255,255,.42);backdrop-filter:blur(10px);border-radius:28px 28px 0 0;display:flex;flex-direction:column;gap:.35rem;font-size:.92rem}
.footer i{color:#f97316;margin-right:5px}
.footer .credit{font-weight:700;color:#0f172a}
.whatsapp-float{position:fixed;bottom:2rem;right:2rem;background:#25D366;color:white;width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2.1rem;box-shadow:0 10px 25px rgba(37,211,102,.45);z-index:1000;text-decoration:none;border:2px solid rgba(255,255,255,.7);animation:floatWobble 3.2s ease-in-out infinite}
@keyframes floatWobble{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.whatsapp-float:hover{background:#128C7E;transform:scale(1.12) translateY(-4px)}
.whatsapp-float::after{content:"Chat with us";position:absolute;right:75px;background:#1e293b;color:white;font-size:.8rem;padding:6px 14px;border-radius:40px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s;font-weight:500}
.whatsapp-float:hover::after{opacity:1}

@media (max-width:780px){.hero-content{padding:2.2rem 1.6rem}.hero-content h1{font-size:2rem}.hero{min-height:380px}}
@media (max-width:640px){.wrapper{padding:0 1.1rem}.logo-text{font-size:1.55rem}.logo-icon{font-size:1.9rem}.hero{min-height:330px;border-radius:28px}.hero-content h1{font-size:1.75rem}.login-card{padding:1.9rem 1.35rem 1.6rem;border-radius:30px}.whatsapp-float{width:56px;height:56px;font-size:1.8rem;bottom:1.4rem;right:1.4rem}.whatsapp-float::after{display:none}}
</style>
</head>
<body>

<div id="splash">
<div class="splash-logo"><i class="fas fa-fire"></i></div>
<div class="splash-text">Zmotto</div>
<div class="splash-sub">Loading UDOM Study Hub...</div>
</div>

<div class="orb orb-1"></div>
<div class="orb orb-2"></div>
<div class="orb orb-3"></div>

<div class="sidebar-overlay" id="sidebarOverlay"></div>

<aside class="sidebar" id="sidebar">
<div class="sidebar-header">
<div class="sidebar-logo" id="sidebarLogo">
<i class="fas fa-fire"></i>
<span>zmotto</span>
</div>
<button class="sidebar-close" id="sidebarClose"><i class="fas fa-times"></i></button>
</div>
<ul>
<li><a href="#" data-nav="home"><i class="fas fa-house"></i> Home</a></li>
<li><a href="#" data-nav="gallery"><i class="fas fa-images"></i> UDOM Gallery</a></li>
<li><a href="#" data-nav="browse"><i class="fas fa-compass"></i> Explore Materials</a></li>
<li><a href="#" data-nav="announcements" id="navAnnouncements"><i class="fas fa-bullhorn"></i> Announcements <span class="nav-badge" id="announceBadge" style="display:none;">0</span></a></li>
<li><a href="#" data-nav="dashboard" id="navDashboard"><i class="fas fa-chart-line"></i> Dashboard</a></li>
<li><a href="#" data-nav="upload" id="navUpload"><i class="fas fa-cloud-arrow-up"></i> Upload Material</a></li>
<li><a href="#" data-nav="admin" id="navAdmin"><i class="fas fa-shield-halved"></i> Admin Panel <span class="nav-badge" id="pendingBadge" style="display:none;">0</span></a></li>
<li><a href="#" data-nav="auth" id="navAuth"><i class="fas fa-fire"></i> Sign In / Register</a></li>
</ul>
<div class="sidebar-footer">
<button class="logout-side-btn" id="logoutBtn" style="display:none;"><i class="fas fa-right-from-bracket"></i> Logout</button>
</div>
</aside>

<div class="wrapper">
<header class="header">
<div class="logo-area" id="logoHome">
<i class="fas fa-fire logo-icon"></i>
<span class="logo-text">zmotto</span>
</div>
<div class="header-right">
<div class="user-chip" id="userChip">
<i class="fas fa-user-circle"></i>
<span id="userName">User</span>
<span class="role" id="userRole">explorer</span>
</div>
<button class="menu-toggle" id="menuToggle" type="button" aria-label="Menu">
<i class="fas fa-bars"></i>
</button>
</div>
</header>

<div class="main-content">
<section class="view active" id="view-home">
<div class="hero">
<div class="hero-bg"></div>
<div class="hero-overlay"></div>
<div class="hero-content">
<div class="hero-tag"><i class="fas fa-graduation-cap"></i> University of Dodoma</div>
<h1>Your <span>study arsenal</span> at UDOM</h1>
<p>Past papers, lecture slides, and solved UE exams — all in one place. Built for students, by students.</p>
<div class="hero-actions">
<button class="hero-btn primary" id="heroJoin" type="button"><i class="fas fa-user-plus"></i> Join Zmotto</button>
<a href="#" class="hero-btn ghost" id="heroExplore" data-nav="browse"><i class="fas fa-compass"></i> Explore Resources</a>
</div>
</div>
</div>

<div class="stats-strip">
<div class="stat"><i class="fas fa-file-pdf"></i><h4>1,200+</h4><p>Past papers</p></div>
<div class="stat"><i class="fas fa-chalkboard"></i><h4>450+</h4><p>Slides</p></div>
<div class="stat"><i class="fas fa-lightbulb"></i><h4>300+</h4><p>UE solved</p></div>
<div class="stat"><i class="fas fa-users"></i><h4>5K+</h4><p>UDOM students</p></div>
</div>

<div id="gallery" style="margin-bottom:3rem;">
<div class="section-head">
<h2>📍 Life at UDOM</h2>
<p>Scenes from the University of Dodoma campus</p>
</div>
<div class="gallery">
<div class="gallery-item">
<img src="assets/images/udom-main.jpg" alt="UDOM main building" onerror="this.src='https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80'">
<div class="gallery-caption"><i class="fas fa-building"></i> Main Administration</div>
</div>
<div class="gallery-item">
<img src="assets/images/udom-campus.jpg" alt="UDOM campus" onerror="this.src='https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80'">
<div class="gallery-caption"><i class="fas fa-tree"></i> Green Campus</div>
</div>
<div class="gallery-item">
<img src="assets/images/udom-library.jpg" alt="UDOM library" onerror="this.src='https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80'">
<div class="gallery-caption"><i class="fas fa-book-open"></i> Library & Study Halls</div>
</div>
<div class="gallery-item">
<img src="assets/images/udom-students.jpg" alt="UDOM students" onerror="this.src='https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80'">
<div class="gallery-caption"><i class="fas fa-graduation-cap"></i> Graduation Day</div>
</div>
</div>
</div>
</section>

<section class="view" id="view-announcements">
<div class="dash-header">
<div><h2>📢 Announcements</h2><p>Taarifa na matangazo kutoka kwa Super Admin</p></div>
</div>

<div class="card" id="announceFormCard" style="display:none;margin-bottom:1.5rem;max-width:720px;">
<h3>➕ Publish new announcement</h3>
<form id="announceForm">
<div class="field"><label for="annTitle">Title</label><div class="input-wrap no-icon"><input type="text" id="annTitle" placeholder="e.g. New Past Papers Uploaded" required></div></div>
<div class="field"><label for="annMessage">Message</label><div class="input-wrap no-icon"><textarea id="annMessage" placeholder="Write the announcement..." required></textarea></div></div>
<button type="submit" class="login-btn" id="announceBtn"><i class="fas fa-bullhorn"></i> Publish announcement</button>
</form>
</div>

<div id="announceList" style="display:flex;flex-direction:column;gap:1rem;"></div>
</section>

<section class="view" id="view-auth">
<div class="login-card">
<div class="auth-tabs" id="authTabs">
<button type="button" class="auth-tab active" data-tab="login">Sign In</button>
<button type="button" class="auth-tab" data-tab="register">Create Account</button>
</div>

<div class="auth-pane active" id="pane-login">
<div class="login-header">
<div class="login-badge"><i class="fas fa-fire"></i> Member access</div>
<h2>Welcome back</h2>
<p>Sign in to unlock past papers, slides & solved UE</p>
</div>
<form id="loginForm" autocomplete="off">
<div class="field">
<label for="email">Email</label>
<div class="input-wrap"><i class="fas fa-envelope"></i><input type="text" id="email" placeholder="you@example.com" required></div>
</div>
<div class="field">
<label for="password">Password</label>
<div class="input-wrap"><i class="fas fa-lock"></i><input type="password" id="password" placeholder="••••••••" required style="padding-right:2.8rem;"><button type="button" class="eye-toggle" id="toggleLoginPassword" aria-label="Show password"><i class="fas fa-eye"></i></button></div>
</div>
<div class="form-row">
<label class="remember"><input type="checkbox"> Remember me</label>
<a href="#" class="forgot">Forgot password?</a>
</div>
<button type="submit" class="login-btn" id="loginBtn"><i class="fas fa-arrow-right-to-bracket"></i> Sign in</button>
</form>

<div class="divider">or continue with</div>
<div class="social-row">
<div id="googleBtn" class="social-btn google"></div>
<button type="button" class="social-btn phone" id="phoneBtn"><i class="fas fa-phone-alt"></i> Phone Number</button>
</div>

<div class="phone-panel" id="phonePanel">
<div id="otpHint" class="otp-hint" style="display:none;"></div>
<div class="field" id="phoneStep1">
<label for="phoneInput">Phone number</label>
<div class="input-wrap"><i class="fas fa-phone"></i><input type="tel" id="phoneInput" placeholder="0747 023 209"></div>
<button type="button" class="login-btn" id="sendOtpBtn" style="margin-top:.8rem;"><i class="fas fa-paper-plane"></i> Send OTP</button>
</div>
<div class="field" id="phoneStep2" style="display:none;">
<label for="otpInput">Enter 6-digit OTP</label>
<div class="input-wrap"><i class="fas fa-key"></i><input type="text" id="otpInput" name="otp" inputmode="numeric" pattern="[0-9]{6}" autocomplete="one-time-code" maxlength="6" class="otp-input" placeholder="------" required></div>
<button type="button" class="login-btn" id="verifyOtpBtn" style="margin-top:.8rem;"><i class="fas fa-check-circle"></i> Verify & Continue</button>
<div class="resend-row">
<span>Hukupata OTP?</span>
<button type="button" class="resend-btn" id="resendOtpBtn" disabled><i class="fas fa-rotate-right"></i> Resend OTP</button>
</div>
</div>
</div>
<p class="signup-note">New to Zmotto? <a id="gotoRegister">Create an account</a></p>
</div>

<div class="auth-pane" id="pane-register">
<div class="login-header">
<div class="login-badge"><i class="fas fa-user-plus"></i> Join Zmotto</div>
<h2>Create account</h2>
<p>Start as an Explorer — browse all approved materials</p>
</div>
<form id="registerForm" autocomplete="off">
<div class="field"><label for="regName">Full name</label><div class="input-wrap"><i class="fas fa-user"></i><input type="text" id="regName" placeholder="e.g. Sir Mbasha" required></div></div>
<div class="field"><label for="regEmail">Email address</label><div class="input-wrap"><i class="fas fa-envelope"></i><input type="email" id="regEmail" placeholder="you@example.com" required></div></div>
<div class="field"><label for="regPhone">Phone number</label><div class="input-wrap"><i class="fas fa-phone"></i><input type="tel" id="regPhone" placeholder="0747 023 209"></div></div>
<div class="field">
<label for="regPassword">Password</label>
<div class="input-wrap"><i class="fas fa-lock"></i><input type="password" id="regPassword" placeholder="Minimum 8 characters" required style="padding-right:2.8rem;"><button type="button" class="eye-toggle" id="toggleRegPassword" aria-label="Show password"><i class="fas fa-eye"></i></button></div>
<div class="strength"><div class="strength-bar" id="strengthBar"></div></div>
<div class="strength-text" id="strengthText">Use 8+ chars, letters & numbers</div>
</div>
<div class="field"><label for="regConfirm">Confirm password</label><div class="input-wrap"><i class="fas fa-lock-open"></i><input type="password" id="regConfirm" placeholder="Re-enter password" required style="padding-right:2.8rem;"><button type="button" class="eye-toggle" id="toggleRegConfirm" aria-label="Show password"><i class="fas fa-eye"></i></button></div></div>
<label class="terms"><input type="checkbox" id="regTerms" required><span>I agree to the Terms of Service and Privacy Policy.</span></label>
<button type="submit" class="login-btn" id="registerBtn"><i class="fas fa-user-plus"></i> Create account</button>
</form>
<p class="signup-note">Already have an account? <a id="gotoLogin">Sign in</a></p>
</div>
</div>
</section>

<section class="view" id="view-dashboard">
<div class="dash-header">
<div><h2>📊 My Dashboard</h2><p>Takwimu za materials zako na hali ya approval</p></div>
</div>
<div class="stats-grid" id="dashStats"></div>
<div class="card">
<h3>📌 Recent uploads</h3>
<div class="material-grid" id="dashRecent"></div>
</div>
</section>

<section class="view" id="view-browse">
<div class="dash-header">
<div><h2>📚 Explore materials</h2><p>Past papers, slides, and solved UE — searchable and filterable by college, year & semester.</p></div>
</div>

<div class="filter-bar">
<div class="input-wrap"><i class="fas fa-search"></i><input type="text" id="filterQ" placeholder="Search title, course, description..."></div>
<div class="input-wrap no-icon">
<select id="filterCategory">
<option value="">All Categories</option>
<option value="past_paper">Past papers</option>
<option value="slide">Slides</option>
<option value="ue_solved">UE solved</option>
</select>
</div>
<div class="input-wrap"><i class="fas fa-book"></i><input type="text" id="filterCourse" placeholder="Course Code (e.g. CS101)"></div>
<div class="input-wrap no-icon">
<select id="filterCollege">
<option value="">All Colleges</option>
<option value="COED">COED</option>
<option value="COBE">COBE</option>
<option value="COHSS">COHSS</option>
<option value="CNMS">CNMS</option>
<option value="COESE">COESE</option>
<option value="SONPH">SONPH</option>
<option value="CIVE">CIVE</option>
</select>
</div>
<div class="input-wrap no-icon">
<select id="filterSemester">
<option value="">All Semesters</option>
<option value="I">Semester I</option>
<option value="II">Semester II</option>
</select>
</div>
<button class="login-btn" id="filterBtn" style="width:auto;padding:.75rem 1.4rem;"><i class="fas fa-filter"></i> Filter</button>
</div>

<div class="card" style="margin-bottom:1.4rem;padding:1rem 1.2rem;">
<div style="font-size:.78rem;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:.5px;margin-bottom:.4rem;">Year (taggle filter)</div>
<div class="tag-row" id="yearTagRow">
<button type="button" class="tag-pill active" data-year="">All</button>
<button type="button" class="tag-pill" data-year="1st">1st</button>
<button type="button" class="tag-pill" data-year="2nd">2nd</button>
<button type="button" class="tag-pill" data-year="3rd">3rd</button>
<button type="button" class="tag-pill" data-year="4th">4th</button>
<button type="button" class="tag-pill" data-year="5th">5th</button>
</div>
</div>

<div class="material-grid" id="browseGrid"></div>
</section>

<section class="view" id="view-upload">
<div class="dash-header">
<div><h2>📤 Upload material</h2><p>Upload past papers, slides, or solved UE. New uploads auto-approve after 2 minutes if not reviewed.</p></div>
</div>
<div class="card" style="max-width:720px;">
<form id="uploadForm" enctype="multipart/form-data">
<div class="field"><label for="upTitle">Title</label><div class="input-wrap no-icon"><input type="text" id="upTitle" placeholder="e.g. Computer Networks — Final 2024" required></div></div>
<div class="field"><label for="upDesc">Description</label><div class="input-wrap no-icon"><textarea id="upDesc" placeholder="Short description"></textarea></div></div>
<div class="field"><label for="upCategory">Category</label><div class="input-wrap no-icon"><select id="upCategory" required><option value="past_paper">Past paper</option><option value="slide">Slide</option><option value="ue_solved">UE solved</option></select></div></div>
<div class="field"><label for="upCourse">Course Code</label><div class="input-wrap no-icon"><input type="text" id="upCourse" placeholder="e.g. CS101, ED101"></div></div>

<div class="field">
<label for="upCollege">College</label>
<div class="input-wrap no-icon">
<select id="upCollege">
<option value="">Select college</option>
<option value="COED">COED</option>
<option value="COBE">COBE</option>
<option value="COHSS">COHSS</option>
<option value="CNMS">CNMS</option>
<option value="COESE">COESE</option>
<option value="SONPH">SONPH</option>
<option value="CIVE">CIVE</option>
</select>
</div>
</div>

<div class="field">
<label>Year (taggle)</label>
<div class="tag-row" id="upYearTagRow">
<button type="button" class="tag-pill active" data-year="">Not set</button>
<button type="button" class="tag-pill" data-year="1st">1st</button>
<button type="button" class="tag-pill" data-year="2nd">2nd</button>
<button type="button" class="tag-pill" data-year="3rd">3rd</button>
<button type="button" class="tag-pill" data-year="4th">4th</button>
<button type="button" class="tag-pill" data-year="5th">5th</button>
</div>
</div>

<div class="field">
<label for="upSemester">Semester</label>
<div class="input-wrap no-icon">
<select id="upSemester">
<option value="">Select semester</option>
<option value="I">Semester I</option>
<option value="II">Semester II</option>
</select>
</div>
</div>

<div class="field">
<label for="upFile">File (PDF, DOCX, PPTX, image — max 25MB)</label>
<div class="input-wrap no-icon"><input type="file" id="upFile" required></div>
<div id="uploadProgress" class="upload-progress" style="display:none;">
<div class="upload-progress-bar-wrap"><div id="uploadProgressBar" class="upload-progress-bar"></div></div>
<div id="uploadProgressText" class="upload-progress-text">Uploading... 0%</div>
</div>
</div>
<button type="submit" class="login-btn" id="uploadBtn"><i class="fas fa-cloud-arrow-up"></i> Upload</button>
</form>
</div>
<div class="card" style="margin-top:1.5rem;">
<h3>🗂️ My uploads</h3>
<div class="material-grid" id="myUploadsGrid"></div>
</div>
</section>

<section class="view" id="view-admin">
<div class="dash-header">
<div><h2>🛡️ Super Admin Panel</h2><p>Approve materials, manage admins, and oversee the system.</p></div>
</div>
<div class="stats-grid" id="adminStats"></div>
<div class="dash-tabs">
<button class="dash-tab active" data-admin-tab="pending">⏳ Pending approval</button>
<button class="dash-tab" data-admin-tab="users">👥 Users</button>
<button class="dash-tab" data-admin-tab="create">➕ Create admin</button>
</div>
<div id="admin-tab-pending">
<div class="material-grid" id="pendingGrid"></div>
</div>
<div id="admin-tab-users" style="display:none;">
<div class="card">
<h3>👥 All users</h3>
<div class="table-wrap">
<table>
<thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Active</th><th>Actions</th></tr></thead>
<tbody id="usersTableBody"></tbody>
</table>
</div>
</div>
</div>
<div id="admin-tab-create" style="display:none;">
<div class="card" style="max-width:520px;">
<h3>➕ Create admin account</h3>
<form id="createAdminForm">
<div class="field"><label for="caName">Full name</label><div class="input-wrap no-icon"><input type="text" id="caName" required></div></div>
<div class="field"><label for="caEmail">Email</label><div class="input-wrap no-icon"><input type="email" id="caEmail" required></div></div>
<div class="field"><label for="caPhone">Phone</label><div class="input-wrap no-icon"><input type="tel" id="caPhone"></div></div>
<div class="field"><label for="caPassword">Password (8+ chars)</label><div class="input-wrap no-icon"><input type="password" id="caPassword" required></div></div>
<button type="submit" class="login-btn" id="createAdminBtn"><i class="fas fa-user-shield"></i> Create admin</button>
</form>
</div>
</div>
</section>
</div>

<footer class="footer">
<div><i class="fas fa-fire"></i> zmotto · your UDOM study companion</div>
<div class="credit">created by Sir Mbasha</div>
</footer>
</div>

<a href="https://wa.me/255747023209" class="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
<i class="fab fa-whatsapp"></i>
</a>

<div class="toast" id="toast"></div>
<script src="https://accounts.google.com/gsi/client" async defer></script>
<script src="assets/app.js?v=2030"></script>
</body>
</html>
