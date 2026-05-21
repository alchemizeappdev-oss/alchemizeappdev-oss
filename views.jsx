/* global React */
const { useState: useS2, useEffect: useE2 } = React;

/* =========================================================
   CODER VIEW
   ========================================================= */
function CoderView() {
  const [active, setActive] = useS2("agent.ts");
  return (
    <>
      <div className="view-header">
        <div className="crumbs">CODER <span className="sep">/</span> <b>~/metallic/core</b> <span className="sep">/</span> branch: <b>main</b></div>
        <div className="header-actions">
          <button className="tiny-btn">⌘K</button>
          <button className="tiny-btn">Run</button>
          <button className="tiny-btn emerald">Commit · 3 files</button>
        </div>
      </div>
      <div className="coder-view">
        <div className="coder-files">
          <div className="file-node dir"><Ic.folder/> metallic/</div>
          <div className="file-node dir indent-1"><Ic.folder/> core/</div>
          <div className={"file-node indent-2" + (active==="agent.ts" ? " active" : "")} onClick={()=>setActive("agent.ts")}>
            <Ic.file/> agent.ts
          </div>
          <div className={"file-node indent-2" + (active==="memory.ts" ? " active" : "")} onClick={()=>setActive("memory.ts")}>
            <Ic.file/> memory.ts
          </div>
          <div className={"file-node indent-2" + (active==="modes.ts" ? " active" : "")} onClick={()=>setActive("modes.ts")}>
            <Ic.file/> modes.ts
          </div>
          <div className="file-node dir indent-1"><Ic.folder/> api/</div>
          <div className="file-node indent-2"><Ic.file/> routes.ts</div>
          <div className="file-node indent-2"><Ic.file/> auth.ts</div>
          <div className="file-node dir indent-1"><Ic.folder/> ui/</div>
          <div className="file-node indent-2"><Ic.file/> shell.tsx</div>
          <div className="file-node indent-1"><Ic.file/> package.json</div>
          <div className="file-node indent-1"><Ic.file/> README.md</div>
        </div>

        <div className="coder-editor">
          <div className="editor-tabs">
            <div className="editor-tab active"><Ic.file/> {active} <span className="dot-mod"/></div>
            <div className="editor-tab"><Ic.file/> memory.ts</div>
          </div>
          <div className="code">
            <div className="ln"><span className="num">1</span><span><span className="tk-c">// metallic.v1 — cognitive agent</span></span></div>
            <div className="ln"><span className="num">2</span><span><span className="tk-k">import</span> {"{"} <span className="tk-t">Mode</span>, <span className="tk-t">Memory</span> {"}"} <span className="tk-k">from</span> <span className="tk-s">"./core"</span>;</span></div>
            <div className="ln"><span className="num">3</span><span></span></div>
            <div className="ln"><span className="num">4</span><span><span className="tk-k">export class</span> <span className="tk-t">Agent</span> {"{"}</span></div>
            <div className="ln"><span className="num">5</span><span>{"  "}<span className="tk-k">private</span> mem: <span className="tk-t">Memory</span>;</span></div>
            <div className="ln"><span className="num">6</span><span>{"  "}<span className="tk-k">private</span> mode: <span className="tk-t">Mode</span> = <span className="tk-s">"analyst"</span>;</span></div>
            <div className="ln"><span className="num">7</span><span></span></div>
            <div className="ln hl"><span className="num">8</span><span>{"  "}<span className="tk-k">async</span> <span className="tk-fn">respond</span>(input: <span className="tk-t">string</span>): <span className="tk-t">Promise</span>{"<"}<span className="tk-t">string</span>{">"} {"{"}</span></div>
            <div className="ln"><span className="num">9</span><span>{"    "}<span className="tk-k">const</span> ctx = <span className="tk-k">await</span> <span className="tk-k">this</span>.mem.recall(input);</span></div>
            <div className="ln"><span className="num">10</span><span>{"    "}<span className="tk-k">const</span> thought = <span className="tk-k">await</span> <span className="tk-k">this</span>.<span className="tk-fn">reflect</span>(input, ctx);</span></div>
            <div className="ln"><span className="num">11</span><span>{"    "}<span className="tk-k">return</span> thought.<span className="tk-fn">withTone</span>(<span className="tk-k">this</span>.mode);</span></div>
            <div className="ln"><span className="num">12</span><span>{"  }"}</span></div>
            <div className="ln"><span className="num">13</span><span></span></div>
            <div className="ln"><span className="num">14</span><span>{"  "}<span className="tk-fn">setMode</span>(m: <span className="tk-t">Mode</span>) {"{"} <span className="tk-k">this</span>.mode = m; {"}"}</span></div>
            <div className="ln"><span className="num">15</span><span>{"}"}</span></div>
            <div className="ln"><span className="num">16</span><span></span></div>
            <div className="ln"><span className="num">17</span><span><span className="tk-k">const</span> <span className="tk-fn">v1</span> = <span className="tk-k">new</span> <span className="tk-t">Agent</span>();</span></div>
            <div className="ln"><span className="num">18</span><span><span className="tk-k">await</span> v1.<span className="tk-fn">respond</span>(<span className="tk-s">"hello"</span>);</span></div>
          </div>
        </div>

        <div className="coder-side">
          <div className="assist-head"><Ic.spark/> V1 Coder · suggesting</div>
          <div className="assist-body">
            <div>I noticed <code style={{fontFamily:"var(--mono)", color:"var(--emerald-bright)"}}>respond()</code> doesn't handle empty input. Want me to patch it?</div>
            <div className="diff-card">
              <div className="diff-h">agent.ts · line 8</div>
              <span className="rem">async respond(input: string) {"{"}</span>
              <span className="add">async respond(input: string) {"{"}</span>
              <span className="add">{"  "}if (!input?.trim()) return "";</span>
            </div>
            <div>Also detected: <b style={{color:"var(--text)"}}>3 unused imports</b> in <code style={{fontFamily:"var(--mono)"}}>memory.ts</code>.</div>
          </div>
          <div className="assist-foot">
            <button className="tiny-btn" style={{flex:1}}>Dismiss</button>
            <button className="tiny-btn emerald" style={{flex:1}}><Ic.check/> Apply</button>
          </div>
        </div>
      </div>
    </>
  );
}

