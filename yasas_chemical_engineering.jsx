import { useState, useEffect, useRef } from "react";

const ADMIN_PASSWORD = "yasas2024";
const NAV = ["Home", "Research", "Write Article", "Contact"];
const BG = "#0a1628";
const BG2 = "#0d1e38";
const BG3 = "#0e2240";
const ACCENT = "#4fc3f7";
const ACCENT2 = "#00e5a0";

const defaultArticles = [
  {
    id: 1,
    title: "Fluid Dynamics in Industrial Pipeline Systems",
    category: "Fluid Mechanics",
    date: "2024-03-15",
    summary: "An in-depth analysis of turbulent flow behaviour in large-scale industrial pipelines, with applications to Sri Lanka's petroleum infrastructure.",
    content: `Fluid dynamics plays a central role in the design and operation of industrial pipeline systems. This research examines the transition from laminar to turbulent flow in pipelines carrying crude oil and refined products across Sri Lanka's distribution network.\n\nThe Reynolds number, defined as Re = ρvD/μ, determines flow regime. For Re < 2300, flow is laminar; for Re > 4000, turbulent flow dominates. In the intermediate zone, flow is transitional and unpredictable.\n\nOur experimental data from the Colombo refinery intake pipelines shows that at operating temperatures between 25–40°C, the effective viscosity of intermediate fuel oil ranges from 15–45 cSt. This significantly impacts pump selection and energy consumption.\n\nKey Findings:\n• Head loss in the main distribution lines was reduced by 18% after implementing smooth-bore stainless steel inserts at junction points.\n• Pump efficiency improved from 67% to 82% after correcting for impeller wear and seal degradation.\n• Cavitation risk was identified at three secondary pump stations during low-demand periods.`,
    tags: ["fluid mechanics", "pipelines", "turbulent flow", "petroleum"],
    published: true,
    views: 142
  },
  {
    id: 2,
    title: "Activated Carbon from Coconut Shell for Water Treatment",
    category: "Environmental Engineering",
    date: "2024-02-08",
    summary: "Producing high-quality activated carbon from locally available coconut shell waste for drinking water purification in rural Sri Lanka.",
    content: `Sri Lanka produces approximately 3.5 billion coconuts annually, generating vast quantities of shell waste. This research investigates the conversion of coconut shell into activated carbon (AC) for use in drinking water treatment systems.\n\nProduction Process:\nCoconut shells were carbonised at 500°C in a muffle furnace under nitrogen atmosphere for 2 hours. Activation was performed using steam at 850°C for 60–90 minutes.\n\nCharacterisation Results:\n• BET surface area: 1,180 m²/g\n• Iodine number: 1,050 mg/g\n• Methylene blue adsorption: 220 mg/g\n\nWater Treatment Application:\nField trials in three Kurunegala district villages showed turbidity reduction exceeded 95%. Production cost is approximately LKR 180/kg vs LKR 650/kg for imported AC — a 72% saving.`,
    tags: ["activated carbon", "water treatment", "coconut shell", "sustainability"],
    published: true,
    views: 289
  },
  {
    id: 3,
    title: "Biogas Production from Agricultural Waste in Sri Lanka",
    category: "Renewable Energy",
    date: "2024-01-20",
    summary: "Anaerobic digestion of paddy straw and sugarcane bagasse to produce biogas for rural energy needs.",
    content: `Agricultural residues represent an untapped renewable energy resource in Sri Lanka. This study evaluates anaerobic co-digestion of paddy straw and sugarcane bagasse for biogas production.\n\nExperimental Setup:\nBatch digesters (10L) were operated at mesophilic temperature (35°C) for 30 days. Substrates were mixed at C:N ratios of 20:1, 25:1, and 30:1.\n\nResults:\n• Optimal C:N ratio: 25:1\n• Peak biogas yield: 380 mL/g VS at day 18\n• Methane content: 62–65%\n• Volatile solids reduction: 58%\n\nA 2m³ community digester serving 5 households would require 15 kg/day of mixed substrate, producing approximately 5.7 m³ biogas/day.`,
    tags: ["biogas", "anaerobic digestion", "renewable energy", "agricultural waste"],
    published: true,
    views: 198
  },
  {
    id: 4,
    title: "Corrosion Inhibition in Tropical Marine Environments",
    category: "Materials Engineering",
    date: "2023-12-05",
    summary: "Natural plant extract-based corrosion inhibitors for steel structures in Sri Lanka's coastal and marine environments.",
    content: `Sri Lanka's 1,340 km coastline presents severe corrosion challenges for infrastructure. This research evaluates green corrosion inhibitors derived from locally available plant extracts.\n\nInhibitor Screening:\nExtracts from 12 plant species were tested using weight loss method and EIS in 3.5% NaCl solution. Most promising: Neem (Azadirachta indica), Curry leaf, and Moringa.\n\nNeem Extract Performance:\n• Inhibition efficiency at 500 ppm: 89.3% at 30°C\n• Activation energy increased from 28.4 to 56.7 kJ/mol\n• Langmuir adsorption isotherm fit (R² = 0.998)\n\nField Application:\nCoating formulations with 2% neem extract in alkyd resin were applied to fishing boat hulls in Negombo over 6 months. Corrosion rate reduced from 0.85 to 0.12 mm/year.`,
    tags: ["corrosion", "marine", "green inhibitors", "materials"],
    published: true,
    views: 167
  }
];

const CATEGORIES = [
  "All Research","Fluid Mechanics","Environmental Engineering","Renewable Energy",
  "Materials Engineering","Process Engineering","Thermodynamics","Reaction Engineering","Safety & Hazard Analysis"
];

const STORAGE_KEY = "yasas_ce_v2";
function loadArticles() {
  try { const s = localStorage.getItem(STORAGE_KEY); return s ? JSON.parse(s) : defaultArticles; }
  catch { return defaultArticles; }
}
function saveArticles(a) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(a)); } catch {} }

