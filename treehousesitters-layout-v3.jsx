import { useState } from "react";

/* ─────────────────────────────────────────────────────────────────────────────
   TREEHOUSESITTERS — Landing Page Layout v3
   Reference: Basecamp.com editorial philosophy
   - Typography-first: huge serif headlines, direct conversational copy
   - Warm off-white (#f5f0e8) as base — almost no pure white full sections
   - Basecamp: numbered steps with big numerals, no icon cards
   - Basecamp: founder letter with personal signature
   - Basecamp: "YES" pattern for objection handling
   - Images are deliberate, not decorative — each slot annotated
   - Content = real TreehouseSitters site content
───────────────────────────────────────────────────────────────────────────── */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,500&family=DM+Sans:wght@400;500;600;700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg:       #f5f0e8;
  --bg-dark:  #ece6d8;
  --white:    #ffffff;
  --bark:     #2d1f0e;
  --soil:     #4a3520;
  --green:    #3d6b4a;
  --green-l:  #ebf4ee;
  --green-m:  #c2d9c8;
  --stone:    #7a6f64;
  --ash:      #c8bfb0;
  --yellow:   #f5e642;
  --serif:    'Lora', Georgia, serif;
  --sans:     'DM Sans', system-ui, sans-serif;
}
body { font-family: var(--sans); background: var(--bg); color: var(--bark); -webkit-font-smoothing: antialiased; }

