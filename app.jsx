/* global React, ReactDOM */
const { useState, useEffect, useRef, useCallback, useMemo } = React;

/* =========================================================
   ICONS — minimal stroke set
   ========================================================= */
const Ic = {
  chat:  () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 4h10v6H7l-3 3v-3H3z"/></svg>,
  code:  () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="m5 5-3 3 3 3M11 5l3 3-3 3M9 3l-2 10"/></svg>,
  hub:   () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="2.5" y="2.5" width="4" height="4"/><rect x="9.5" y="2.5" width="4" height="4"/><rect x="2.5" y="9.5" width="4" height="4"/><rect x="9.5" y="9.5" width="4" height="4"/></svg>,
  api:   () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="m2 8 3-3 3 3-3 3zM8 8l3-3 3 3-3 3z"/></svg>,
  agent: () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="8" cy="8" r="2.5"/><circle cx="8" cy="8" r="5.5"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2"/></svg>,
  ide:   () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="1.5" y="3.5" width="13" height="9"/><path d="M1.5 6.5h13"/></svg>,
  folder:() => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 4.5h4l1.5 1.5h6.5v6.5H2z"/></svg>,
  file:  () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3.5 2.5h6l3 3v8h-9z"/><path d="M9.5 2.5v3h3"/></svg>,
  send:  () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m2 8 12-5-5 12-2-5z"/></svg>,
  spark: () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M4 12l2-2M10 6l2-2"/></svg>,
  lock:  () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="3.5" y="7.5" width="9" height="6"/><path d="M5.5 7.5V5a2.5 2.5 0 0 1 5 0v2.5"/></svg>,
  arrow: () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4"/></svg>,
  plus:  () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10"/></svg>,
  caret: () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 6l4 4 4-4"/></svg>,
  check: () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m3 8 3.5 3.5L13 5"/></svg>,
  ext:   () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 3H3v10h10V10M9 3h4v4M13 3 7 9"/></svg>,
};

/* =========================================================
   BRAND MARK — metallic M diamond
   ========================================================= */
function BrandMark({ size = 22 }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="bmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cfd5dc"/>
          <stop offset="55%" stopColor="#5e6770"/>
          <stop offset="100%" stopColor="#1a1f24"/>
        </linearGradient>
        <linearGradient id="bmEm" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#10b981"/>
          <stop offset="100%" stopColor="#34d399" stopOpacity="0.0"/>
        </linearGradient>
      </defs>
      <path d="M20 4 L36 32 H4 Z" fill="url(#bmGrad)" stroke="#2a3138" strokeWidth="1"/>
      <path d="M12 26 L20 14 L28 26 L24 26 L20 20 L16 26 Z" fill="#0a0e13" stroke="#34d399" strokeWidth="0.6" opacity="0.9"/>
      <path d="M4 32 H36" stroke="url(#bmEm)" strokeWidth="1.2"/>
    </svg>
  );
}

/* =========================================================
   SPARKLINE
   ========================================================= */
function Spark({ data, color = "#34d399", height = 30 }) {
  const max = Math.max(...data), min = Math.min(...data);
  const w = 100, h = height;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{width: "100%", height}}>
      <defs>
        <linearGradient id={"g" + color.replace("#","")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polyline fill="none" stroke={color} strokeWidth="1.4" points={pts}/>
      <polygon fill={`url(#g${color.replace("#","")})`} points={`0,${h} ${pts} ${w},${h}`}/>
    </svg>
  );
}

/* =========================================================
   TOP NAV
   ========================================================= */