/* ── LIVE BADGE ── */
function LiveBadge() {
  const [dot, setDot] = useState(true);
  useEffect(() => { const t = setInterval(() => setDot(d => !d), 900); return () => clearInterval(t); }, []);
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, background:"rgba(0,229,160,0.1)", border:"1px solid rgba(0,229,160,0.28)", borderRadius:20, padding:"3px 10px 3px 8px", fontSize:11, color:ACCENT2, letterSpacing:0.5 }}>
      <span style={{ width:7, height:7, borderRadius:"50%", background: dot ? ACCENT2 : "rgba(0,229,160,0.25)", transition:"background 0.4s", display:"inline-block" }} />
      LIVE
    </span>
  );
}

/* ── HEADER ── */
function PublicHeader({ activeSection, onNav, onAdminClick }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <header style={{ position:"sticky", top:0, zIndex:100, background: scrolled ? "rgba(10,22,40,0.97)" : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", borderBottom: scrolled ? "1px solid rgba(79,195,247,0.13)" : "none", transition:"all 0.3s", padding:"0 2rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:68 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:38, height:38, borderRadius:"50%", background:`linear-gradient(135deg,${ACCENT2},${ACCENT})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, fontWeight:700, color:BG, fontFamily:"Georgia,serif" }}>Y</div>
          <div>
            <div style={{ fontFamily:"Georgia,serif", fontSize:16, fontWeight:700, color:"#fff" }}>Yasas</div>
            <div style={{ fontSize:9, color:ACCENT, letterSpacing:2.5, textTransform:"uppercase" }}>Chemical Engineering</div>
          </div>
          <LiveBadge />
        </div>
        <nav style={{ display:"flex", gap:3, alignItems:"center" }}>
          {NAV.map(n => (
            <button key={n} onClick={() => onNav(n)} style={{ padding:"7px 14px", background: activeSection===n ? "rgba(79,195,247,0.1)" : "transparent", border: activeSection===n ? "1px solid rgba(79,195,247,0.32)" : "1px solid transparent", borderRadius:7, color: activeSection===n ? ACCENT : "rgba(255,255,255,0.52)", fontSize:13, cursor:"pointer", transition:"all 0.2s" }}>{n}</button>
          ))}
          <button onClick={onAdminClick} style={{ marginLeft:8, padding:"7px 16px", background:"transparent", border:"1px solid rgba(0,229,160,0.32)", borderRadius:7, color:ACCENT2, fontSize:12, cursor:"pointer", letterSpacing:0.8, textTransform:"uppercase" }}>Admin</button>
        </nav>
      </div>
    </header>
  );
}

/* ── HERO ── */
function Hero({ articleCount, onExplore }) {
  return (
    <div style={{ minHeight:"93vh", background:`linear-gradient(150deg,${BG} 0%,#0c1d34 50%,#0e2245 100%)`, display:"flex", alignItems:"center", position:"relative", overflow:"hidden", marginTop:-68, paddingTop:68 }}>
      <div style={{ position:"absolute", inset:0, opacity:0.03, backgroundImage:`linear-gradient(rgba(79,195,247,1) 1px,transparent 1px),linear-gradient(90deg,rgba(79,195,247,1) 1px,transparent 1px)`, backgroundSize:"55px 55px" }} />
      <div style={{ position:"absolute", top:"15%", right:"8%", width:480, height:480, borderRadius:"50%", background:`radial-gradient(circle,rgba(79,195,247,0.07) 0%,transparent 70%)`, pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"10%", left:"3%", width:320, height:320, borderRadius:"50%", background:`radial-gradient(circle,rgba(0,229,160,0.06) 0%,transparent 70%)`, pointerEvents:"none" }} />
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 2rem", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:720 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:26 }}>
            <div style={{ width:36, height:1, background:ACCENT }} />
            <span style={{ fontSize:11, color:ACCENT, letterSpacing:3, textTransform:"uppercase" }}>Sri Lanka · Chemical Engineering Research</span>
          </div>
          <h1 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(2.4rem,5vw,3.8rem)", color:"#fff", lineHeight:1.15, fontWeight:700, margin:"0 0 1.4rem" }}>
            Engineering Solutions<br /><span style={{ color:ACCENT }}>for Sri Lanka's</span><br />Future
          </h1>
          <p style={{ fontSize:17, color:"rgba(255,255,255,0.6)", lineHeight:1.85, marginBottom:38, maxWidth:560 }}>
            A curated repository of chemical engineering research — sustainable water treatment, renewable energy systems, and industrial processes — built for Sri Lankan industry.
          </p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap", alignItems:"center" }}>
            <button onClick={onExplore} style={{ background:ACCENT, color:BG, border:"none", padding:"13px 30px", borderRadius:8, fontSize:15, fontWeight:700, cursor:"pointer", transition:"all 0.2s" }}
              onMouseEnter={e=>{e.target.style.background="#7dd9fc";e.target.style.transform="translateY(-2px)";}}
              onMouseLeave={e=>{e.target.style.background=ACCENT;e.target.style.transform="none";}}>
              Explore Research →
            </button>
            <div style={{ color:"rgba(255,255,255,0.32)", fontSize:14 }}>{articleCount} published articles</div>
          </div>
          <div style={{ display:"flex", gap:44, marginTop:56 }}>
            {[["Research Areas","8+"],["Published",`${articleCount}`],["Sri Lankan Focus","100%"]].map(([l,v])=>(
              <div key={l}><div style={{ fontSize:26, fontWeight:700, color:"#fff", fontFamily:"Georgia,serif" }}>{v}</div><div style={{ fontSize:11, color:"rgba(255,255,255,0.36)", letterSpacing:1 }}>{l}</div></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── ARTICLE CARD ── */
function ArticleCard({ article, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={()=>onClick(article)} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background: hov ? "rgba(79,195,247,0.05)" : "rgba(255,255,255,0.025)", border:`1px solid ${hov?"rgba(79,195,247,0.28)":"rgba(255,255,255,0.07)"}`, borderRadius:12, padding:"1.5rem", cursor:"pointer", transition:"all 0.22s", transform: hov?"translateY(-3px)":"none" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:11 }}>
        <span style={{ background:"rgba(79,195,247,0.1)", color:ACCENT, fontSize:11, padding:"3px 10px", borderRadius:20 }}>{article.category}</span>
        <span style={{ fontSize:11, color:"rgba(255,255,255,0.27)" }}>{article.date}</span>
      </div>
      <h3 style={{ fontFamily:"Georgia,serif", fontSize:17, color:"#fff", margin:"0 0 9px", lineHeight:1.4, fontWeight:600 }}>{article.title}</h3>
      <p style={{ fontSize:13, color:"rgba(255,255,255,0.5)", lineHeight:1.7, margin:"0 0 14px" }}>{article.summary}</p>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
          {article.tags.slice(0,3).map(t=><span key={t} style={{ fontSize:10, color:"rgba(255,255,255,0.27)", background:"rgba(255,255,255,0.04)", padding:"2px 7px", borderRadius:4 }}>#{t}</span>)}
        </div>
        <span style={{ fontSize:11, color:"rgba(255,255,255,0.2)" }}>{article.views} reads</span>
      </div>
    </div>
  );
}

/* ── ARTICLE MODAL ── */
function ArticleModal({ article, onClose }) {
  if (!article) return null;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:300, background:"rgba(0,0,0,0.88)", backdropFilter:"blur(10px)", display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"2rem 1rem", overflowY:"auto" }} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ background:`linear-gradient(160deg,${BG2},${BG})`, border:"1px solid rgba(79,195,247,0.18)", borderRadius:16, maxWidth:760, width:"100%", padding:"2.5rem", position:"relative" }}>
        <button onClick={onClose} style={{ position:"absolute", top:18, right:18, background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", color:"#fff", width:34, height:34, borderRadius:"50%", fontSize:18, cursor:"pointer" }}>×</button>
        <span style={{ background:"rgba(79,195,247,0.1)", color:ACCENT, fontSize:11, padding:"3px 12px", borderRadius:20 }}>{article.category}</span>
        <h2 style={{ fontFamily:"Georgia,serif", fontSize:24, color:"#fff", margin:"14px 0 6px", lineHeight:1.3 }}>{article.title}</h2>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.3)", marginBottom:22 }}>Published {article.date} · {article.views} reads</div>
        <p style={{ fontSize:15, color:`rgba(79,195,247,0.8)`, lineHeight:1.75, marginBottom:22, fontStyle:"italic" }}>{article.summary}</p>
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:22 }}>
          {article.content.split("\n\n").map((p,i)=><p key={i} style={{ fontSize:14, color:"rgba(255,255,255,0.72)", lineHeight:1.85, marginBottom:16 }}>{p}</p>)}
        </div>
        <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginTop:22, paddingTop:18, borderTop:"1px solid rgba(255,255,255,0.07)" }}>
          {article.tags.map(t=><span key={t} style={{ fontSize:11, color:"rgba(255,255,255,0.38)", background:"rgba(255,255,255,0.05)", padding:"3px 10px", borderRadius:6 }}>#{t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ── RESEARCH SECTION ── */
function ResearchSection({ articles }) {
  const [category, setCategory] = useState("All Research");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const published = articles.filter(a=>a.published);
  const usedCats = ["All Research",...new Set(published.map(a=>a.category))];
  const filtered = published.filter(a => {
    const mc = category==="All Research" || a.category===category;
    const q = search.toLowerCase();
    return mc && (!q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q) || a.tags.some(t=>t.toLowerCase().includes(q)));
  });
  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"5rem 2rem" }}>
      <div style={{ textAlign:"center", marginBottom:44 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, justifyContent:"center", marginBottom:12 }}>
          <div style={{ width:28, height:1, background:ACCENT }} />
          <span style={{ fontSize:10, color:ACCENT, letterSpacing:3, textTransform:"uppercase" }}>Research Repository</span>
          <div style={{ width:28, height:1, background:ACCENT }} />
        </div>
        <h2 style={{ fontFamily:"Georgia,serif", fontSize:34, color:"#fff", margin:0 }}>Published Research</h2>
        <p style={{ color:"rgba(255,255,255,0.38)", marginTop:10, fontSize:14 }}>Select a topic tab below to filter research by field</p>
      </div>
      <div style={{ maxWidth:500, margin:"0 auto 32px", position:"relative" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search articles, topics, tags…"
          style={{ width:"100%", padding:"12px 20px 12px 44px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:30, color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }}
          onFocus={e=>{e.target.style.borderColor="rgba(79,195,247,0.38)";}}
          onBlur={e=>{e.target.style.borderColor="rgba(255,255,255,0.09)";}} />
        <span style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)", fontSize:15, opacity:0.3, color:"#fff" }}>⌕</span>
      </div>
      <div style={{ display:"flex", gap:7, flexWrap:"wrap", justifyContent:"center", marginBottom:44 }}>
        {usedCats.map(cat=>(
          <button key={cat} onClick={()=>setCategory(cat)} style={{ padding:"7px 16px", borderRadius:24, fontSize:12, border: category===cat ? `1px solid ${ACCENT}` : "1px solid rgba(255,255,255,0.09)", background: category===cat ? "rgba(79,195,247,0.12)" : "transparent", color: category===cat ? ACCENT : "rgba(255,255,255,0.44)", cursor:"pointer", transition:"all 0.2s" }}>{cat}</button>
        ))}
      </div>
      {filtered.length===0 ? (
        <div style={{ textAlign:"center", color:"rgba(255,255,255,0.27)", padding:"4rem" }}>No articles found.</div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(330px,1fr))", gap:18 }}>
          {filtered.map(a=><ArticleCard key={a.id} article={a} onClick={setSelected} />)}
        </div>
      )}
      <ArticleModal article={selected} onClose={()=>setSelected(null)} />
    </div>
  );
}

/* ── WRITE ARTICLE SECTION ── */
function WriteArticleSection({ onSubmit }) {
  const [form, setForm] = useState({ name:"", email:"", title:"", category:"Fluid Mechanics", summary:"", content:"", tags:"" });
  const [sent, setSent] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const inp = { width:"100%", padding:"11px 14px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:8, color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"sans-serif" };
  const lbl = { fontSize:11, color:"rgba(255,255,255,0.4)", letterSpacing:1, textTransform:"uppercase", marginBottom:6, display:"block" };
  const handleSubmit = () => {
    if (!form.title||!form.summary||!form.content) { alert("Please fill in Title, Summary and Content."); return; }
    onSubmit(form); setSent(true);
    setForm({ name:"", email:"", title:"", category:"Fluid Mechanics", summary:"", content:"", tags:"" });
  };
  return (
    <div style={{ maxWidth:820, margin:"0 auto", padding:"5rem 2rem" }}>
      <div style={{ textAlign:"center", marginBottom:44 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, justifyContent:"center", marginBottom:12 }}>
          <div style={{ width:28, height:1, background:ACCENT }} />
          <span style={{ fontSize:10, color:ACCENT, letterSpacing:3, textTransform:"uppercase" }}>Contribute</span>
          <div style={{ width:28, height:1, background:ACCENT }} />
        </div>
        <h2 style={{ fontFamily:"Georgia,serif", fontSize:34, color:"#fff", margin:0 }}>Write an Article</h2>
        <p style={{ color:"rgba(255,255,255,0.4)", marginTop:10, fontSize:14, maxWidth:520, margin:"10px auto 0" }}>Share your chemical engineering insights with Sri Lanka. All submissions are reviewed by Yasas before publishing.</p>
      </div>
      {sent ? (
        <div style={{ textAlign:"center", padding:"3.5rem", background:"rgba(0,229,160,0.06)", border:"1px solid rgba(0,229,160,0.22)", borderRadius:16 }}>
          <div style={{ fontSize:44, marginBottom:14 }}>✓</div>
          <h3 style={{ color:ACCENT2, fontFamily:"Georgia,serif", fontSize:22, margin:"0 0 10px" }}>Article Submitted!</h3>
          <p style={{ color:"rgba(255,255,255,0.45)", fontSize:14, maxWidth:380, margin:"0 auto 20px" }}>Your article has been sent for review. It will appear on the site once approved.</p>
          <button onClick={()=>setSent(false)} style={{ padding:"10px 24px", background:"transparent", border:`1px solid rgba(0,229,160,0.3)`, color:ACCENT2, borderRadius:8, fontSize:13, cursor:"pointer" }}>Submit Another</button>
        </div>
      ) : (
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(79,195,247,0.1)", borderRadius:16, padding:"2.5rem" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>
            <div><label style={lbl}>Your Name</label><input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Full name" style={inp} /></div>
            <div><label style={lbl}>Email (optional)</label><input value={form.email} onChange={e=>set("email",e.target.value)} placeholder="your@email.com" style={inp} /></div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>
            <div><label style={lbl}>Article Title *</label><input value={form.title} onChange={e=>set("title",e.target.value)} placeholder="Title of your article" style={inp} /></div>
            <div><label style={lbl}>Category *</label>
              <select value={form.category} onChange={e=>set("category",e.target.value)} style={{...inp, appearance:"none"}}>
                {CATEGORIES.filter(c=>c!=="All Research").map(c=><option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginBottom:18 }}><label style={lbl}>Summary * <span style={{ color:"rgba(255,255,255,0.25)", textTransform:"none", letterSpacing:0 }}>(shown on article cards)</span></label><textarea value={form.summary} onChange={e=>set("summary",e.target.value)} rows={3} placeholder="A brief overview of your article…" style={{...inp, resize:"vertical", lineHeight:1.65}} /></div>
          <div style={{ marginBottom:18 }}><label style={lbl}>Full Article Content *</label><textarea value={form.content} onChange={e=>set("content",e.target.value)} rows={14} placeholder={"Write your full article here.\n\nUse blank lines to separate paragraphs.\nUse • for bullet points."} style={{...inp, resize:"vertical", lineHeight:1.75}} /></div>
          <div style={{ marginBottom:26 }}><label style={lbl}>Tags <span style={{ color:"rgba(255,255,255,0.25)", textTransform:"none", letterSpacing:0 }}>(comma-separated)</span></label><input value={form.tags} onChange={e=>set("tags",e.target.value)} placeholder="e.g. fluid mechanics, pipelines, petroleum" style={inp} /></div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <p style={{ fontSize:12, color:"rgba(255,255,255,0.25)", margin:0 }}>* Required. Admin will review before publishing.</p>
            <button onClick={handleSubmit} style={{ padding:"12px 28px", background:ACCENT, color:BG, border:"none", borderRadius:8, fontSize:14, fontWeight:700, cursor:"pointer", transition:"all 0.2s" }}
              onMouseEnter={e=>{e.target.style.background="#7dd9fc";}}
              onMouseLeave={e=>{e.target.style.background=ACCENT;}}>
              Submit Article →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── CONTACT SECTION ── */
function ContactSection() {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [sent, setSent] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const inp = { width:"100%", padding:"11px 14px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:8, color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"sans-serif" };
  const lbl = { fontSize:11, color:"rgba(255,255,255,0.4)", letterSpacing:1, textTransform:"uppercase", marginBottom:6, display:"block" };
  const handleSend = () => {
    if (!form.name||!form.email||!form.message) { alert("Please fill in Name, Email and Message."); return; }
    setSent(true); setForm({ name:"", email:"", subject:"", message:"" });
  };
  return (
    <div style={{ background:BG2, borderTop:"1px solid rgba(79,195,247,0.07)", borderBottom:"1px solid rgba(79,195,247,0.07)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"5rem 2rem", display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:60 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
            <div style={{ width:28, height:1, background:ACCENT }} />
            <span style={{ fontSize:10, color:ACCENT, letterSpacing:3, textTransform:"uppercase" }}>Get in Touch</span>
          </div>
          <h2 style={{ fontFamily:"Georgia,serif", fontSize:32, color:"#fff", margin:"0 0 16px", lineHeight:1.2 }}>Contact Yasas</h2>
          <p style={{ color:"rgba(255,255,255,0.46)", fontSize:14, lineHeight:1.85, marginBottom:36 }}>
            Whether you're a fellow chemical engineer, a student, an industry professional, or simply curious about the research — feel free to reach out. Collaboration and knowledge sharing are always welcome.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
            {[
              { icon:"✉", label:"Email", value:"yasas@chemengineer.lk" },
              { icon:"📍", label:"Location", value:"Sri Lanka" },
              { icon:"🎓", label:"Specialisation", value:"Chemical Engineering" },
              { icon:"🌐", label:"Website", value:"yasaschemeng.lk" }
            ].map(({icon,label,value})=>(
              <div key={label} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                <div style={{ width:38, height:38, borderRadius:10, background:"rgba(79,195,247,0.07)", border:"1px solid rgba(79,195,247,0.14)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{icon}</div>
                <div><div style={{ fontSize:11, color:"rgba(255,255,255,0.32)", letterSpacing:0.5, marginBottom:2 }}>{label}</div><div style={{ fontSize:14, color:"rgba(255,255,255,0.72)" }}>{value}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div>
          {sent ? (
            <div style={{ height:"100%", minHeight:320, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:"2rem", background:"rgba(0,229,160,0.05)", border:"1px solid rgba(0,229,160,0.18)", borderRadius:16 }}>
              <div style={{ fontSize:44, marginBottom:14 }}>✓</div>
              <h3 style={{ color:ACCENT2, fontFamily:"Georgia,serif", fontSize:20, margin:"0 0 8px" }}>Message Sent!</h3>
              <p style={{ color:"rgba(255,255,255,0.42)", fontSize:13, maxWidth:280 }}>Thank you for reaching out. A reply will be sent to your email shortly.</p>
              <button onClick={()=>setSent(false)} style={{ marginTop:18, padding:"9px 22px", background:"transparent", border:`1px solid rgba(0,229,160,0.28)`, color:ACCENT2, borderRadius:8, fontSize:13, cursor:"pointer" }}>Send Another</button>
            </div>
          ) : (
            <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(79,195,247,0.09)", borderRadius:16, padding:"2rem" }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                <div><label style={lbl}>Name *</label><input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Your full name" style={inp} /></div>
                <div><label style={lbl}>Email *</label><input value={form.email} onChange={e=>set("email",e.target.value)} placeholder="your@email.com" style={inp} /></div>
              </div>
              <div style={{ marginBottom:16 }}><label style={lbl}>Subject</label><input value={form.subject} onChange={e=>set("subject",e.target.value)} placeholder="What is this regarding?" style={inp} /></div>
              <div style={{ marginBottom:20 }}><label style={lbl}>Message *</label><textarea value={form.message} onChange={e=>set("message",e.target.value)} rows={7} placeholder="Write your message here…" style={{...inp, resize:"vertical", lineHeight:1.7}} /></div>
              <button onClick={handleSend} style={{ width:"100%", padding:"13px", background:ACCENT, color:BG, border:"none", borderRadius:8, fontSize:14, fontWeight:700, cursor:"pointer", transition:"all 0.2s" }}
                onMouseEnter={e=>{e.target.style.background="#7dd9fc";}}
                onMouseLeave={e=>{e.target.style.background=ACCENT;}}>
                Send Message →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── PUBLIC SITE ── */
function PublicSite({ articles, setArticles, onAdminClick }) {
  const [section, setSection] = useState("Home");
  const homeRef = useRef(null);
  const researchRef = useRef(null);
  const writeRef = useRef(null);
  const contactRef = useRef(null);

  const handleNav = (n) => {
    setSection(n);
    const refs = { Home:homeRef, Research:researchRef, "Write Article":writeRef, Contact:contactRef };
    setTimeout(() => refs[n]?.current?.scrollIntoView({ behavior:"smooth", block:"start" }), 50);
  };

  const handleArticleSubmit = (form) => {
    const newArt = {
      id: Date.now(), title:form.title, category:form.category,
      summary:form.summary, content:form.content,
      tags: form.tags.split(",").map(t=>t.trim()).filter(Boolean),
      date: new Date().toISOString().slice(0,10),
      published: false, views: 0,
      submittedBy: form.name, submitterEmail: form.email
    };
    setArticles(prev => { const u=[newArt,...prev]; saveArticles(u); return u; });
  };

  useEffect(() => {
    const handler = () => {
      const sections = [
        {name:"Home",ref:homeRef},{name:"Research",ref:researchRef},
        {name:"Write Article",ref:writeRef},{name:"Contact",ref:contactRef}
      ];
      for (let i=sections.length-1;i>=0;i--) {
        const el=sections[i].ref.current;
        if (el && el.getBoundingClientRect().top<=120) { setSection(sections[i].name); break; }
      }
    };
    window.addEventListener("scroll",handler);
    return ()=>window.removeEventListener("scroll",handler);
  },[]);

  const published = articles.filter(a=>a.published);

  return (
    <div style={{ minHeight:"100vh", background:BG, color:"#fff" }}>
      <PublicHeader activeSection={section} onNav={handleNav} onAdminClick={onAdminClick} />
      <div ref={homeRef}><Hero articleCount={published.length} onExplore={()=>handleNav("Research")} /></div>
      <div ref={researchRef} style={{ background:BG }}><ResearchSection articles={articles} /></div>
      <div ref={writeRef} style={{ background:BG3 }}><WriteArticleSection onSubmit={handleArticleSubmit} /></div>
      <div ref={contactRef}><ContactSection /></div>
      <div style={{ borderTop:"1px solid rgba(255,255,255,0.05)", padding:"2rem", textAlign:"center" }}>
        <div style={{ fontFamily:"Georgia,serif", fontSize:15, color:"rgba(255,255,255,0.38)", marginBottom:5 }}>Yasas Chemical Engineering</div>
        <div style={{ fontSize:11, color:"rgba(255,255,255,0.16)" }}>Advancing chemical engineering knowledge in Sri Lanka · {new Date().getFullYear()}</div>
      </div>
    </div>
  );
}

/* ── LOGIN ── */
function LoginScreen({ onLogin }) {
  const [pw,setPw]=useState(""); const [err,setErr]=useState(false); const [shake,setShake]=useState(false);
  const attempt=()=>{ if(pw===ADMIN_PASSWORD){onLogin();}else{setErr(true);setShake(true);setTimeout(()=>setShake(false),500);} };
  return (
    <div style={{ minHeight:"100vh", background:BG, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(79,195,247,0.18)", borderRadius:16, padding:"3rem 2.5rem", width:360, animation:shake?"shake 0.4s":"none" }}>
        <style>{`@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}`}</style>
        <div style={{ textAlign:"center", marginBottom:30 }}>
          <div style={{ width:54, height:54, borderRadius:"50%", background:`linear-gradient(135deg,${ACCENT2},${ACCENT})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px", fontSize:22, color:BG, fontFamily:"Georgia,serif", fontWeight:700 }}>Y</div>
          <h2 style={{ fontFamily:"Georgia,serif", color:"#fff", fontSize:21, margin:"0 0 5px" }}>Admin Dashboard</h2>
          <p style={{ color:"rgba(255,255,255,0.36)", fontSize:13, margin:0 }}>Yasas Chemical Engineering</p>
        </div>
        <input type="password" placeholder="Enter admin password" value={pw} onChange={e=>{setPw(e.target.value);setErr(false);}} onKeyDown={e=>e.key==="Enter"&&attempt()}
          style={{ width:"100%", padding:"12px 14px", borderRadius:8, boxSizing:"border-box", background:"rgba(255,255,255,0.05)", border:`1px solid ${err?"#e05555":"rgba(255,255,255,0.12)"}`, color:"#fff", fontSize:14, marginBottom:14, outline:"none" }} />
        {err&&<p style={{ color:"#e05555", fontSize:12, margin:"-6px 0 12px", textAlign:"center" }}>Incorrect password.</p>}
        <button onClick={attempt} style={{ width:"100%", padding:"12px", background:ACCENT, color:BG, border:"none", borderRadius:8, fontSize:14, fontWeight:700, cursor:"pointer" }}>Sign In</button>
        <p style={{ textAlign:"center", marginTop:14, fontSize:11, color:"rgba(255,255,255,0.18)" }}>Default: yasas2024</p>
      </div>
    </div>
  );
}

/* ── ADMIN PANEL ── */
function AdminPanel({ articles, setArticles, onLogout }) {
  const [view,setView]=useState("dashboard");
  const [editing,setEditing]=useState(null);
  const [toast,setToast]=useState(null);

  const showToast=(msg,type="success")=>{setToast({msg,type});setTimeout(()=>setToast(null),3000);};
  const published=articles.filter(a=>a.published).length;
  const pending=articles.filter(a=>!a.published).length;

  const saveArticle=(art)=>{
    if(art.id){setArticles(prev=>{const u=prev.map(a=>a.id===art.id?art:a);saveArticles(u);return u;});showToast("Article updated");}
    else{const n={...art,id:Date.now(),views:0,date:new Date().toISOString().slice(0,10)};setArticles(prev=>{const u=[n,...prev];saveArticles(u);return u;});showToast("Article published");}
    setView("list");
  };
  const deleteArticle=(id)=>{if(confirm("Delete this article?")){setArticles(prev=>{const u=prev.filter(a=>a.id!==id);saveArticles(u);return u;});showToast("Deleted","error");}};
  const togglePublish=(id)=>{setArticles(prev=>{const u=prev.map(a=>a.id===id?{...a,published:!a.published}:a);saveArticles(u);return u;});};

  const sideItems=[
    {id:"dashboard",icon:"◈",label:"Dashboard"},
    {id:"list",icon:"≡",label:"All Articles"},
    {id:"new",icon:"+",label:"New Article"},
    {id:"pending",icon:"⏳",label:`Submissions${pending>0?` (${pending})`:""}`},
  ];

  return (
    <div style={{ minHeight:"100vh", background:"#070d1a", display:"flex" }}>
      {toast&&<div style={{ position:"fixed", top:22, right:22, zIndex:999, background:toast.type==="success"?ACCENT2:"#e05555", color:toast.type==="success"?BG:"#fff", padding:"11px 20px", borderRadius:8, fontSize:14, fontWeight:600 }}>{toast.msg}</div>}
      <div style={{ width:220, background:"#050a14", borderRight:"1px solid rgba(255,255,255,0.05)", display:"flex", flexDirection:"column", padding:"1.5rem 0" }}>
        <div style={{ padding:"0 1.25rem 1.5rem", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
            <div style={{ width:30, height:30, borderRadius:"50%", background:`linear-gradient(135deg,${ACCENT2},${ACCENT})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:BG }}>Y</div>
            <div><div style={{ fontFamily:"Georgia,serif", fontSize:13, color:"#fff", fontWeight:700 }}>Yasas CE</div><div style={{ fontSize:9, color:ACCENT, letterSpacing:2 }}>ADMIN</div></div>
          </div>
        </div>
        <nav style={{ flex:1, padding:"1rem 0.75rem" }}>
          {sideItems.map(item=>(
            <button key={item.id} onClick={()=>{setView(item.id);if(item.id==="new")setEditing(null);}} style={{ width:"100%", display:"flex", alignItems:"center", gap:9, padding:"9px 12px", borderRadius:8, border:"none", background:view===item.id?"rgba(79,195,247,0.09)":"transparent", color:view===item.id?ACCENT:"rgba(255,255,255,0.42)", fontSize:13, cursor:"pointer", marginBottom:2, transition:"all 0.2s", textAlign:"left" }}>
              <span style={{ fontSize:16, width:18, textAlign:"center" }}>{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding:"1rem 0.75rem", borderTop:"1px solid rgba(255,255,255,0.05)" }}>
          <button onClick={onLogout} style={{ width:"100%", padding:"9px 12px", background:"transparent", border:"1px solid rgba(255,255,255,0.07)", borderRadius:8, color:"rgba(255,255,255,0.32)", fontSize:12, cursor:"pointer" }}>← Sign out</button>
        </div>
      </div>

      <div style={{ flex:1, overflowY:"auto" }}>
        <div style={{ maxWidth:960, margin:"0 auto", padding:"2.5rem" }}>

          {view==="dashboard"&&(
            <div>
              <h1 style={{ color:"#fff", fontSize:24, fontFamily:"Georgia,serif", margin:"0 0 6px" }}>Dashboard</h1>
              <p style={{ color:"rgba(255,255,255,0.36)", marginBottom:28, fontSize:13 }}>Welcome back, Yasas. Manage your research site here.</p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))", gap:13, marginBottom:34 }}>
                {[["Total Articles",articles.length,ACCENT],["Published",published,ACCENT2],["Pending Review",pending,"#f0a030"],["Total Reads",articles.reduce((s,a)=>s+(a.views||0),0).toLocaleString(),"#a78bfa"]].map(([label,val,col])=>(
                  <div key={label} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:12, padding:"1.1rem 1.3rem" }}>
                    <div style={{ fontSize:26, fontWeight:700, color:col, marginBottom:3, fontFamily:"Georgia,serif" }}>{val}</div>
                    <div style={{ fontSize:12, color:"rgba(255,255,255,0.36)" }}>{label}</div>
                  </div>
                ))}
              </div>
              {pending>0&&(
                <div style={{ background:"rgba(240,160,48,0.06)", border:"1px solid rgba(240,160,48,0.18)", borderRadius:10, padding:"12px 16px", marginBottom:22, display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ color:"#f0a030" }}>⏳</span>
                  <span style={{ color:"#f0a030", fontSize:13 }}>{pending} article{pending>1?"s":""} pending review. <button onClick={()=>setView("pending")} style={{ background:"none", border:"none", color:"#f0a030", cursor:"pointer", textDecoration:"underline", fontSize:13 }}>Review now →</button></span>
                </div>
              )}
              <h3 style={{ color:"#fff", fontSize:15, marginBottom:14 }}>Recent Articles</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                {articles.slice(0,6).map(a=>(
                  <div key={a.id} onClick={()=>{setEditing(a);setView("edit");}} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:10, padding:"11px 14px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", transition:"all 0.2s" }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(79,195,247,0.22)";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.06)";}}>
                    <div><div style={{ color:"#fff", fontSize:13, marginBottom:2 }}>{a.title}</div><div style={{ color:"rgba(255,255,255,0.3)", fontSize:11 }}>{a.category} · {a.date}</div></div>
                    <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                      <span style={{ fontSize:10, color:a.published?ACCENT2:"#f0a030", background:a.published?"rgba(0,229,160,0.09)":"rgba(240,160,48,0.09)", padding:"2px 8px", borderRadius:12 }}>{a.published?"Published":"Draft"}</span>
                      <span style={{ fontSize:11, color:"rgba(255,255,255,0.2)" }}>{a.views} reads</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view==="list"&&(
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
                <h1 style={{ color:"#fff", fontSize:24, fontFamily:"Georgia,serif", margin:0 }}>All Articles</h1>
                <button onClick={()=>{setEditing(null);setView("new");}} style={{ background:ACCENT, color:BG, border:"none", padding:"9px 18px", borderRadius:8, fontSize:13, cursor:"pointer", fontWeight:700 }}>+ New Article</button>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {articles.map(a=>(
                  <div key={a.id} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:11, padding:"0.9rem 1.1rem", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ flex:1, minWidth:0, marginRight:14 }}>
                      <div style={{ color:"#fff", fontSize:14, marginBottom:3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{a.title}</div>
                      <div style={{ fontSize:11, color:"rgba(255,255,255,0.28)" }}>{a.category} · {a.date} · {a.views} reads{a.submittedBy?` · by ${a.submittedBy}`:""}</div>
                    </div>
                    <div style={{ display:"flex", gap:7, alignItems:"center", flexShrink:0 }}>
                      <span onClick={()=>togglePublish(a.id)} style={{ fontSize:10, color:a.published?ACCENT2:"#f0a030", background:a.published?"rgba(0,229,160,0.09)":"rgba(240,160,48,0.09)", padding:"2px 8px", borderRadius:12, cursor:"pointer" }}>{a.published?"Published":"Draft"}</span>
                      <button onClick={()=>{setEditing(a);setView("edit");}} style={{ padding:"5px 12px", background:"transparent", border:"1px solid rgba(255,255,255,0.09)", color:"rgba(255,255,255,0.52)", borderRadius:6, fontSize:11, cursor:"pointer" }}>Edit</button>
                      <button onClick={()=>deleteArticle(a.id)} style={{ padding:"5px 12px", background:"transparent", border:"1px solid rgba(224,85,85,0.2)", color:"rgba(224,85,85,0.62)", borderRadius:6, fontSize:11, cursor:"pointer" }}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view==="pending"&&(
            <div>
              <h1 style={{ color:"#fff", fontSize:24, fontFamily:"Georgia,serif", margin:"0 0 6px" }}>Pending Submissions</h1>
              <p style={{ color:"rgba(255,255,255,0.36)", marginBottom:24, fontSize:13 }}>Articles submitted through the public Write Article form — review before approving.</p>
              {articles.filter(a=>!a.published).length===0?(
                <div style={{ textAlign:"center", padding:"3rem", color:"rgba(255,255,255,0.28)" }}>No pending submissions.</div>
              ):(
                <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                  {articles.filter(a=>!a.published).map(a=>(
                    <div key={a.id} style={{ background:"rgba(240,160,48,0.04)", border:"1px solid rgba(240,160,48,0.16)", borderRadius:12, padding:"1.2rem 1.4rem" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                        <div><h3 style={{ color:"#fff", fontSize:16, margin:"0 0 4px" }}>{a.title}</h3><div style={{ fontSize:12, color:"rgba(255,255,255,0.32)" }}>{a.category} · {a.date}{a.submittedBy?` · by ${a.submittedBy}`:""}{a.submitterEmail?` (${a.submitterEmail})`:""}</div></div>
                        <div style={{ display:"flex", gap:7 }}>
                          <button onClick={()=>togglePublish(a.id)} style={{ padding:"7px 16px", background:ACCENT2, color:BG, border:"none", borderRadius:7, fontSize:12, cursor:"pointer", fontWeight:700 }}>✓ Approve</button>
                          <button onClick={()=>{setEditing(a);setView("edit");}} style={{ padding:"7px 14px", background:"transparent", border:"1px solid rgba(255,255,255,0.11)", color:"rgba(255,255,255,0.55)", borderRadius:7, fontSize:12, cursor:"pointer" }}>Edit First</button>
                          <button onClick={()=>deleteArticle(a.id)} style={{ padding:"7px 14px", background:"transparent", border:"1px solid rgba(224,85,85,0.2)", color:"rgba(224,85,85,0.58)", borderRadius:7, fontSize:12, cursor:"pointer" }}>Reject</button>
                        </div>
                      </div>
                      <p style={{ color:"rgba(255,255,255,0.48)", fontSize:13, margin:0, lineHeight:1.6 }}>{a.summary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {(view==="edit"||view==="new")&&(
            <ArticleEditor article={editing} onSave={saveArticle} onCancel={()=>setView("list")} />
          )}
        </div>
      </div>
    </div>
  );
}

function ArticleEditor({ article, onSave, onCancel }) {
  const [form,setForm]=useState({ id:article?.id||null, title:article?.title||"", category:article?.category||"Fluid Mechanics", summary:article?.summary||"", content:article?.content||"", tags:article?.tags?.join(", ")||"", published:article?.published??true, views:article?.views||0, date:article?.date||new Date().toISOString().slice(0,10) });
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const lbl={ fontSize:11, color:"rgba(255,255,255,0.4)", letterSpacing:1, textTransform:"uppercase", marginBottom:6, display:"block" };
  const inp={ width:"100%", padding:"11px 13px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:8, color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"sans-serif" };
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <h1 style={{ color:"#fff", fontSize:23, fontFamily:"Georgia,serif", margin:0 }}>{form.id?"Edit Article":"New Article"}</h1>
        <div style={{ display:"flex", gap:9 }}>
          <button onClick={onCancel} style={{ padding:"8px 18px", background:"transparent", border:"1px solid rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.52)", borderRadius:8, fontSize:13, cursor:"pointer" }}>Cancel</button>
          <button onClick={()=>onSave({...form,tags:form.tags.split(",").map(t=>t.trim()).filter(Boolean)})} style={{ padding:"8px 20px", background:ACCENT, color:BG, border:"none", borderRadius:8, fontSize:13, fontWeight:700, cursor:"pointer" }}>{form.id?"Save Changes":"Publish"}</button>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>
        <div><label style={lbl}>Title</label><input value={form.title} onChange={e=>set("title",e.target.value)} placeholder="Article title…" style={inp} /></div>
        <div><label style={lbl}>Category</label><select value={form.category} onChange={e=>set("category",e.target.value)} style={{...inp,appearance:"none"}}>{CATEGORIES.filter(c=>c!=="All Research").map(c=><option key={c} value={c}>{c}</option>)}</select></div>
      </div>
      <div style={{ marginBottom:18 }}><label style={lbl}>Summary</label><textarea value={form.summary} onChange={e=>set("summary",e.target.value)} rows={3} placeholder="Brief summary…" style={{...inp,resize:"vertical",lineHeight:1.65}} /></div>
      <div style={{ marginBottom:18 }}><label style={lbl}>Full Content</label><textarea value={form.content} onChange={e=>set("content",e.target.value)} rows={16} placeholder="Full article content. Use blank lines between paragraphs." style={{...inp,resize:"vertical",lineHeight:1.75}} /></div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>
        <div><label style={lbl}>Tags (comma-separated)</label><input value={form.tags} onChange={e=>set("tags",e.target.value)} placeholder="e.g. fluid mechanics, pipelines" style={inp} /></div>
        <div><label style={lbl}>Status</label>
          <div style={{ display:"flex", gap:9, marginTop:4 }}>
            {[true,false].map(v=>(
              <button key={String(v)} onClick={()=>set("published",v)} style={{ flex:1, padding:"11px", borderRadius:8, cursor:"pointer", border:`1px solid ${form.published===v?(v?ACCENT2:"#f0a030"):"rgba(255,255,255,0.09)"}`, background:form.published===v?(v?"rgba(0,229,160,0.09)":"rgba(240,160,48,0.09)"):"transparent", color:form.published===v?(v?ACCENT2:"#f0a030"):"rgba(255,255,255,0.36)", fontSize:13 }}>{v?"Published":"Draft"}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── APP ROOT ── */
export default function App() {
  const [articles,setArticles]=useState(loadArticles);
  const [mode,setMode]=useState("public");
  const [loggedIn,setLoggedIn]=useState(false);
  return (
    <div>
      {mode==="public"&&<PublicSite articles={articles} setArticles={setArticles} onAdminClick={()=>setMode(loggedIn?"admin":"login")} />}
      {mode==="login"&&<LoginScreen onLogin={()=>{setLoggedIn(true);setMode("admin");}} />}
      {mode==="admin"&&<AdminPanel articles={articles} setArticles={setArticles} onLogout={()=>{setLoggedIn(false);setMode("public");}} />}
    </div>
  );
}
