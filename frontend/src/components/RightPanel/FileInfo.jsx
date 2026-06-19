import { C, FONTS } from "../../constants"

const Row = ({ label, children }) => (
  <div style={{ marginBottom: 12 }}>
    <div style={{
      fontSize: 8, fontWeight: 700, color: C.textFaint,
      letterSpacing: "0.7px", textTransform: "uppercase",
      fontFamily: FONTS.mono, marginBottom: 5,
    }}>
      {label}
    </div>
    {children}
  </div>
)

const ImportChip = ({ path }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 3,
    padding: "2px 6px", margin: "0 3px 3px 0",
    borderRadius: 4,
    background: C.surface2,
    border: `1px solid ${C.border2}`,
    fontFamily: FONTS.mono,
    fontSize: 8,
    color: C.textFaint,
    whiteSpace: "nowrap",
  }}>
    <span style={{ color: C.textDim }}>↗</span>
    {path.split("/").pop()}
  </span>
)

const CommitBar = ({ count }) => {
  const pct = Math.min((count / 100) * 100, 100)
  const color = pct > 70 ? C.accent : pct > 30 ? C.success : C.textFaint
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 3, background: C.border2, borderRadius: 3, overflow: "hidden" }}>
        <div style={{
          width: `${pct}%`, height: "100%", background: color,
          borderRadius: 3, transition: "width 0.6s ease",
        }} />
      </div>
      <span style={{ fontSize: 9, color, fontFamily: FONTS.mono, fontWeight: 600, minWidth: 24, textAlign: "right" }}>
        {count}
      </span>
    </div>
  )
}

const TypeBanner = ({ type }) => {
  if (type === "dead") return (
    <div style={{
      padding: "9px 11px", background: C.deadBg,
      border: `1px solid ${C.deadBorder}`, borderRadius: 7,
      fontSize: 10, color: C.dead, lineHeight: 1.6, marginBottom: 14,
    }}>
      ⚠ Nothing imports this file — safe to remove or archive.
    </div>
  )
  if (type === "critical") return (
    <div style={{
      padding: "9px 11px", background: C.accentBg,
      border: `1px solid ${C.accentBorder}`, borderRadius: 7,
      fontSize: 10, color: C.accentSoft, lineHeight: 1.6, marginBottom: 14,
    }}>
      ⭐ High-impact file — changes here affect multiple dependents.
    </div>
  )
  return null
}

const Empty = () => (
  <div style={{ textAlign: "center", padding: "40px 0", color: C.textFaint }}>
    <div style={{ fontSize: 24, opacity: 0.2, marginBottom: 10 }}>📄</div>
    <div style={{ fontSize: 11, lineHeight: 1.7 }}>
      Click any node in the graph<br />to inspect it here
    </div>
  </div>
)

export default function FileInfo({ selectedNode }) {
  if (!selectedNode) return <Empty />
  const { id, data } = selectedNode

  return (
    <div className="fade-up">
      <TypeBanner type={data.type} />

      <div style={{
        fontFamily: FONTS.mono, fontSize: 11, fontWeight: 600,
        color: C.text, marginBottom: 5, wordBreak: "break-all", lineHeight: 1.5,
      }}>
        {id}
      </div>

      <div style={{
        fontSize: 11, color: C.textMuted, lineHeight: 1.7, marginBottom: 14,
        paddingBottom: 14, borderBottom: `1px solid ${C.border}`,
      }}>
        {data.purpose}
      </div>

      {data.imports?.length > 0 && (
        <Row label={`Imports (${data.imports.length})`}>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {data.imports.map((imp, i) => <ImportChip key={i} path={imp} />)}
          </div>
        </Row>
      )}

      {data.commitCount > 0 && (
        <Row label="Commit Activity">
          <CommitBar count={data.commitCount} />
          <div style={{ fontSize: 8, color: C.textFaint, fontFamily: FONTS.mono, marginTop: 3 }}>
            {data.commitCount} total commits
          </div>
        </Row>
      )}

      {data.lastCommit && (
        <Row label="Last Commit">
          <div style={{
            padding: "8px 10px", background: C.surface2,
            border: `1px solid ${C.border}`, borderRadius: 7,
          }}>
            <div style={{
              fontSize: 10, color: C.text, fontFamily: FONTS.mono,
              marginBottom: 5, lineHeight: 1.5,
            }}>
              {data.lastCommit}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 8, color: C.textFaint, fontFamily: FONTS.mono }}>
              <span>@{data.author}</span>
              <span>{data.date}</span>
            </div>
          </div>
        </Row>
      )}
    </div>
  )
}