/* =========================================================
   DEVELOPER HUB
   ========================================================= */
function HubView() {
  return (
    <>
      <div className="view-header">
        <div className="crumbs">DEVELOPER HUB <span className="sep">/</span> <b>overview</b></div>
        <div className="header-actions">
          <button className="tiny-btn">7d</button>
          <button className="tiny-btn emerald">24h</button>
          <button className="tiny-btn">Live</button>
        </div>
      </div>
      <div className="dash-view">
        <div className="kpi-row">
          <div className="kpi">
            <div className="label">Requests · 24h</div>
            <div className="val">48.2K <span className="delta">+12.4%</span></div>
            <div className="spark"><Spark data={[12,18,15,22,28,24,32,30,38,42,40,48]}/></div>
          </div>
          <div className="kpi">
            <div className="label">P50 Latency</div>
            <div className="val">142<span style={{fontSize:14, color:"var(--text-mute)"}}>ms</span> <span className="delta">-8ms</span></div>
            <div className="spark"><Spark data={[180,172,168,160,155,150,148,145,144,142,140,142]} color="#34d399"/></div>
          </div>
          <div className="kpi">
            <div className="label">Tokens / sec</div>
            <div className="val">2,418 <span className="delta">+4.1%</span></div>
            <div className="spark"><Spark data={[2100,2200,2150,2300,2280,2350,2400,2380,2420,2400,2410,2418]}/></div>
          </div>
          <div className="kpi">
            <div className="label">Error rate</div>
            <div className="val">0.02<span style={{fontSize:14, color:"var(--text-mute)"}}>%</span> <span className="delta">stable</span></div>
            <div className="spark"><Spark data={[0.05,0.04,0.03,0.04,0.02,0.03,0.02,0.02,0.03,0.02,0.02,0.02]} color="#fbbf24"/></div>
          </div>
        </div>

        <div className="panel" style={{marginBottom: 16}}>
          <div className="panel-head">
            Endpoints <span className="badge">Live</span>
            <button className="tiny-btn" style={{marginLeft:"auto"}}>Filter</button>
          </div>
          <div>
            <div className="endpoint-row">
              <div className="method post">POST</div>
              <div className="path">/v1/messages</div>
              <div className="lat">142ms · p50</div>
              <div className="status">● 200 OK</div>
            </div>
            <div className="endpoint-row">
              <div className="method get">GET</div>
              <div className="path">/v1/memory/recall</div>
              <div className="lat">38ms · p50</div>
              <div className="status">● 200 OK</div>
            </div>
            <div className="endpoint-row">
              <div className="method post">POST</div>
              <div className="path">/v1/modes/switch</div>
              <div className="lat">12ms · p50</div>
              <div className="status">● 200 OK</div>
            </div>
            <div className="endpoint-row">
              <div className="method put">PUT</div>
              <div className="path">/v1/agents/{"{id}"}/schedule</div>
              <div className="lat">88ms · p50</div>
              <div className="status">● 200 OK</div>
            </div>
            <div className="endpoint-row">
              <div className="method del">DEL</div>
              <div className="path">/v1/snapshots/{"{id}"}</div>
              <div className="lat">22ms · p50</div>
              <div className="status">● 200 OK</div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">Recent activity <span className="badge">14 events</span></div>
          <div style={{padding: "8px 16px"}}>
            {[
              { t: "00:14:21", l: "info", m: "snapshot.created · build-0421 · 2.4GB" },
              { t: "00:13:08", l: "ok",   m: "agent.deployed · daily-brief · node-07" },
              { t: "00:12:44", l: "info", m: "byok.linked · provider: cerebras" },
              { t: "00:11:02", l: "warn", m: "rate.near-limit · 92% of quota" },
              { t: "00:09:48", l: "ok",   m: "mode.switched · analyst → architect" },
            ].map((e, i) => (
              <div key={i} className={"term-line " + e.l} style={{padding:"6px 0"}}>
                <span className="ts">{e.t}</span>
                <span className="lvl">{e.l.toUpperCase()}</span>
                <span>{e.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* =========================================================
   API PLAYGROUND
   ========================================================= */
function ApiView() {
  return (
    <>
      <div className="view-header">
        <div className="crumbs">API PLAYGROUND <span className="sep">/</span> <b>POST /v1/messages</b></div>
        <div className="header-actions">
          <button className="tiny-btn">cURL</button>
          <button className="tiny-btn">Python</button>
          <button className="tiny-btn emerald">TypeScript</button>
        </div>
      </div>
      <div className="api-view">
        <div className="api-req">
          <div className="url-row">
            <span className="method-sel">POST</span>
            <input className="url-inp" defaultValue="https://api.metallicv1.com/v1/messages" readOnly/>
            <button className="send">Send</button>
          </div>
          <div className="api-head">Request body · application/json</div>
          <div className="api-body">
{"{\n"}
              {"  "}<span className="json-key">"model"</span>: <span className="json-str">"metallic-v1-core"</span>,<br/>
              {"  "}<span className="json-key">"mode"</span>: <span className="json-str">"analyst"</span>,<br/>
              {"  "}<span className="json-key">"memory"</span>: <span className="json-bool">true</span>,<br/>
              {"  "}<span className="json-key">"stream"</span>: <span className="json-bool">true</span>,<br/>
              {"  "}<span className="json-key">"max_tokens"</span>: <span className="json-num">1024</span>,<br/>
              {"  "}<span className="json-key">"messages"</span>: [<br/>
              {"    "}{"{"}<br/>
              {"      "}<span className="json-key">"role"</span>: <span className="json-str">"user"</span>,<br/>
              {"      "}<span className="json-key">"content"</span>: <span className="json-str">"Summarize Q2 burn vs runway"</span><br/>
              {"    "}{"}"}<br/>
              {"  "}],<br/>
              {"  "}<span className="json-key">"context"</span>: {"{"}<br/>
              {"    "}<span className="json-key">"sources"</span>: [<span className="json-str">"finance.notion"</span>, <span className="json-str">"stripe.live"</span>]<br/>
              {"  "}{"}"}<br/>
            {"}"}
          </div>
        </div>
        <div className="api-res">
          <div className="api-head" style={{display:"flex"}}>
            Response · <span className="json-str" style={{marginLeft:8}}>200 OK</span>
            <span style={{marginLeft:"auto", color:"var(--emerald-bright)"}}>· 142ms · 1,847 tokens</span>
          </div>
          <div className="api-body">
{"{\n"}
              {"  "}<span className="json-key">"id"</span>: <span className="json-str">"msg_01HJ7K4M9N2P3Q"</span>,<br/>
              {"  "}<span className="json-key">"mode"</span>: <span className="json-str">"analyst"</span>,<br/>
              {"  "}<span className="json-key">"recalled"</span>: <span className="json-num">12</span>,<br/>
              {"  "}<span className="json-key">"content"</span>: [<br/>
              {"    "}{"{"}<br/>
              {"      "}<span className="json-key">"type"</span>: <span className="json-str">"text"</span>,<br/>
              {"      "}<span className="json-key">"text"</span>: <span className="json-str">"Q2 burn averaged $182K/mo against $4.1M runway —"</span>{" "}<br/>
              {"      "}<span className="json-str">"~22 months remaining at current pace. Stripe MRR up 18%."</span><br/>
              {"    "}{"}"}<br/>
              {"  "}],<br/>
              {"  "}<span className="json-key">"usage"</span>: {"{"}<br/>
              {"    "}<span className="json-key">"input_tokens"</span>: <span className="json-num">412</span>,<br/>
              {"    "}<span className="json-key">"output_tokens"</span>: <span className="json-num">1435</span><br/>
              {"  "}{"}"},<br/>
              {"  "}<span className="json-key">"stop_reason"</span>: <span className="json-str">"end_turn"</span><br/>
            {"}"}
          </div>
        </div>
      </div>
    </>
  );
}

/* =========================================================
   REMOTE AGENT
   ========================================================= */
function AgentView() {
  const [sel, setSel] = useS2(0);
  const agents = [
    { name: "Morning Brief", desc: "0700 · summarize inbox + calendar", status: "running", progress: 64 },
    { name: "Inbox Triage",  desc: "every 15m · classify + reply drafts", status: "running", progress: 88 },
    { name: "Stripe Watcher", desc: "live · alert on > $5K events", status: "running", progress: 100 },
    { name: "Weekly Recap",  desc: "fri 1700 · brief to investors", status: "idle", progress: 0 },
    { name: "Doc Indexer",   desc: "on push · embed docs/*", status: "idle", progress: 0 },
  ];
  const logs = [
    { t: "00:14:22", l: "cmd",  m: "agent.run --name='Morning Brief'" },
    { t: "00:14:22", l: "info", m: "Connecting to memory.lattice ..." },
    { t: "00:14:23", l: "ok",   m: "Memory loaded · 1,248 nodes · 0.4s" },
    { t: "00:14:23", l: "info", m: "Reading inbox.gmail · 38 new threads" },
    { t: "00:14:24", l: "info", m: "Reading calendar.cal · 5 events today" },
    { t: "00:14:25", l: "info", m: "Mode: analyst → composing brief" },
    { t: "00:14:26", l: "ok",   m: "Brief assembled · 218 words" },
    { t: "00:14:26", l: "info", m: "Dispatching: sms · email · zo-mobile" },
    { t: "00:14:27", l: "ok",   m: "Delivered · ack from 3 channels" },
    { t: "00:14:27", l: "warn", m: "1 thread requires human · flagged" },
    { t: "00:14:28", l: "cmd",  m: "agent.sleep --until=tomorrow_0700" },
  ];

  return (
    <>
      <div className="view-header">
        <div className="crumbs">REMOTE AGENT <span className="sep">/</span> <b>{agents[sel].name}</b></div>
        <div className="header-actions">
          <button className="tiny-btn">Pause</button>
          <button className="tiny-btn">Logs</button>
          <button className="tiny-btn emerald"><Ic.plus/> New agent</button>
        </div>
      </div>
      <div className="remote-grid">
        <div className="remote-list">
          {agents.map((a, i) => (
            <div key={i} className={"agent-card" + (sel === i ? " active" : "")} onClick={() => setSel(i)}>
              <div className="top">
                <span className="name">{a.name}</span>
                <span className={"stat-dot" + (a.status === "idle" ? " idle" : "")}/>
              </div>
              <div className="desc">{a.desc}</div>
              {a.progress > 0 && (
                <div className="progress"><i style={{width: a.progress + "%"}}/></div>
              )}
            </div>
          ))}
        </div>
        <div className="terminal">
          {logs.map((e, i) => (
            <div key={i} className={"term-line " + e.l}>
              {e.l !== "cmd" && <span className="ts">{e.t}</span>}
              {e.l !== "cmd" && <span className="lvl">{e.l.toUpperCase()}</span>}
              <span>{e.m}</span>
            </div>
          ))}
          <div className="term-line cmd"><span className="thinking" style={{marginLeft:8}}><span/><span/><span/></span></div>
        </div>
      </div>
    </>
  );
}

/* =========================================================
   IDE INTEGRATION
   ========================================================= */
function IdeView() {
  const cons = [
    { name: "VS Code",   sub: "extension · v0.8.2",   stat: "live" },
    { name: "Cursor",    sub: "native bridge · v2",   stat: "live" },
    { name: "Zed",       sub: "agent protocol",       stat: "live" },
    { name: "Neovim",    sub: "metallic.nvim",        stat: "sync" },
    { name: "JetBrains", sub: "plugin · IDEA/PyCharm",stat: "live" },
    { name: "Xcode",     sub: "source ext · beta",    stat: "sync" },
  ];
  return (
    <>
      <div className="view-header">
        <div className="crumbs">IDE INTEGRATION <span className="sep">/</span> <b>connectors</b></div>
        <div className="header-actions">
          <button className="tiny-btn">Docs</button>
          <button className="tiny-btn emerald">Install CLI</button>
        </div>
      </div>
      <div className="ide-view">
        <div className="ide-stage">
          <div className="ide-canvas">
            {cons.map((c, i) => (
              <div key={i} className="connector-card">
                <div className="ico">{c.name.slice(0,2).toUpperCase()}</div>
                <div className="meta">
                  <b>{c.name}</b>
                  <span>{c.sub}</span>
                </div>
                <div className={"stat " + c.stat}>{c.stat === "live" ? "● Connected" : "◌ Syncing"}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="coder-side">
          <div className="assist-head"><Ic.spark/> Quick install</div>
          <div className="assist-body">
            <div style={{fontSize: 12, color: "var(--text-mute)", fontFamily: "var(--mono)"}}>One command. Any editor.</div>
            <div className="diff-card">
              <div className="diff-h">terminal</div>
              <div style={{color:"var(--emerald-bright)"}}>$ curl -fsSL metallicv1.com/i | sh</div>
              <div style={{color:"var(--text-mute)", marginTop: 6}}>→ detected: VS Code, Cursor</div>
              <div style={{color:"var(--text-mute)"}}>→ linking ~/.metallic</div>
              <div style={{color:"var(--emerald-bright)"}}>→ ready · ⌘⇧M to invoke</div>
            </div>
            <div style={{fontSize:13}}>Inline completions, chat-in-editor, agent-driven refactors, and shared memory across all your IDEs.</div>
          </div>
          <div className="assist-foot">
            <button className="tiny-btn emerald" style={{flex:1}}>Copy command</button>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { CoderView, HubView, ApiView, AgentView, IdeView });
