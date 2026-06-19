import { useState } from "react"
import { C, F } from "../constants"

const GitSlantBg = () => (
  <div style={{
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    overflow: "hidden", zIndex: 0, pointerEvents: "none", opacity: 0.15,
  }}>
    <div style={{
      position: "absolute", top: -100, right: -200, width: 800, height: 1200,
      background: `repeating-linear-gradient(45deg, ${C.border} 0px, ${C.border} 1px, transparent 1px, transparent 60px)`,
      transform: "rotate(-10deg)",
      maskImage: "radial-gradient(circle at center, black 0%, transparent 70%)",
      WebkitMaskImage: "radial-gradient(circle at center, black 0%, transparent 70%)",
    }} />
    <div style={{
      position: "absolute", top: "25%", left: "10%",
      fontSize: 80, color: C.sticker, opacity: 1, fontFamily: F.mono, fontWeight: 700,
      transform: "rotate(-15deg)"
    }}>
      git pull
    </div>
    <div style={{
      position: "absolute", top: "60%", right: "8%",
      fontSize: 100, color: C.sticker, opacity: 5, fontFamily: F.mono, fontWeight: 700,
      transform: "rotate(20deg)"
    }}>
      MERGE
    </div>
    <div style={{
      position: "absolute", top: "35%", left: "73%",
      fontSize: 80, color: C.sticker, opacity: 1, fontFamily: F.mono, fontWeight: 700,
      transform: "rotate(-25deg)"
    }}>
      push
    </div>
    <div style={{
      position: "absolute", top: "6%", right: "8%",
      fontSize: 100, color: C.sticker, opacity: 5, fontFamily: F.mono, fontWeight: 700,
      transform: "rotate(20deg)"
    }}>
      Commit
    </div>
    <div style={{
      position: "absolute", top: "60%", right: "70%",
      fontSize: 100, color: C.sticker, opacity: 5, fontFamily: F.mono, fontWeight: 700,
      transform: "rotate(-50deg)"
    }}>
      clone
    </div>
    <div style={{ position: "absolute", top: "12%", left: "5%", fontSize: 90, color: C.sticker, opacity: 0.6, fontFamily: F.mono, fontWeight: 700, transform: "rotate(-15deg)" }}> PULL </div>
    <div style={{ position: "absolute", top: "22%", right: "45%", fontSize: 75, color: C.sticker, opacity: 0.5, fontFamily: F.mono, fontWeight: 700, transform: "rotate(35deg)" }}> FETCH </div>
    <div style={{ position: "absolute", top: "45%", left: "12%", fontSize: 110, color: C.sticker, opacity: 0.5, fontFamily: F.mono, fontWeight: 700, transform: "rotate(10deg)" }}> CLONE </div>
    <div style={{ position: "absolute", top: "78%", right: "35%", fontSize: 85, color: C.sticker, opacity: 0.6, fontFamily: F.mono, fontWeight: 700, transform: "rotate(-30deg)" }}> STATUS </div>
    <div style={{ position: "absolute", top: "3%", left: "40%", fontSize: 95, color: C.sticker, opacity: 0.5, fontFamily: F.mono, fontWeight: 700, transform: "rotate(-5deg)" }}> BRANCH </div>
    <div style={{ position: "absolute", top: "85%", left: "8%", fontSize: 105, color: C.sticker, opacity: 0.7, fontFamily: F.mono, fontWeight: 700, transform: "rotate(18deg)" }}> REBASE </div>
    <div style={{ position: "absolute", top: "52%", right: "22%", fontSize: 95, color: C.sticker, opacity: 0.5, fontFamily: F.mono, fontWeight: 700, transform: "rotate(45deg)" }}> REVERT </div>
    <div style={{ position: "absolute", top: "72%", left: "48%", fontSize: 80, color: C.sticker, opacity: 0.8, fontFamily: F.mono, fontWeight: 700, transform: "rotate(-12deg)" }}> ADD </div>
    <div style={{ position: "absolute", top: "90%", right: "15%", fontSize: 100, color: C.sticker, opacity: 0.7, fontFamily: F.mono, fontWeight: 700, transform: "rotate(25deg)" }}> INIT </div>
    <div style={{ position: "absolute", top: "1%", left: "9%", fontSize: 85, color: C.sticker, opacity: 0.6, fontFamily: F.mono, fontWeight: 700, transform: "rotate(18deg)" }}> CHECKOUT </div>
    <div style={{ position: "absolute", top: "2%", right: "30%", fontSize: 70, color: C.sticker, opacity: 0.5, fontFamily: F.mono, fontWeight: 700, transform: "rotate(12deg)" }}> LOG </div>
    <div style={{ position: "absolute", top: "18%", right: "1%", fontSize: 95, color: C.sticker, opacity: 0.6, fontFamily: F.mono, fontWeight: 700, transform: "rotate(65deg)" }}> DIFF </div>
    <div style={{ position: "absolute", bottom: "1%", left: "25%", fontSize: 80, color: C.sticker, opacity: 0.6, fontFamily: F.mono, fontWeight: 700, transform: "rotate(-5deg)" }}> REMOTE </div>
    <div style={{ position: "absolute", bottom: "2%", right: "2%", fontSize: 110, color: C.sticker, opacity: 1, fontFamily: F.mono, fontWeight: 700, transform: "rotate(15deg)" }}> TAG </div>
    <div style={{ position: "absolute", bottom: "15%", left: "-1%", fontSize: 85, color: C.sticker, opacity: 0.6, fontFamily: F.mono, fontWeight: 700, transform: "rotate(40deg)" }}> BLAME </div>
    <div style={{ position: "absolute", top: "28%", left: "-3%", fontSize: 90, color: C.sticker, opacity: 0.5, fontFamily: F.mono, fontWeight: 700, transform: "rotate(-20deg)" }}> PUSH </div>

</div>
)

