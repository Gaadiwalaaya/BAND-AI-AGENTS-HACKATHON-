import { C, F } from "../constants"

const ThemeToggle = ({ isDark, onToggle }) => (
  <button
    onClick={onToggle}
    title={isDark ? "Switch to light" : "Switch to dark"}
    style={{
      width: 34, height: 34,
      borderRadius: 8,
      border: `1px solid ${C.border}`,
      background: C.surface2,
      color: C.textMuted,
      cursor: "pointer",
      fontSize: 15,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}
  >
    {isDark ? "☀" : "🌙"}
  </button>
)


const AnalysisHeader = ({ repoUrl, setRepoUrl, onAnalyze, onHome, loading, isDark, onThemeToggle }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 16px",
    background: C.surface,
    borderBottom: `1px solid ${C.border}`,
    flexShrink: 0,
  }}>
   
    <button
      onClick={onHome}
      title="Back to home"
      style={{
        background: "none", border: "none", cursor: "pointer",
        fontSize: 25, fontWeight: 700, color: C.text,
        fontFamily: F.sans, letterSpacing: -0.5, flexShrink: 0,
        padding: "4px 6px",
        borderRadius: 6,
      }}
    >
      ⬡ RepoMap
    </button>

    <div style={{ width: 1, height: 20, background: C.border, flexShrink: 0 }} />

    {/* url */}
    <div style={{
      flex: 1,
      display: "flex",
      alignItems: "center",
      background: C.bg,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      overflow: "hidden",
    }}>
      <span style={{
        padding: "0 10px", fontSize: 12, color: C.textFaint,
        fontFamily: F.mono, flexShrink: 0,
        borderRight: `1px solid ${C.border}`,
      }}>github.com/</span>
      <input
        value={repoUrl.replace("https://github.com/", "")}
        onChange={e => setRepoUrl("https://github.com/" + e.target.value)}
        onKeyDown={e => e.key === "Enter" && onAnalyze()}
        placeholder="owner/repo"
        disabled={loading}
        style={{
          flex: 1, padding: "7px 10px",
          background: "transparent", border: "none", outline: "none",
          color: C.text, fontSize: 12, fontFamily: F.mono,
        }}
      />
    </div>

    <button
      onClick={onAnalyze}
      disabled={loading || !repoUrl}
      style={{
        padding: "7px 16px",
        borderRadius: 8, border: "none",
        background: repoUrl && !loading ? C.accent : C.border,
        color: repoUrl && !loading ? C.bg : C.textFaint,
        fontSize: 12, fontWeight: 600,
        cursor: repoUrl && !loading ? "pointer" : "default",
        flexShrink: 0, fontFamily: F.sans,
      }}
    >
      {loading ? "…" : "Analyze"}
    </button>

    <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
  </div>
)

const HomeHeader = ({ onDemo1, onDemo2, loading, isDark, onThemeToggle }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 24px",
    background: "transparent",
    borderBottom: `1px solid ${C.border}`,
    flexShrink: 0,
  }}>
    <div style={{
      fontSize: 35, fontWeight: 700, color: C.text,
      fontFamily: F.sans, letterSpacing: -0.4,
    }}>
      ⬡ RepoMap
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {[
        { label: "⚠ Maintenance demo", fn: onDemo1 },
        { label: "⬡ pallets/flask",    fn: onDemo2 },
      ].map(({ label, fn }) => (
        <button key={label} onClick={fn} disabled={loading} style={{
          padding: "6px 14px", borderRadius: 8,
          border: `1px solid ${C.border}`,
          background: C.surface,
          color: C.textMuted,
          fontSize: 13, cursor: "pointer",
          fontFamily: F.sans,
        }}>
          {label}
        </button>
      ))}
      <div style={{ width: 1, height: 20, background: C.border }} />
      <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
    </div>
  </div>
)

export default function Header(props) {
  return props.hasData
    ? <AnalysisHeader {...props} />
    : <HomeHeader {...props} />
}