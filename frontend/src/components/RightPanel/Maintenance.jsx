import { C, FONTS } from "../../constants"

const SectionHead = ({ icon, label, count, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 10 }}>
    <span style={{ fontSize: 12 }}>{icon}</span>
    <span style={{ fontSize: 9, fontWeight: 700, color, letterSpacing: "0.7px", textTransform: "uppercase", fontFamily: FONTS.mono }}>
      {label}
    </span>
    <span style={{
      marginLeft: "auto", fontSize: 9, fontWeight: 700, color,
      background: `${color}18`, border: `1px solid ${color}30`,
      borderRadius: 10, padding: "0 6px", fontFamily: FONTS.mono,
    }}>{count}</span>
  </div>
)

const Chip = ({ children, color }) => (
  <span style={{
    fontSize: 7, fontWeight: 700, color,
    background: `${color}15`, border: `1px solid ${color}30`,
    borderRadius: 4, padding: "1px 5px",
    letterSpacing: "0.5px", textTransform: "uppercase",
    fontFamily: FONTS.mono,
  }}>{children}</span>
)

const DeadCard = ({ item }) => (
  <div className="fade-up" style={{
    padding: "9px 11px", marginBottom: 7,
    background: C.deadBg, border: `1px solid ${C.deadBorder}`,
    borderLeft: `3px solid ${C.dead}`, borderRadius: "0 8px 8px 0",
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.dead, fontWeight: 600 }}>
        {item.path.split("/").pop()}
      </div>
      {item.confidence && <Chip color={C.dead}>{item.confidence}</Chip>}
    </div>
    <div style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.textFaint, marginBottom: 4 }}>{item.path}</div>
    <div style={{ fontSize: 10, color: C.textMuted, lineHeight: 1.6 }}>{item.reason}</div>
  </div>
)

const CriticalCard = ({ item }) => (
  <div className="fade-up" style={{
    padding: "9px 11px", marginBottom: 7,
    background: C.accentBg, border: `1px solid ${C.accentBorder}`,
    borderLeft: `3px solid ${C.accent}`, borderRadius: "0 8px 8px 0",
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.accentSoft, fontWeight: 600 }}>
        {item.path.split("/").pop()}
      </div>
      <Chip color={C.accent}>{item.dependents} deps</Chip>
    </div>
    <div style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.textFaint, marginBottom: 4 }}>{item.path}</div>
    {item.purpose && <div style={{ fontSize: 10, color: C.textMuted, lineHeight: 1.5 }}>{item.purpose}</div>}
  </div>
)

const PRCard = ({ item }) => (
  <div className="fade-up" style={{
    padding: "9px 11px", marginBottom: 7,
    background: C.successBg, border: `1px solid ${C.successBorder}`,
    borderLeft: `3px solid ${C.success}`, borderRadius: "0 8px 8px 0",
    display: "flex", alignItems: "center", justifyContent: "space-between",
  }}>
    <div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.success, fontWeight: 600, marginBottom: 2 }}>
        {item.file.split("/").pop()}
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 8, color: C.textFaint }}>{item.file}</div>
    </div>
    <a
      href={item.result?.pr_url || "#"}
      target="_blank"
      rel="noreferrer"
      style={{
        fontSize: 10, color: C.accentSoft, textDecoration: "none",
        fontWeight: 600, flexShrink: 0, padding: "3px 9px",
        borderRadius: 6, border: `1px solid ${C.accentBorder}`,
        background: C.accentBg,
      }}
    >
      PR →
    </a>
  </div>
)

const Divider = () => (
  <div style={{ height: 1, background: C.border, margin: "14px 0" }} />
)

const Empty = () => (
  <div style={{ textAlign: "center", padding: "40px 0", color: C.textFaint }}>
    <div style={{ fontSize: 24, opacity: 0.25, marginBottom: 10 }}>🔧</div>
    <div style={{ fontSize: 11, lineHeight: 1.7 }}>
      Run an analysis to see<br />maintenance insights
    </div>
  </div>
)

export default function Maintenance({ maintenance }) {
  if (!maintenance) return <Empty />
  const { dead_code = [], critical_files = [], documentation_prs = [] } = maintenance

  return (
    <div className="fade-up">
      {dead_code.length > 0 && (
        <>
          <SectionHead icon="⚠" label="Dead Code" count={dead_code.length} color={C.dead} />
          {dead_code.map((item, i) => <DeadCard key={i} item={item} />)}
          <Divider />
        </>
      )}

      {critical_files.length > 0 && (
        <>
          <SectionHead icon="⭐" label="Critical Files" count={critical_files.length} color={C.accent} />
          {critical_files.map((item, i) => <CriticalCard key={i} item={item} />)}
        </>
      )}

      {documentation_prs.length > 0 && (
        <>
          <Divider />
          <SectionHead icon="✦" label="PRs Opened" count={documentation_prs.length} color={C.success} />
          {documentation_prs.map((item, i) => <PRCard key={i} item={item} />)}
        </>
      )}

      {documentation_prs.length === 0 && critical_files.length > 0 && (
        <div style={{
          marginTop: 12, padding: "7px 10px",
          background: C.successBg, border: `1px solid ${C.successBorder}`,
          borderRadius: 6, fontSize: 10, color: C.textMuted, lineHeight: 1.6,
        }}>
          ✦ No PRs needed — codebase is clean
        </div>
      )}
    </div>
  )
}