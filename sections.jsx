/* global React */
const { useState: useS3 } = React;

/* =========================================================
   MODES SECTION
   ========================================================= */
function ModesSection() {
  const cards = [
    { num: "01", title: "Analyst", glyph: "▲", tag: "PRECISION",
      copy: "Quantitative. Cites tradeoffs. Builds spreadsheets in its head and shows the math when asked." },
    { num: "02", title: "Muse", glyph: "✦", tag: "EVOCATIVE",
      copy: "Poetic and brief. Speaks in image and metaphor. Useful for naming things, copy, manifestos." },
    { num: "03", title: "Architect", glyph: "◇", tag: "SYSTEMS",
      copy: "Thinks in components, contracts, and failure modes. Drafts diagrams. Owns the long-term shape." },
    { num: "04", title: "Operator", glyph: "▣", tag: "TACTICAL",
      copy: "Cuts to next actions. Bullet points only. Useful when you're moving fast and the calendar is on fire." },
    { num: "05", title: "Mentor", glyph: "◉", tag: "REFLECTIVE",
      copy: "Mirrors back what it hears before responding. Offers one small step. Speaks slowly, on purpose." },
    { num: "06", title: "Skeptic", glyph: "✕", tag: "ADVERSARIAL",
      copy: "Finds the hidden assumption. Respectfully cutting. Calibrated to disagree, not to please." },
  ];
  return (
    <section id="modes" className="shell">
      <div className="line-label">// SIX COGNITIVE MODES</div>
      <div className="section-head">
        <h2>One model, six minds.<br/>Switch on demand.</h2>
        <p>Modes aren't presets — they're calibrated cognitive postures. Same context, same memory, same model. Different lens. Switch with ⌘1–6 or in-line with a slash.</p>
      </div>
      <div className="modes-grid">
        {cards.map(c => (
          <div key={c.num} className="mode-card">
            <div className="num">{c.num} / 06</div>
            <h3>{c.title}</h3>
            <div className="glyph" style={{fontSize: 56, fontWeight: 200, color: "var(--silver-2)"}}>{c.glyph}</div>
            <p>{c.copy}</p>
            <span className="tag">{c.tag}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   MANIFESTO
   ========================================================= */
function Manifesto() {
  return (
    <section className="manifesto">
      <div className="manifesto-inner">
        <div className="line-label">// THESIS</div>
        <p>
          Most AI was built to <em>please</em>.<br/>
          Metallic.V1 was built to <em>think</em>.<br/>
          <br/>
          To remember you. To reflect.<br/>
          To respond on your wavelength —<br/>
          not the lowest common one.
        </p>
      </div>
    </section>
  );
}

/* =========================================================
   MODELS TABLE
   ========================================================= */
function ModelsSection() {
  const rows = [
    { name: "Metallic Core", note: "in-house · cognitive lattice", ctx: "1M tokens", speed: "142 ms p50", mode: "Native" },
    { name: "Claude Opus 4.5", note: "anthropic · BYOK or routed", ctx: "200K", speed: "180 ms", mode: "Routed" },
    { name: "GPT-5 Turbo", note: "openai · BYOK", ctx: "512K", speed: "160 ms", mode: "BYOK" },
    { name: "Gemini 3 Pro", note: "google · BYOK", ctx: "2M", speed: "210 ms", mode: "BYOK" },
    { name: "Llama 4 405B", note: "meta · self-hosted", ctx: "256K", speed: "220 ms", mode: "Self" },
    { name: "Cerebras Inference", note: "ultra-low-latency", ctx: "128K", speed: "38 ms", mode: "Fast lane" },
    { name: "Groq Lightning", note: "tool-use specialist", ctx: "128K", speed: "44 ms", mode: "Fast lane" },
  ];
  return (
    <section id="models" className="shell">
      <div className="line-label">// MODEL MATRIX</div>
      <div className="section-head">
        <h2>Bring your keys.<br/>Or use ours.</h2>
        <p>Metallic.V1 routes between 27 models from 9 providers. Use our managed inference, plug in your own API keys, or self-host. The shell stays the same — only the underlying mind changes.</p>
      </div>
      <div className="models-table">
        <div className="models-row">
          <div>Model</div>
          <div>Context</div>
          <div>Latency</div>
          <div>Routing</div>
          <div></div>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="models-row">
            <div className="name"><b>{r.name}</b><small>{r.note}</small></div>
            <div className="ctx">{r.ctx}</div>
            <div className="speed">{r.speed}</div>
            <div><span className="mode">{r.mode}</span></div>
            <div className="pick"><button className="tiny-btn">Use</button></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   DEVELOPERS BLOCK
   ========================================================= */
function DevelopersBlock() {
  return (
    <section id="developers" className="shell">
      <div className="line-label">// FOR BUILDERS</div>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 48, alignItems:"center"}} className="dev-split">
        <div>
          <h2 style={{marginBottom: 24}}>Ship on top of<br/>your own thinking.</h2>
          <p style={{fontSize: 17, marginBottom: 24}}>
            Every surface in Metallic.V1 is an API. Spawn agents from a webhook.
            Pipe memory from your CRM. Query the cognitive layer from any language,
            any runtime, anywhere.
          </p>
          <ul style={{listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:14}}>
            {[
              "REST + streaming SSE + WebSocket transports",
              "Bring-your-own-key for any provider, any model",
              "Scheduled agents with cron, webhooks, or natural language",
              "Vector + symbolic memory, queryable from your stack",
              "OpenAPI 3.1 spec · TypeScript, Python, Go, Rust SDKs",
            ].map(t => (
              <li key={t} style={{display:"flex", gap:12, alignItems:"flex-start", fontSize:15, color:"var(--text-dim)"}}>
                <span style={{color:"var(--emerald-bright)", marginTop:4, flexShrink:0}}><Ic.check/></span>
                {t}
              </li>
            ))}
          </ul>
          <div style={{display:"flex", gap:10, marginTop: 32}}>
            <button className="btn btn-outline">Read docs <Ic.ext/></button>
            <button className="btn btn-primary">Get API key <Ic.arrow/></button>
          </div>
        </div>
        <div className="panel" style={{background:"var(--bg-1)"}}>
          <div className="panel-head">
            <span style={{fontFamily:"var(--mono)", fontSize: 11, color:"var(--text-mute)", letterSpacing:"0.1em"}}>QUICKSTART · TYPESCRIPT</span>
            <button className="tiny-btn" style={{marginLeft:"auto"}}>Copy</button>
          </div>
          <div className="code" style={{padding: "16px 0", maxHeight: 320}}>
            <div className="ln"><span className="num">1</span><span><span className="tk-k">import</span> {"{ "}<span className="tk-t">Metallic</span>{" }"} <span className="tk-k">from</span> <span className="tk-s">"@metallicv1/sdk"</span>;</span></div>
            <div className="ln"><span className="num">2</span><span></span></div>
            <div className="ln"><span className="num">3</span><span><span className="tk-k">const</span> v1 = <span className="tk-k">new</span> <span className="tk-t">Metallic</span>({"{"}</span></div>
            <div className="ln"><span className="num">4</span><span>{"  "}apiKey: process.env.<span className="tk-t">METALLIC_KEY</span>,</span></div>
            <div className="ln"><span className="num">5</span><span>{"  "}mode: <span className="tk-s">"analyst"</span>,</span></div>
            <div className="ln"><span className="num">6</span><span>{"  "}memory: <span className="tk-bool" style={{color:"#c084fc"}}>true</span></span></div>
            <div className="ln"><span className="num">7</span><span>{"}"});</span></div>
            <div className="ln"><span className="num">8</span><span></span></div>
            <div className="ln"><span className="num">9</span><span><span className="tk-k">const</span> stream = v1.messages.<span className="tk-fn">stream</span>({"{"}</span></div>
            <div className="ln"><span className="num">10</span><span>{"  "}content: <span className="tk-s">"What broke yesterday?"</span></span></div>
            <div className="ln"><span className="num">11</span><span>{"}"});</span></div>
            <div className="ln"><span className="num">12</span><span></span></div>
            <div className="ln hl"><span className="num">13</span><span><span className="tk-k">for await</span> (<span className="tk-k">const</span> chunk <span className="tk-k">of</span> stream) {"{"}</span></div>
            <div className="ln"><span className="num">14</span><span>{"  "}process.stdout.<span className="tk-fn">write</span>(chunk.text);</span></div>
            <div className="ln"><span className="num">15</span><span>{"}"}</span></div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html:`
        @media (max-width: 900px) { .dev-split { grid-template-columns: 1fr !important; } }
      `}}/>
    </section>
  );
}

/* =========================================================
   FAQ
   ========================================================= */
function FaqSection() {
  const items = [
    { q: "What is Metallic.V1, really?",
      a: "A private cognitive shell. Six modes, persistent memory, your APIs. Think: a personal operations layer between you and every model worth using — running on a node that's actually yours." },
    { q: "How is it different from ChatGPT or Claude?",
      a: "Those are minds. Metallic.V1 is the body around the mind. We route to all the major models (and route smarter than they route themselves), but we add memory, modes, agents, and a shell that holds your work between sessions — not just the conversation." },
    { q: "What does 'private build · access by invite' mean?",
      a: "We're selective about who gets in. Operators, founders, and builders with a real use case. The waitlist is open — request access at pricing.html and we'll respond within 48 hours." },
    { q: "Can I bring my own model keys?",
      a: "Yes — Anthropic, OpenAI, Google, Cerebras, Groq, Mistral, Together, Fireworks, and any OpenAI-compatible endpoint. Your keys, your bills, our routing logic on top." },
    { q: "What about my data?",
      a: "Your memory lives on your node. We don't train on it, we don't index it for ads, we don't have a 'we may use this' clause buried on page 14. Encrypted at rest, encrypted in transit, snapshot-restorable." },
    { q: "Does it run on mobile?",
      a: "Native iOS and Android. Text it like a friend, voice-call it like a friend, or hand it your screen and ask it what it sees. Same memory across surfaces." },
    { q: "How much does it cost?",
      a: "Three tiers: Operator at $250/mo, Senior Engineer from $1,300/mo, and SaaS & Enterprise from $3,000/mo. All tiers include access to Metallic Core. Bring your own API keys for any provider." },t GA." },
  ];
  return (
    <section id="faq" className="shell">
      <div className="line-label">// FREQUENTLY ASKED</div>
      <div className="section-head">
        <h2>Plain answers.</h2>
      </div>
      <div className="faq-list">
        {items.map((it, i) => (
          <details key={i} className="faq-item">
            <summary>
              <span className="q-num">0{i+1}</span>
              <span>{it.q}</span>
              <span className="caret"><Ic.plus/></span>
            </summary>
            <div className="answer">{it.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   CTA + FOOTER
   ========================================================= */
function CtaSection() {
  const [email, setEmail] = useS3("");
  const [done, setDone] = useS3(false);
  const submit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  };
  return (
    <section className="shell" id="invite">
      <div className="cta-block">
        <div className="cta-grid">
          <div>
            <div className="eyebrow" style={{marginBottom: 16}}><span className="dot"/>PRIVATE BUILD · ACCESS BY INVITE</div>
            <h2>If you build with intent,<br/>we want you on the lattice.</h2>
            <p style={{fontSize: 16, marginTop: 16, maxWidth: 520}}>
              We're letting in a small batch each week. Tell us where you'd point Metallic.V1 first and we'll get back inside 48 hours.
            </p>
          </div>
          <form className="cta-form" onSubmit={submit}>
            {!done ? (
              <>
                <div className="email-row">
                  <input
                    type="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary" style={{height: 40, margin: 0}}>
                    Request invite <Ic.arrow/>
                  </button>
                </div>
                <div className="cta-fineprint">
                  ↳ Or write us directly: <a style={{color:"var(--emerald-bright)"}} href="mailto:info@metallicv1.com">info@metallicv1.com</a>
                </div>
              </>
            ) : (
              <div className="email-row" style={{padding: "18px 20px", borderColor:"rgba(52,211,153,0.5)"}}>
                <span style={{color:"var(--emerald-bright)", marginRight: 10}}><Ic.check/></span>
                <span style={{color:"var(--text)"}}>You're on the list — check {email} for next steps.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="footer-grid">
          <div className="foot-brand">
            <a className="brand" href="#top">
              <span className="brand-mark"><BrandMark size={26}/></span>
              <span style={{fontSize:14}}>METALLIC<span className="ver">.V1</span></span>
            </a>
            <p className="desc">
              A private cognitive shell. Built for operators, founders, and anyone who treats their attention as the asset it is.
            </p>
            <div className="eyebrow" style={{marginTop: 12}}>
              <span className="dot"/>NODE-07 / OPERATIONAL
            </div>
          </div>
          <div className="foot-col">
            <h5>Product</h5>
            <ul>
              <li><a href="#product">Chat</a></li>
              <li><a href="#product">Coder</a></li>
              <li><a href="#product">Developer Hub</a></li>
              <li><a href="#product">API Playground</a></li>
              <li><a href="#product">Remote Agents</a></li>
              <li><a href="#product">IDE Integration</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>System</h5>
            <ul>
              <li><a href="#modes">Cognitive Modes</a></li>
              <li><a href="#models">Model Matrix</a></li>
              <li><a href="#developers">For Builders</a></li>
              <li><a href="#">Memory Lattice</a></li>
              <li><a href="#">Snapshots</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Company</h5>
            <ul>
              <li><a href="#">Manifesto</a></li>
              <li><a href="#">Team</a></li>
              <li><a href="#">Brand</a></li>
              <li><a href="#">Changelog</a></li>
              <li><a href="#">Newsletter</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Contact</h5>
            <ul>
              <li><a href="mailto:info@metallicv1.com">info@metallicv1.com</a></li>
              <li><a href="#">Discord</a></li>
              <li><a href="#">X / Twitter</a></li>
              <li><a href="#">GitHub</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <div className="left">
            <span>© Metallic.V1 Systems · 2026</span>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Security</a>
          </div>
          <div>BUILD 0026.05.20 · UTC <span style={{color:"var(--emerald-bright)"}}>OPERATIONAL</span></div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { ModesSection, Manifesto, ModelsSection, DevelopersBlock, FaqSection, CtaSection, Footer });