// orbit
const Orbital = () => (
  <div style={{ position: "relative", width: 120, height: 120, flexShrink: 0, zIndex: 2 }}>
    {/* Centre */}
    <div style={{
      position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
      width: 44, height: 44, borderRadius: "50%",
      background: C.surface2, border: `1px solid ${C.border2}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 18, zIndex: 2,
    }}>
      ⬡
    </div>
    {/* Orbit ring */}
    <div style={{
      position: "absolute", top: "50%", left: "50%", width: 96, height: 96,
      marginTop: -48, marginLeft: -48, borderRadius: "50%",
      border: `1px dashed ${C.border2}`,
    }} />
    {/* 4 agent dots */}
    {[
      { anim: "orbitA", color: "#60A5FA", icon: "⬇", label: "Ingest" },
      { anim: "orbitB", color: "#C084FC", icon: "⬡", label: "Graph" },
      { anim: "orbitC", color: "#2DD4BF", icon: "⏱", label: "History" },
      { anim: "orbitD", color: "#4ADE80", icon: "🔧", label: "Fix" },
    ].map(({ anim, color, icon }) => (
      <div key={anim} style={{
        position: "absolute", top: "50%", left: "50%", width: 28, height: 28,
        marginTop: -14, marginLeft: -14, borderRadius: "50%",
        background: `${color}18`, border: `1.5px solid ${color}55`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 11, animation: `${anim} 6s linear infinite`, zIndex: 3,
      }}>
        {icon}
      </div>
    ))}
  </div>
)

// agents
const agents = [
  { icon: "⬇", color: "#60A5FA", name: "Ingestion Agent", desc: "Clones your repo, reads every file, and extracts imports using regex + Llama 3.3-70B LLM." },
  { icon: "⬡", color: "#C084FC", name: "Graph Agent",     desc: "Builds a Neo4j knowledge graph — each file is a node, each import is a directed edge." },
  { icon: "⏱", color: "#2DD4BF", name: "History Agent",   desc: "Attaches git commit history, authors, and last-modified dates to every node via GitHub API." },
  { icon: "🔧", color: "#4ADE80", name: "Maintenance Agent", desc: "Detects dead code with zero incoming edges, documents critical files, and opens GitHub PRs autonomously." },
]

const features = [
  {
    icon: "⬡", title: "Time-Travel Graph", color: "#60A5FA",
    detail: "See how every file connects to every other — like Obsidian for code. Use the timeline slider to step through versions and watch your architecture evolve from its initial commit to today.",
    preview: (
      <div style={{ display: "flex", flexDirection: "column", gap: 6, opacity: 0.7 }}>
        {["api/main.py", "api/routes.py", "auth/jwt.py", "db/session.py"].map((f, i) => (
          <div key={f} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: i * 16, flexShrink: 0 }} />
            <div style={{
              flex: 1, padding: "4px 10px", borderRadius: 6,
              background: C.surface2, border: `1px solid ${C.border}`,
              fontSize: 11, fontFamily: F.mono, color: C.textMuted,
            }}>
              {f.split("/").pop()}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: "⚠", title: "Dead Code Detection", color: "#F97316",
    detail: "Files with zero incoming edges — nobody imports them — are automatically flagged as dead code. Agents verify and confirm with high confidence.",
    preview: (
      <div style={{ display: "flex", flexDirection: "column", gap: 6, opacity: 0.7 }}>
        {[
          { name: "utils/helpers.py", dead: true },
          { name: "auth/jwt.py",      dead: false },
          { name: "db/migrations.py", dead: true },
          { name: "api/routes.py",    dead: false },
        ].map(({ name, dead }) => (
          <div key={name} style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "4px 10px", borderRadius: 6,
            background: dead ? "rgba(249,115,22,0.07)" : C.surface2,
            border: `1px solid ${dead ? "rgba(249,115,22,0.25)" : C.border}`,
            fontSize: 11, fontFamily: F.mono, color: dead ? "#F97316" : C.textMuted,
          }}>
            <span>{dead ? "⚠" : "◎"}</span>
            {name.split("/").pop()}
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: "✦", title: "Auto-PR Generation", color: "#4ADE80",
    detail: "Critical files — those depended on by many others — get auto-generated markdown documentation committed on a new branch and opened as a GitHub Pull Request.",
    preview: (
      <div style={{ opacity: 0.7 }}>
        <div style={{
          padding: "8px 12px", borderRadius: 8,
          background: "rgba(34,197,94,0.07)", border: "1px solid rgba(34,197,94,0.25)",
          fontSize: 11, lineHeight: 1.7,
        }}>
          <div style={{ color: "#4ADE80", fontWeight: 600, marginBottom: 4 }}>✦ PR #42 opened</div>
          <div style={{ fontFamily: F.mono, color: C.textMuted, fontSize: 10 }}>
            [RepoMap] docs: auth/jwt.py<br />
            branch: repomap/docs-auth-jwt-py<br />
            base: main
          </div>
        </div>
      </div>
    ),
  },
]

const HoverCard = ({ children, style = {} }) => {
  const [hover, setHover] = useState(false)
  return (
    <div 
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...style,
        background: C.surface,
        border: `1px solid ${hover ? C.border2 : C.border}`,
        borderRadius: 14,
        padding: "22px 18px",
        position: "relative",
        transform: hover ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hover ? "var(--shadow-md)" : "none",
        transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
      }}
    >
      {children}
    </div>
  )
}

const HoverFeatureRow = ({ feature, index }) => {
  const [hover, setHover] = useState(false)
  const { icon, title, detail, color, preview } = feature
  return (
    <div 
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "grid", gridTemplateColumns: index % 2 === 0 ? "1fr 340px" : "340px 1fr", gap: 32,
        background: C.surface, border: `1px solid ${hover ? color + "55" : C.border}`,
        borderRadius: 16, padding: "32px 36px", alignItems: "center",
        transform: hover ? "scale(1.01)" : "scale(1)",
        boxShadow: hover ? `0 12px 40px ${color}15` : "none",
        transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
      }}
    >
      <div style={{ order: index % 2 === 0 ? 0 : 1 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          width: 44, height: 44, borderRadius: 12,
          background: hover ? `${color}25` : `${color}12`,
          border: `1px solid ${color}28`, fontSize: 20, marginBottom: 16,
          transform: hover ? "rotate(-5deg)" : "rotate(0)",
          transition: "all 0.3s",
        }}>
          {icon}
        </div>
        <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, letterSpacing: -0.3, marginBottom: 12, fontFamily: F.sans }}>
          {title}
        </h3>
        <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.75 }}>
          {detail}
        </p>
      </div>
      <div style={{ order: index % 2 === 0 ? 1 : 0, transition: "transform 0.4s", transform: hover ? "translateX(5px)" : "none" }}>
        {preview}
      </div>
    </div>
  )
}

// url
const HomeInput = ({ onAnalyze, onDemo1, onDemo2, loading }) => {
  const [val, setVal] = useState("")

  return (
    <div style={{ width: "100%", maxWidth: 560, position: "relative", zIndex: 2 }}>
      <div style={{
        display: "flex", background: C.surface, border: `1.5px solid ${C.border2}`,
        borderRadius: 14, overflow: "hidden", boxShadow: "var(--shadow-md)",
      }}>
        <span style={{
          padding: "0 14px", fontSize: 13, fontFamily: F.mono, color: C.textFaint,
          display: "flex", alignItems: "center", borderRight: `1px solid ${C.border}`, flexShrink: 0,
        }}>
          github.com/
        </span>
        <input
          value={val} onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === "Enter" && val && onAnalyze("https://github.com/" + val)}
          placeholder="owner/repository"
          style={{
            flex: 1, padding: "14px 16px", background: "transparent", border: "none", outline: "none",
            fontSize: 15, fontFamily: F.mono, color: C.text,
          }}
        />
        <button
          onClick={() => val && onAnalyze("https://github.com/" + val)} disabled={loading || !val}
          style={{
            padding: "0 24px", background: val ? C.accent : C.border, color: val ? C.bg : C.textFaint,
            border: "none", fontSize: 14, fontWeight: 600, cursor: val ? "pointer" : "default",
            flexShrink: 0, transition: "background 0.2s", fontFamily: F.sans,
          }}
        >
          Analyze →
        </button>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 16, justifyContent: "center" }}>
        <span style={{ fontSize: 13, color: C.textFaint, alignSelf: "center" }}>or try:</span>
        {[
          { label: "⚠ Maintenance Demo", fn: onDemo1 },
          { label: "⬡ Time-Travel (Flask)", fn: onDemo2 },
        ].map(({ label, fn }) => (
          <button key={label} onClick={fn} disabled={loading} style={{
            padding: "6px 14px", borderRadius: 8, border: `1px solid ${C.border2}`,
            background: C.surface, color: C.textMuted, fontSize: 13, cursor: "pointer",
            fontFamily: F.sans, transition: "background 0.2s, border-color 0.2s",
          }}
          onMouseEnter={e => { e.target.style.background = C.surface2; e.target.style.borderColor = C.accentSoft; }}
          onMouseLeave={e => { e.target.style.background = C.surface; e.target.style.borderColor = C.border2; }}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Homepage({ onAnalyze, onDemo1, onDemo2, loading }) {
  return (
    <div style={{
      flex: 1, overflowY: "auto", display: "flex", flexDirection: "column",
      alignItems: "center", position: "relative"
    }}>
      <GitSlantBg />

      <section style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        textAlign: "center", padding: "72px 24px 56px", gap: 28, width: "100%", position: "relative"
      }}>
        <Orbital />
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{
            fontSize: 13, fontFamily: F.mono, color: C.textFaint, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 14,
          }}>
            4 agents · Band pub-sub · Neo4j graph
          </div>
          <h1 style={{
            fontSize: 52, fontWeight: 700, color: C.text, letterSpacing: -1.5, lineHeight: 1.1, marginBottom: 16, fontFamily: F.sans,
          }}>
            Understand any<br />codebase instantly
          </h1>
          <p style={{
            fontSize: 17, color: C.textMuted, lineHeight: 1.7, maxWidth: 520, margin: "0 auto",
          }}>
            Give RepoMap read access to a GitHub repo and it maps every file,
            finds dead code, and opens cleanup PRs — autonomously.
          </p>
        </div>
        <HomeInput onAnalyze={onAnalyze} onDemo1={onDemo1} onDemo2={onDemo2} loading={loading} />
      </section>

      <section style={{ width: "100%", maxWidth: 900, padding: "0 24px 64px", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 11, fontFamily: F.mono, color: C.textFaint, letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: 10 }}>
            How it works
          </div>
          <h2 style={{ fontSize: 30, fontWeight: 700, color: C.text, letterSpacing: -0.5, fontFamily: F.sans }}>
            4 agents, one pipeline
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {agents.map((agent, i) => (
            <HoverCard key={agent.name}>
              <div style={{ marginBottom: 14 }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  width: 40, height: 40, borderRadius: 10, background: `${agent.color}14`,
                  border: `1px solid ${agent.color}30`, fontSize: 18, marginBottom: 12,
                }}>
                  {agent.icon}
                </div>
                <div style={{ fontSize: 10, fontFamily: F.mono, color: agent.color, fontWeight: 600, letterSpacing: "0.5px", marginBottom: 6 }}>
                  0{i + 1}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 8, lineHeight: 1.3 }}>
                  {agent.name}
                </div>
              </div>
              <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7 }}>
                {agent.desc}
              </p>
              {i < 3 && <div style={{ position: "absolute", top: "50%", right: -10, fontSize: 12, color: C.textDim, zIndex: 1 }}>→</div>}
            </HoverCard>
          ))}
        </div>
      </section>

      <section style={{ width: "100%", maxWidth: 900, padding: "0 24px 80px", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 11, fontFamily: F.mono, color: C.textFaint, letterSpacing: "1.2px", textTransform: "uppercase", marginBottom: 10 }}>
            What you get
          </div>
          <h2 style={{ fontSize: 30, fontWeight: 700, color: C.text, letterSpacing: -0.5, fontFamily: F.sans }}>
            Three powerful outputs
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {features.map((feature, i) => (
            <HoverFeatureRow key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </section>

      {/* Footer*/}
      <footer style={{
        width: "100%", padding: "40px 24px", borderTop: `1px solid ${C.border}`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: C.surface2, position: "relative", zIndex: 2,
      }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.text, fontFamily: F.sans, marginBottom: 8 }}>
          ⬡ RepoMap
        </div>
        <div style={{ fontSize: 13, color: C.textMuted, fontFamily: F.sans, textAlign: "center", lineHeight: 1.6 }}>
          Built for the Hackathon by <strong>Gaadiwalaaya</strong>.<br/>
          Check out the repo at <a href="https://github.com/gaadiwalaaya" target="_blank" rel="noreferrer" style={{ color: C.accent, textDecoration: "none" }}>github.com/gaadiwalaaya</a>
        </div>
      </footer>
    </div>
  )
}
