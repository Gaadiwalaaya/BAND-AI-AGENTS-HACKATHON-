import { C, FONTS } from "../../constants"

const STEPS = [
  {
    icon: "⬇",
    color: "#3B82F6",
    label: "Ingestion Agent",
    desc: "Clones repo, reads every file, extracts imports via regex + Llama 3.3-70B LLM analysis",
  },
  {
    icon: "⬡",
    color: "#A855F7",
    label: "Graph Agent",
    desc: "Builds a Neo4j dependency graph — File nodes connected by DEPENDS_ON edges",
  },
  {
    icon: "⏱",
    color: "#14B8A6",
    label: "History Agent",
    desc: "Attaches git commit history, authors, and dates to every node via GitHub API",
  },
  {
    icon: "🔧",
    color: "#34D399",
    label: "Maintenance Agent",
    desc: "Detects dead code, documents critical files, and autonomously opens GitHub PRs",
  },
]

const FEATURES = [
  { icon: "⬡", label: "Dependency Graph",    color: C.accent,   desc: "Visual file connectivity like Obsidian" },
  { icon: "⚠", label: "Dead Code Detection", color: C.dead,     desc: "Files with zero incoming imports" },
  { icon: "⭐", label: "Critical Files",      color: C.accent,   desc: "High-impact nodes across the codebase" },
  { icon: "✦", label: "Auto-PR Generation",  color: C.success,  desc: "Autonomous GitHub PR creation" },
  { icon: "⏱", label: "Commit History",      color: "#14B8A6",  desc: "Git history attached to every node" },
]

export default function Overview({ hasData }) {
  return (
    <div className="fade-up">

      {/* Brand pill */}
      <div style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 10px",
        borderRadius: 20,
        background: C.accentBg,
        border: `1px solid ${C.accentBorder}`,
        marginBottom: 16,
      }}>
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: C.accent, animation: "pulse 1.5s ease-in-out infinite" }} />
        <span style={{ fontSize: 9, fontWeight: 700, color: C.accent, letterSpacing: "0.8px", fontFamily: FONTS.mono }}>
          BAND-POWERED · 4 AGENTS
        </span>
      </div>

      {/* Headline */}
      <div style={{
        fontSize: 15,
        fontWeight: 700,
        fontFamily: FONTS.display,
        color: C.text,
        marginBottom: 6,
        letterSpacing: -0.3,
        lineHeight: 1.3,
      }}>
        AI codebase intelligence<br />at a glance
      </div>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
        {hasData
          ? "Click any node in the graph to inspect its details, imports, and commit history."
          : "Paste a GitHub URL above, or try one of the demos to see how it works."}
      </div>

      
      <div style={{
        fontSize: 9, fontWeight: 700, color: C.textFaint,
        letterSpacing: "0.7px", textTransform: "uppercase",
        fontFamily: FONTS.mono, marginBottom: 10,
      }}>
        Agent Pipeline via Band
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
        {STEPS.map((step, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            {/* Connector */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
              <div style={{
                width: 26, height: 26,
                borderRadius: 8,
                background: `${step.color}12`,
                border: `1px solid ${step.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, flexShrink: 0,
              }}>
                {step.icon}
              </div>
              {i < STEPS.length - 1 && (
                <div style={{
                  width: 1, height: 12,
                  background: `linear-gradient(to bottom, ${step.color}40, transparent)`,
                  margin: "2px 0",
                }} />
              )}
            </div>

            <div style={{ paddingTop: 4 }}>
              <div style={{
                fontSize: 10, fontWeight: 700,
                color: step.color,
                fontFamily: FONTS.mono,
                marginBottom: 2,
              }}>
                {step.label}
              </div>
              <div style={{ fontSize: 10, color: C.textMuted, lineHeight: 1.6 }}>
                {step.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: C.border, margin: "16px 0" }} />

      {/* Features */}
      <div style={{
        fontSize: 9, fontWeight: 700, color: C.textFaint,
        letterSpacing: "0.7px", textTransform: "uppercase",
        fontFamily: FONTS.mono, marginBottom: 10,
      }}>
        What you get
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {FEATURES.map(({ icon, label, color, desc }) => (
          <div key={label} style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 10px",
            borderRadius: 8,
            background: C.surface2,
            border: `1px solid ${C.border}`,
          }}>
            <span style={{ fontSize: 14, width: 20, textAlign: "center", flexShrink: 0 }}>{icon}</span>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: C.text, marginBottom: 1 }}>{label}</div>
              <div style={{ fontSize: 9, color: C.textFaint }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