function TopNav({ onCta }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#top">
          <span className="brand-mark"><BrandMark size={22}/></span>
          <span>METALLIC<span className="ver">.V1</span></span>
        </a>
        <nav className="nav-links">
          <a href="#product">Product</a>
          <a href="#modes">Modes</a>
          <a href="#models">Models</a>
          <a href="#developers">Developers</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="nav-right">
          <span className="status-pill">
            <span className="dot"/>
            <span>NODE-07 / 142ms</span>
          </span>
          <button className="btn btn-ghost">Sign in</button>
          <button className="btn btn-primary" onClick={onCta}>
            Request invite <Ic.arrow/>
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================
   HERO
   ========================================================= */
function Hero({ onCta }) {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = (n) => String(n).padStart(2, "0");
  const ts = `${fmt(time.getUTCHours())}:${fmt(time.getUTCMinutes())}:${fmt(time.getUTCSeconds())}`;

  return (
    <section className="hero" id="top">
      <div className="hero-bg"/>
      <div className="hero-grid-overlay"/>
      <div className="hero-inner">
        <div className="hero-top">
          <div className="eyebrow"><span className="dot"/>PRIVATE BUILD · ACCESS BY INVITE</div>
          <div className="coords">
            BUILD <span>0026.05.20</span><br/>
            STATUS <span>OPERATIONAL</span><br/>
            UTC <span>{ts}</span>
          </div>
        </div>

        <div className="hero-headline">
          <div className="hero-tagline">
            <h1>The conversation,<br/>made <span className="v1">alive</span>.</h1>
            <p className="lede">
              Metallic.V1 isn't another assistant. It's a private cognitive layer —
              one that remembers, reflects, and responds with emotional precision.
              Six modes. Your APIs. Built for your exact wavelength.
            </p>
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={onCta}>
              Request access <Ic.arrow/>
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => document.getElementById("product").scrollIntoView({behavior:"smooth"})}>
              See the system
            </button>
            <span className="eyebrow" style={{marginLeft: 8}}>
              ~ 2,418 ON THE WAITLIST
            </span>
          </div>
        </div>

        <div className="hero-foot">
          <div className="ticker">
            <span>NODES <b>14</b></span>
            <span>UPTIME <b>99.98%</b></span>
            <span>MODELS <b>27</b></span>
            <span>LATENCY <b>P50 142ms</b></span>
          </div>
          <div>{"// SCROLL TO ENTER"}</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MARQUEE
   ========================================================= */
function Marquee() {
  const items = [
    "ALWAYS-ON", "PRIVATE BY DEFAULT", "SIX COGNITIVE MODES", "BYOK",
    "REMOTE AGENTS", "VECTOR MEMORY", "27 MODELS", "EMOTIONAL PRECISION",
    "TEXT IT LIKE A FRIEND", "RUNS ON YOUR HARDWARE", "MULTI-MODAL"
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="marquee-item">{t}</span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   APP-SHELL PREVIEW — main interactive piece
   ========================================================= */
const VIEWS = [
  { id: "chat",   label: "Chat",         icon: "chat",  badge: "⌘1" },
  { id: "coder",  label: "Coder",        icon: "code",  badge: "⌘2" },
  { id: "hub",    label: "Developer Hub",icon: "hub",   badge: "⌘3" },
  { id: "api",    label: "API Playground", icon: "api", badge: "⌘4" },
  { id: "agent",  label: "Remote Agent", icon: "agent", badge: "⌘5" },
  { id: "ide",    label: "IDE Integration", icon: "ide", badge: "⌘6" },
];

function AppShellPreview() {
  const [view, setView] = useState("chat");
  const cur = VIEWS.find(v => v.id === view);

  return (
    <section className="app-preview-section shell" id="product">
      <div className="line-label">// THE SYSTEM</div>
      <div className="section-head">
        <h2>One shell. Six surfaces.<br/>All your minds, in one machine.</h2>
        <p>Switch surfaces with a keystroke. Every view shares the same memory, the same models, and the same private context. Try it — it's interactive.</p>
      </div>

      <div className="app-shell">
        <div className="app-titlebar">
          <div className="dots"><span/><span/><span/></div>
          <div className="addr">
            <span className="addr-pill">
              <span className="lock"><Ic.lock/></span>
              metallicv1://{cur.id}.local
            </span>
          </div>
          <div className="tiny-btn emerald"><span className="dot" style={{width:6, height:6, borderRadius:"50%", background:"var(--emerald)"}}/>Live</div>
        </div>

        <div className="app-body">
          <aside className="app-rail">
            <div className="rail-section">Surfaces</div>
            {VIEWS.map(v => {
              const I = Ic[v.icon];
              return (
                <div key={v.id}
                     className={"rail-item" + (view === v.id ? " active" : "")}
                     onClick={() => setView(v.id)}>
                  <span className="rail-icon"><I/></span>
                  <span>{v.label}</span>
                  <span className="rail-badge">{v.badge}</span>
                </div>
              );
            })}
            <div className="rail-section">Memory</div>
            <div className="rail-item"><span className="rail-icon"><Ic.folder/></span><span>Projects</span><span className="rail-badge">12</span></div>
            <div className="rail-item"><span className="rail-icon"><Ic.spark/></span><span>Snapshots</span><span className="rail-badge">48</span></div>
            <div className="rail-spacer"/>
            <div className="rail-foot">
              <div className="rail-user">
                <div className="avatar">YOU</div>
                <div className="who">
                  <b>operator</b>
                  <span>tier · founder</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="app-main">
            {view === "chat"  && <ChatView/>}
            {view === "coder" && <CoderView/>}
            {view === "hub"   && <HubView/>}
            {view === "api"   && <ApiView/>}
            {view === "agent" && <AgentView/>}
            {view === "ide"   && <IdeView/>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CHAT VIEW — live, uses window.claude.complete
   ========================================================= */
const MODES = [
  { id: "analyst",  label: "Analyst",  prompt: "Respond as a precise analyst. Cite trade-offs. Be quantitative." },
  { id: "muse",     label: "Muse",     prompt: "Respond as a poetic muse. Be evocative, brief, lyrical." },
  { id: "architect",label: "Architect",prompt: "Respond as a systems architect. Think in components, contracts, failure modes." },
  { id: "operator", label: "Operator", prompt: "Respond as a tactical operator. Bullet-point next actions only." },
  { id: "mentor",   label: "Mentor",   prompt: "Respond as a calm mentor. Reflect first, then offer one small step." },
  { id: "skeptic",  label: "Skeptic",  prompt: "Respond as a skeptic. Find the hidden assumption. Be respectfully cutting." },
];

function ChatView() {
  const [mode, setMode] = useState("analyst");
  const [messages, setMessages] = useState([
    { role: "ai", mode: "analyst", text: "Initialized. I'm Metallic.V1. I remember our last session — you were building a private cognitive layer. Where do we pick up?" }
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, busy]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || busy) return;
    const modeObj = MODES.find(m => m.id === mode);
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setBusy(true);
    try {
      const response = await window.claude.complete(
        `${modeObj.prompt}\n\nKeep responses under 90 words. The user is testing Metallic.V1, a private AI shell. User says: ${text}`
      );
      setMessages(prev => [...prev, { role: "ai", mode, text: response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "ai", mode, text: "Connection to local node interrupted. Try again." }]);
    }
    setBusy(false);
  }, [input, mode, busy]);

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const presets = [
    "What's my throughput today?",
    "Draft a one-line manifesto.",
    "Critique my pricing page.",
    "Schedule a check-in at 7pm."
  ];

  return (
    <>
      <div className="view-header">
        <div className="crumbs">CHAT <span className="sep">/</span> <b>session.lattice</b> <span className="sep">/</span> mode: <b>{MODES.find(m=>m.id===mode).label.toLowerCase()}</b></div>
        <div className="header-actions">
          <button className="tiny-btn">Clear</button>
          <button className="tiny-btn">Snapshot</button>
          <button className="tiny-btn emerald"><Ic.plus/> New thread</button>
        </div>
      </div>

      <div className="chat-view">
        <div className="chat-scroll" ref={scrollRef}>
          {messages.map((m, i) => (
            <div key={i} className={"msg " + (m.role === "user" ? "user" : "ai")}>
              <div className="av">{m.role === "user" ? "YOU" : "V1"}</div>
              <div className="bubble">
                {m.role === "ai" && m.mode && (
                  <div className="mode-tag"><span className="dot" style={{width:5, height:5, borderRadius:"50%", background:"var(--emerald-bright)"}}/>{m.mode}</div>
                )}
                {m.text}
              </div>
            </div>
          ))}
          {busy && (
            <div className="msg ai">
              <div className="av">V1</div>
              <div className="bubble">
                <div className="mode-tag"><span className="dot" style={{width:5, height:5, borderRadius:"50%", background:"var(--emerald-bright)"}}/>{mode}</div>
                <span className="thinking"><span/><span/><span/></span>
              </div>
            </div>
          )}
        </div>

        <div className="chat-compose">
          <div className="mode-strip">
            {MODES.map(m => (
              <button key={m.id}
                      className={"mode-chip" + (mode === m.id ? " active" : "")}
                      onClick={() => setMode(m.id)}>
                {m.label}
              </button>
            ))}
          </div>
          {messages.length < 2 && (
            <div className="mode-strip" style={{marginBottom: 10}}>
              {presets.map(p => (
                <button key={p} className="mode-chip" onClick={() => setInput(p)}>{p}</button>
              ))}
            </div>
          )}
          <div className="compose-box">
            <textarea
              rows={1}
              placeholder="Message Metallic.V1 — Shift+Enter for newline"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKey}
            />
            <button className="send-btn" onClick={send} disabled={busy || !input.trim()}>
              <Ic.send/> Send
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// Export to window for component sharing
Object.assign(window, { Ic, BrandMark, Spark, TopNav, Hero, Marquee, AppShellPreview, ChatView, MODES, VIEWS });