/* NAV */
.nav { position:sticky;top:0;z-index:100;height:56px;background:var(--bg);border-bottom:1.5px solid var(--ash);display:flex;align-items:center; }
.nav-in { max-width:1080px;margin:0 auto;width:100%;padding:0 32px;display:flex;align-items:center;justify-content:space-between; }
.logo { display:flex;align-items:center;gap:8px;font-family:var(--serif);font-size:16px;font-weight:700;color:var(--bark);letter-spacing:-.02em;cursor:pointer; }
.logo-mark { width:28px;height:28px;border-radius:7px;background:var(--green);display:flex;align-items:center;justify-content:center;font-size:13px; }
.nav-r { display:flex;align-items:center;gap:4px; }
.nav-txt { background:none;border:none;cursor:pointer;padding:7px 14px;font-size:14px;font-weight:500;color:var(--stone);font-family:var(--sans);border-radius:7px;transition:background .15s,color .15s; }
.nav-txt:hover { background:var(--bg-dark);color:var(--bark); }
.nav-cta { background:var(--green);color:#fff;border:none;cursor:pointer;padding:9px 20px;font-size:14px;font-weight:700;font-family:var(--sans);border-radius:8px;transition:opacity .15s;letter-spacing:-.01em; }
.nav-cta:hover { opacity:.88; }

/* TRUST BAR */
.tbar { background:var(--white);border-bottom:1.5px solid var(--ash);padding:11px 32px; }
.tbar-in { max-width:1080px;margin:0 auto;display:flex; }
.titem { flex:1;text-align:center;padding:3px 12px;border-right:1px solid var(--ash); }
.titem:last-child { border-right:none; }
.tval { font-family:var(--serif);font-size:18px;font-weight:700;color:var(--bark);display:block;margin-bottom:1px; }
.tlbl { font-size:11px;color:var(--stone); }

/* SECTIONS */
.sec { padding:80px 32px; }
.sec-sm { padding:52px 32px; }
.s-dark { background:var(--bark); }
.s-white { background:var(--white); }
.s-warm { background:var(--bg-dark); }
.s-sage { background:#e6efe7; }
.inner { max-width:1080px;margin:0 auto; }
.inner-md { max-width:760px;margin:0 auto; }
.inner-sm { max-width:560px;margin:0 auto; }

/* TYPE SCALE */
.eyebrow { font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--green);margin-bottom:14px;display:block; }
.eyebrow-light { color:var(--green-m); }
.display { font-family:var(--serif);font-size:clamp(40px,5.5vw,70px);font-weight:700;line-height:1.06;letter-spacing:-.03em;color:var(--bark); }
.display em { font-style:italic;color:var(--green); }
.display-white { color:#fff; }
.headline { font-family:var(--serif);font-size:clamp(26px,3.5vw,42px);font-weight:700;line-height:1.12;letter-spacing:-.025em;color:var(--bark); }
.headline-white { color:#fff; }
.h3 { font-family:var(--serif);font-size:clamp(18px,2.5vw,24px);font-weight:700;line-height:1.2;letter-spacing:-.02em;color:var(--bark); }
.body-lg { font-size:18px;color:var(--stone);line-height:1.65; }
.body { font-size:15px;color:var(--stone);line-height:1.65; }
.body-dark { color:rgba(255,255,255,.65); }
.hl { background:var(--yellow);padding:1px 5px;border-radius:3px;color:var(--bark); }

/* HERO CHAT INPUT */
.hero-chat {
  max-width: 520px; margin: 0 auto 44px;
  display: flex; gap: 0;
  background: var(--white);
  border: 2px solid var(--ash);
  border-radius: 14px; overflow: hidden;
  box-shadow: 0 4px 24px rgba(45,31,14,.09);
  transition: border-color .2s;
}
.hero-chat:focus-within { border-color: var(--green); }
.hero-input {
  flex: 1; border: none; outline: none;
  padding: 16px 20px; font-size: 15px;
  font-family: var(--sans); color: var(--bark);
  background: transparent;
}
.hero-input::placeholder { color: var(--stone); }
.hero-send {
  background: var(--green); border: none; cursor: pointer;
  padding: 0 20px; margin: 6px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  transition: opacity .15s; flex-shrink: 0;
}
.hero-send:hover { opacity: .85; }

/* HERO MINI STEPS */
.hero-steps {
  display: flex; gap: 0;
  max-width: 600px; margin: 0 auto;
  text-align: left;
  border-top: 1.5px solid var(--ash);
  padding-top: 28px;
}
.hero-step { flex: 1; padding: 0 24px; border-left: 1.5px solid var(--ash); }
.hero-step:first-child { border-left: none; padding-left: 0; }
.hs-num {
  font-family: var(--serif); font-size: 36px; font-weight: 700;
  color: var(--ash); line-height: 1; margin-bottom: 8px;
}
.hs-title { font-size: 13px; font-weight: 700; color: var(--bark); margin-bottom: 5px; line-height: 1.3; }
.hs-body { font-size: 12px; color: var(--stone); line-height: 1.6; }

/* IMAGE PLACEHOLDERS */
.img-slot { display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;width:100%; }
.img-ico { font-size:26px;opacity:.35; }
.img-lbl { font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:rgba(45,31,14,.42);text-align:center;padding:0 20px; }
.img-dim { font-size:10px;color:rgba(45,31,14,.28);text-align:center; }
.img-lbl-light { color:rgba(255,255,255,.35); }
.img-dim-light { color:rgba(255,255,255,.22); }

/* HERO */
.hero-grid { display:grid;grid-template-columns:1fr 480px;gap:60px;align-items:center; }
.hero-img { border-radius:20px;overflow:hidden;box-shadow:0 24px 64px rgba(45,31,14,.14); }
.search-box { margin-top:34px;background:var(--white);border:2px solid var(--ash);border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:10px;box-shadow:0 4px 20px rgba(45,31,14,.07);max-width:420px;transition:border-color .2s; }
.search-box:focus-within { border-color:var(--green); }
.field-row { display:flex;gap:8px; }
.field { flex:1;border:1.5px solid var(--ash);border-radius:8px;padding:10px 13px;font-size:14px;font-family:var(--sans);color:var(--bark);background:var(--bg);outline:none;transition:border-color .2s; }
.field:focus { border-color:var(--green);background:#fff; }
.sbtn { background:var(--green);color:#fff;border:none;cursor:pointer;padding:11px;font-size:14px;font-weight:700;font-family:var(--sans);border-radius:8px;width:100%;transition:opacity .15s; }
.sbtn:hover { opacity:.88; }

/* PULLQUOTE */
.pullquote { font-family:var(--serif);font-size:clamp(21px,3vw,30px);font-weight:600;line-height:1.45;color:var(--bark);letter-spacing:-.02em; }

/* DARK STEPS */
.steps { margin-top:8px; }
.step { display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;padding:52px 0;border-top:1.5px solid rgba(255,255,255,.08); }
.step:last-child { border-bottom:1.5px solid rgba(255,255,255,.08); }
.step.rev { direction:rtl; }
.step.rev > * { direction:ltr; }
.step-n { font-family:var(--serif);font-size:88px;font-weight:700;color:rgba(255,255,255,.07);line-height:.9;margin-bottom:-12px; }
.step-t { font-family:var(--serif);font-size:clamp(20px,2.8vw,30px);font-weight:700;color:#fff;line-height:1.15;letter-spacing:-.02em;margin-bottom:10px; }
.step-b { font-size:15px;color:rgba(255,255,255,.65);line-height:1.7; }
.step-img { border-radius:16px;overflow:hidden; }

/* SITTERS */
.sitters { display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:36px; }
.s-card { background:var(--white);border-radius:16px;border:1.5px solid #e8e2d8;overflow:hidden;cursor:pointer;transition:transform .18s,box-shadow .18s; }
.s-card:hover { transform:translateY(-4px);box-shadow:0 16px 40px rgba(45,31,14,.12); }
.s-photo { height:220px;position:relative; }
.s-photo-bg { width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px; }
.s-initials { font-family:var(--serif);font-size:40px;font-weight:700;opacity:.2;color:var(--bark); }
.s-body { padding:15px 17px 18px; }
.s-top { display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:5px; }
.s-name { font-size:15px;font-weight:700;color:var(--bark); }
.badge { font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px; }
.bt { background:var(--green-l);color:#2a5236; }
.bc { background:#fef3c7;color:#92400e; }
.s-bio { font-size:13px;color:var(--stone);line-height:1.55;margin-bottom:9px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden; }
.s-tags { display:flex;gap:5px;flex-wrap:wrap;margin-bottom:9px; }
.stag { font-size:11px;color:var(--stone);background:var(--bg);padding:3px 8px;border-radius:5px; }
.s-foot { display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid #f0ece4; }
.s-rating { font-size:12px;color:var(--stone); }
.stars { color:#e8a020; }
.s-price { font-size:14px;font-weight:700;color:var(--green); }

/* ANGIE & PAUL steps */
.ap-step { display:grid;grid-template-columns:72px 1fr;gap:22px;align-items:start;padding:28px 0;border-top:1.5px solid var(--ash); }
.ap-step:last-of-type { border-bottom:1.5px solid var(--ash); }
.ap-n { font-family:var(--serif);font-size:52px;font-weight:700;color:var(--ash);line-height:1;padding-top:3px; }

/* YES pattern */
.yes-list { margin-top:30px; }
.yes-item { display:flex;align-items:center;gap:16px;padding:15px 0;border-bottom:1px solid var(--ash);font-size:15px;color:var(--bark);font-weight:500; }
.yes-item:first-child { border-top:1px solid var(--ash); }
.yes-b { flex-shrink:0;background:var(--green);color:#fff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:6px;margin-left:auto;letter-spacing:.03em; }

/* REVIEWS */
.reviews { display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:36px; }
.review { padding:28px;background:var(--white);border-radius:14px;border:1.5px solid #e8e2d8; }
.r-stars { color:#e8a020;font-size:14px;margin-bottom:14px; }
.r-text { font-size:15px;color:var(--bark);line-height:1.65;font-style:italic;margin-bottom:18px; }
.r-name { font-size:13px;font-weight:700;color:var(--bark); }
.r-loc { font-size:12px;color:var(--stone); }

/* SAFETY */
.safety-grid { display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center; }
.safety-items { display:flex;flex-direction:column;gap:26px; }
.safety-row { display:flex;gap:15px; }
.safety-ico { width:34px;height:34px;border-radius:9px;background:var(--green-l);display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;margin-top:2px; }
.safety-t { font-size:15px;font-weight:700;color:var(--bark);margin-bottom:3px; }
.safety-b { font-size:14px;color:var(--stone);line-height:1.6; }
.promise { background:var(--green);border-radius:14px;padding:28px 24px;color:#fff;margin-top:8px; }
.promise-h { font-family:var(--serif);font-size:20px;font-weight:700;line-height:1.3;margin-bottom:8px; }
.promise-b { font-size:14px;opacity:.8;line-height:1.6; }
.safety-img { border-radius:18px;overflow:hidden; }

/* LETTER */
.letter { display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start; }
.letter-body { font-size:16px;color:var(--bark);line-height:1.75; }
.letter-body p { margin-bottom:18px; }
.sig-name { font-family:var(--serif);font-size:18px;font-weight:700;color:var(--bark);margin-top:28px; }
.sig-role { font-size:13px;color:var(--stone);margin-top:3px; }
.founder-img { border-radius:16px;overflow:hidden;margin-bottom:18px; }

/* BECOME */
.become-grid { display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center; }
.become-img { border-radius:18px;overflow:hidden; }

/* CTA */
.cta-btns { display:flex;gap:12px;justify-content:center;margin-top:30px;flex-wrap:wrap; }
.btn-white { background:#fff;color:var(--bark);border:none;padding:14px 28px;font-size:15px;font-weight:700;border-radius:9px;cursor:pointer;font-family:var(--sans);transition:opacity .15s; }
.btn-white:hover { opacity:.9; }
.btn-ghost-white { background:transparent;color:#fff;border:2px solid rgba(255,255,255,.3);padding:13px 28px;font-size:15px;font-weight:600;border-radius:9px;cursor:pointer;font-family:var(--sans);transition:border-color .15s; }
.btn-ghost-white:hover { border-color:rgba(255,255,255,.65); }
.btn-bark { background:none;border:2px solid var(--bark);border-radius:9px;padding:11px 22px;font-size:14px;font-weight:700;cursor:pointer;font-family:var(--sans);color:var(--bark);transition:background .15s; }
.btn-bark:hover { background:rgba(45,31,14,.07); }

/* FOOTER */
.footer { padding:34px 32px;background:var(--bg);border-top:1.5px solid var(--ash); }
.foot-in { max-width:1080px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:18px; }
.foot-links { display:flex;gap:22px; }
.foot-link { font-size:13px;color:var(--stone);cursor:pointer; }
.foot-link:hover { color:var(--bark); }

/* RESPONSIVE */
@media(max-width:900px){
  .hero-grid,.step,.reviews,.safety-grid,.letter,.become-grid{grid-template-columns:1fr}
  .sitters{grid-template-columns:1fr 1fr}
  .step.rev{direction:ltr}
}
`;

function ImgSlot({ label, dims, h = 240, bg = "#ddd5c4", light = false }) {
  return (
    <div style={{ width: "100%", height: h, background: bg }} className="img-slot">
      <div className="img-ico">📷</div>
      <div className={light ? "img-lbl img-lbl-light" : "img-lbl"}>{label}</div>
      <div className={light ? "img-dim img-dim-light" : "img-dim"}>{dims}</div>
    </div>
  );
}

const sitters = [
  { ini:"DO", name:"Daniel Okafor",  badge:"Community", bg:"#e8e0d4", bio:"I've been in the Treehouse community since my niece started at the school...", tags:["Sleepy Hollow","Larchmont"],  rating:"★★★★★ (1)", price:"$28/hr" },
  { ini:"EV", name:"Elena Vasquez",  badge:"Teacher",   bg:"#dde8dd", bio:"I spent three years in the Treehouse toddler room and I've...",            tags:["Larchmont","Sleepy Hollow"], rating:"New sitter",  price:"$28/hr" },
  { ini:"JC", name:"Jamie Chen",     badge:"Teacher",   bg:"#dde2e8", bio:"I've been a lead teacher in the Larchmont classroom for four...",           tags:["Larchmont","New Rochelle"],  rating:"New sitter",  price:"$28/hr" },
  { ini:"MR", name:"Marcus Reyes",   badge:"Teacher",   bg:"#e5dde8", bio:"Kindergarten teacher at the Pelham campus going on three...",               tags:["Pelham","New Rochelle"],     rating:"New sitter",  price:"$28/hr" },
];

export default function Layout() {
  const [zip, setZip] = useState("");

  return (
    <>
      <style>{css}</style>

      {/* ── NAV ─────────────────────────────────────────────────────── */}
      <nav className="nav">
        <div className="nav-in">
          <div className="logo">
            <div className="logo-mark">🌲</div>
            TreehouseSitters
          </div>
          <div className="nav-r">
            <button className="nav-txt">Browse sitters</button>
            <button className="nav-txt">Sign in</button>
            <button className="nav-cta">Start a conversation</button>
          </div>
        </div>
      </nav>

      {/* ── TRUST BAR ───────────────────────────────────────────────── */}
      <div className="tbar">
        <div className="tbar-in">
          {[["$28/hr flat","Simple, transparent"],["Treehouse-trained","Every sitter"],["6× Best of Westchester","And counting"],["100% vetted","No exceptions"]].map(([v,l]) => (
            <div className="titem" key={v}><span className="tval">{v}</span><span className="tlbl">{l}</span></div>
          ))}
        </div>
      </div>

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      {/* Pattern: centered text + chat input + 3 mini steps below (from v1) */}
      <section className="sec" style={{ textAlign: "center", paddingBottom: 72 }}>
        <div className="inner-sm" style={{ maxWidth: 680 }}>
          <span className="eyebrow" style={{ display: "block" }}>From the Treehouse community</span>
          <h1 className="display" style={{ marginBottom: 18 }}>
            The babysitter who <em>already knows</em> your kid.
          </h1>
          <p className="body-lg" style={{ margin: "0 auto 36px", maxWidth: 520, textAlign: "center" }}>
            Every sitter in our network comes from the Treehouse school community — vetted teachers, alumni, and parents who know your family. Not a platform. A neighborhood.
          </p>

          {/* ── CHAT INPUT ── */}
          <div className="hero-chat">
            <input
              className="hero-input"
              placeholder="What makes a good evening for your family?"
              value={zip}
              onChange={e => setZip(e.target.value)}
            />
            <button className="hero-send" aria-label="Send">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* ── 3 MINI STEPS ── */}
          <div className="hero-steps">
            {[
              ["1", "Tell us about your child", "Their favorite dinosaur. How they wind down. What makes a good evening."],
              ["2", "Angie & Paul find your sitter", "They know the whole Treehouse network and pick the right person."],
              ["3", "Your sitter arrives ready", "Not just on time — briefed, prepared, and genuinely excited."],
            ].map(([n, t, b]) => (
              <div className="hero-step" key={n}>
                <div className="hs-num">{n}</div>
                <div className="hs-title">{t}</div>
                <div className="hs-body">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PULLQUOTE — Basecamp editorial break ────────────────────── */}
      <section className="sec-sm s-warm">
        <div className="inner-md">
          <p className="pullquote">
            Most babysitting apps connect you to a stranger with a profile.{" "}
            <span className="hl">We connect you to someone your kid's teacher already trusts.</span>{" "}
            There's a difference.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS — Basecamp "walk through it" dark steps ─────── */}
      <section className="sec s-dark">
        <div className="inner">
          <span className="eyebrow eyebrow-light">How it works</span>
          <h2 className="headline headline-white">Three things happen when you book through Treehouse.</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,.58)", lineHeight: 1.6, marginTop: 8 }}>Other platforms stop at availability. We handle the whole evening.</p>

          <div className="steps">
            {[
              { n:"01", t:"Before the sit — your sitter knows your kid", b:"You share what matters: their favorite book, how they fall asleep, what makes them nervous. Your sitter reads it before they arrive. Not a checklist — an actual briefing.", lbl:"Before the sit · preparation scene", dims:"440 × 300px · Landscape · Warm indoor" },
              { n:"02", t:"During the sit — real activities, real connection", b:"No screens unless you want them. Our sitters come with ideas based on what you shared. The kind of evening where they actually want to go to bed.", lbl:"During the sit · sitter + child activity", dims:"440 × 300px · Landscape · Candid, joyful", rev:true },
              { n:"03", t:"After the sit — a note when you get home", b:"What they did. How bedtime went. Something funny that happened. Every sitter leaves a note. It's the thing that makes you say — okay, that was worth it.", lbl:"After · parent reading note, door behind", dims:"440 × 300px · Landscape · Quiet, warm" },
            ].map(s => (
              <div className={`step${s.rev ? " rev" : ""}`} key={s.n}>
                <div>
                  <div className="step-n">{s.n}</div>
                  <div className="step-t">{s.t}</div>
                  <p className="step-b">{s.b}</p>
                </div>
                <div className="step-img">
                  <ImgSlot label={s.lbl} dims={s.dims} h={300} bg="#38302a" light />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR SITTERS ─────────────────────────────────────────────── */}
      <section className="sec s-white">
        <div className="inner">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:16 }}>
            <div>
              <span className="eyebrow">Our sitters</span>
              <h2 className="headline">Vetted teachers and community members<br/>from the Treehouse family.</h2>
            </div>
            <button className="btn-bark">Browse all 7 sitters →</button>
          </div>
          <div className="sitters">
            {sitters.map(s => (
              <div className="s-card" key={s.ini}>
                <div className="s-photo">
                  <div className="s-photo-bg" style={{ background: s.bg }}>
                    <div className="s-initials">{s.ini}</div>
                    <div style={{ fontSize:9, color:"rgba(45,31,14,.28)", letterSpacing:".06em", textTransform:"uppercase" }}>400 × 220px portrait</div>
                  </div>
                </div>
                <div className="s-body">
                  <div className="s-top">
                    <span className="s-name">{s.name}</span>
                    <span className={`badge ${s.badge==="Teacher"?"bt":"bc"}`}>{s.badge}</span>
                  </div>
                  <p className="s-bio">{s.bio}</p>
                  <div className="s-tags">{s.tags.map(t => <span className="stag" key={t}>{t}</span>)}</div>
                  <div className="s-foot">
                    <span className="s-rating">
                      {s.rating.startsWith("★") ? <><span className="stars">{s.rating.slice(0,5)}</span>{s.rating.slice(5)}</> : s.rating}
                    </span>
                    <span className="s-price">{s.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEET ANGIE & PAUL — numbered steps ──────────────────────── */}
      <section className="sec s-warm">
        <div className="inner-md">
          <span className="eyebrow">How to book</span>
          <h2 className="headline">Meet Angie and Paul.</h2>
          <p className="body-lg" style={{ marginTop:12, marginBottom:40, maxWidth:520 }}>
            They're our founders' kids — and the reason you book through a conversation, not a form. Two minutes and your sitter shows up already knowing what matters.
          </p>
          {[
            ["01","Tell Angie & Paul about your evening","When do you need someone? How many kids? Anything they should know? A short conversation — not a form. Angie and Paul figure out the rest."],
            ["02","They find your match","No scrolling through profiles. They know every sitter in the network. They pick the right person based on your family, your neighborhood, your timing."],
            ["03","Your sitter shows up ready","Confirmed, prepared, and briefed. They know your kid's name before they ring the doorbell. You head out the door feeling good."],
          ].map(([n,t,b]) => (
            <div className="ap-step" key={n}>
              <div className="ap-n">{n}</div>
              <div>
                <h3 className="h3" style={{ marginBottom:8 }}>{t}</h3>
                <p className="body">{b}</p>
              </div>
            </div>
          ))}
          <div style={{ textAlign:"center", marginTop:44 }}>
            <button className="nav-cta" style={{ padding:"14px 32px", fontSize:16 }}>Start a conversation →</button>
          </div>
        </div>
      </section>

      {/* ── SAFETY ──────────────────────────────────────────────────── */}
      <section className="sec s-white">
        <div className="inner">
          <div className="safety-grid">
            <div>
              <span className="eyebrow">Safety</span>
              <h2 className="headline" style={{ marginBottom:32 }}>Safety you don't have to think about.</h2>
              <div className="safety-items">
                {[
                  ["🌲","Real people, not profiles","Our sitters come from the Treehouse school community. Teachers, alumni, and parents. People we already know."],
                  ["🔒","Background checked, every one","Every sitter goes through identity verification and a personal review. No exceptions, no shortcuts."],
                  ["💳","Paid through the platform","Secure payments through Stripe. No cash, no awkward conversations after a long evening."],
                ].map(([ic,t,b]) => (
                  <div className="safety-row" key={t}>
                    <div className="safety-ico">{ic}</div>
                    <div><div className="safety-t">{t}</div><div className="safety-b">{b}</div></div>
                  </div>
                ))}
                <div className="promise">
                  <div className="promise-h">Our promise: we only send sitters we'd trust with our own kids.</div>
                  <div className="promise-b">That's the whole standard. No asterisks.</div>
                </div>
              </div>
            </div>
            {/* IMAGE: safety/trust scene */}
            <div className="safety-img">
              <ImgSlot label="Safety — sitter + parent handoff at door" dims="480 × 560px · Portrait · Warm, reassuring, genuine" h={560} bg="#d4ccbc" />
            </div>
          </div>
        </div>
      </section>

      {/* ── "YES." — Basecamp objection handling ────────────────────── */}
      <section className="sec-sm s-warm">
        <div className="inner-md">
          <span className="eyebrow">What's included</span>
          <h2 className="headline">
            The answer is{" "}
            <span style={{ background:"var(--yellow)", padding:"2px 8px", borderRadius:4 }}>yes.</span>
          </h2>
          <div className="yes-list">
            {[
              "Can I book for the same evening?",
              "Will my sitter know what my kid likes?",
              "Can I request the same sitter again?",
              "Will I get an update after the sit?",
              "Can I filter by neighborhood?",
              "Is the $28/hr rate really all-in?",
              "Can I book a Treehouse teacher specifically?",
            ].map(q => (
              <div className="yes-item" key={q}>
                <span>{q}</span>
                <span className="yes-b">YES</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ─────────────────────────────────────────────────── */}
      <section className="sec s-white">
        <div className="inner">
          <span className="eyebrow">What families say</span>
          <h2 className="headline">Real reviews from Westchester families.</h2>
          <div className="reviews">
            {[
              ['"She already knew that Oliver is obsessed with trains. He didn\'t even ask for the iPad."',"Sarah M.","Larchmont"],
              ['"I came home to a note that said they built a fort and read three books. I almost cried."',"Rachel T.","Pelham"],
              ['"The first time we used Treehouse Sitters, my daughter asked when her sitter was coming back. That has never happened."',"Jason P.","New Rochelle"],
            ].map(([q,n,l]) => (
              <div className="review" key={n}>
                <div className="r-stars">★★★★★</div>
                <p className="r-text">{q}</p>
                <div className="r-name">— {n}</div><div className="r-loc">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDER LETTER — Basecamp personal signature ────────────── */}
      <section className="sec s-warm">
        <div className="inner">
          <div className="letter">
            <div>
              <span className="eyebrow">From the founders</span>
              <div className="letter-body">
                <p>When our kids — Angie and Paul — were small, we spent a lot of Friday evenings scrolling through profiles of people we'd never met, hoping one of them would work out.</p>
                <p>We were part of the Treehouse community. We knew the teachers. We trusted them completely with our kids during the day. <strong>Why was finding someone for the evening so hard?</strong></p>
                <p>That's why we built this. Not another platform. Just the Treehouse network, made easy to access. The same people you already trust — available when you need them.</p>
                <p>We're honored to be in your corner.</p>
              </div>
              <div className="sig-name">The Treehouse Sitters Team</div>
              <div className="sig-role">In collaboration with Care.com</div>
            </div>
            <div>
              {/* IMAGE: founders + Angie & Paul */}
              <div className="founder-img">
                <ImgSlot label="Founders — Angie & Paul with parents, candid home photo" dims="400 × 320px · Landscape · Warm, personal, not posed" h={320} bg="#d8d0c2" />
              </div>
              <p style={{ fontSize:13, color:"var(--stone)", lineHeight:1.65 }}>
                <strong style={{ color:"var(--bark)" }}>Angie and Paul</strong> are the real test. Every feature we build has to make sense to a 7-year-old asking "so who's coming tonight?"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── BECOME A SITTER ─────────────────────────────────────────── */}
      <section className="sec s-sage">
        <div className="inner">
          <div className="become-grid">
            <div>
              <span className="eyebrow">For sitters</span>
              <h2 className="headline" style={{ fontSize:"clamp(24px,3vw,36px)" }}>Love working with kids? We're looking for great sitters.</h2>
              <p className="body-lg" style={{ marginTop:14, marginBottom:28, fontSize:16, maxWidth:440 }}>
                Join the Treehouse community. Flexible hours, $28/hr, and families who actually value your time. Priority given to current and former Treehouse teachers.
              </p>
              <button className="btn-bark">Apply to join →</button>
            </div>
            <div className="become-img">
              <ImgSlot label="Sitter lifestyle — smiling, natural, with kids or outdoors" dims="480 × 340px · Landscape · Confident, warm, real" h={340} bg="#ccd8cc" />
            </div>
          </div>
        </div>
      </section>

      {/* ── DARK CTA ────────────────────────────────────────────────── */}
      <section className="sec s-dark" style={{ padding:"88px 32px" }}>
        <div className="inner-sm" style={{ textAlign:"center" }}>
          <h2 className="display display-white" style={{ fontSize:"clamp(32px,5vw,58px)" }}>
            Because every hour with your child counts.
          </h2>
          <p style={{ fontSize:17, color:"rgba(255,255,255,.58)", lineHeight:1.65, marginTop:18 }}>
            Built with input from parents, teachers, and yes — actual kids. The best way to design great care is to listen to everyone involved.
          </p>
          <div className="cta-btns">
            <button className="btn-white">Find Your Sitter →</button>
            <button className="btn-ghost-white">Become a sitter</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="footer">
        <div className="foot-in">
          <div>
            <div className="logo" style={{ marginBottom:4 }}>
              <div className="logo-mark" style={{ width:22, height:22, fontSize:11 }}>🌲</div>
              TreehouseSitters
            </div>
            <div style={{ fontSize:12, color:"var(--stone)" }}>In collaboration with Care.com</div>
          </div>
          <div className="foot-links">
            {["Browse sitters","Become a sitter","How it works","About","Safety"].map(l => (
              <span className="foot-link" key={l}>{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
