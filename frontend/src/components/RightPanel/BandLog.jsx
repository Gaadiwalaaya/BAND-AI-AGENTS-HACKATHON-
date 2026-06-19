import { C, FONTS } from "../../constants"

const AGENT = {
  ingestion:   { color: "#3B82F6", icon: "⬇" },
  graph:       { color: "#A855F7", icon: "⬡" },
  history:     { color: "#14B8A6", icon: "⏱" },
  maintenance: { color: "#34D399", icon: "🔧" },
}

const TypingDots = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "8px 0", opacity: 0.6 }}>
    <span style={{ fontSize: 9, color: C.textFaint, fontFamily: FONTS.mono }}>agent processing</span>
    {[0,1,2].map(i => (
      <div key={i} style={{
        width: 3, height: 3, borderRadius: "50%", background: C.accent,
        animation: "pulse 1.1s ease-in-out infinite",
        animationDelay: `${i * 0.18}s`,
      }} />
    ))}
  </div>
)

const Entry = ({ log, idx }) => {
  const a = AGENT[log.agentType] || { color: C.accent, icon: "◎" }
  return (
    <div className="stream-in" style={{
      marginBottom: 12,
      animationDelay: `${idx * 0.04}s`,
      opacity: 0,
      animationFillMode: "forwards",
    }}>
      <div style={{
        background: `${a.color}08`,
        border: `1px solid ${a.color}22`,
        borderLeft: `3px solid ${a.color}`,
        borderRadius: "0 8px 8px 0",
        padding: "9px 11px",
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontSize: 10 }}>{a.icon}</span>
            <span style={{
              fontSize: 9, fontWeight: 700, color: a.color,
              fontFamily: FONTS.mono, letterSpacing: "0.3px",
            }}>
              {log.sender}
            </span>
          </div>
          {log.time && (
            <span style={{
              fontSize: 8, color: C.textFaint, fontFamily: FONTS.mono,
              background: C.surface2, padding: "1px 5px", borderRadius: 4,
            }}>
              T+{log.time}
            </span>
          )}
        </div>

        {/* Channel */}
        <div style={{
          fontSize: 8, color: `${a.color}88`, fontFamily: FONTS.mono,
          marginBottom: 5, letterSpacing: "0.2px",
        }}>
          → {log.channel}
        </div>

        {/* Message */}
        <div style={{ fontSize: 10, color: C.textMuted, lineHeight: 1.6 }}>
          {log.message}
        </div>

        {/* Payload */}
        {log.payload && (
          <div style={{
            marginTop: 7,
            padding: "5px 8px",
            background: "rgba(0,0,0,0.15)",
            borderRadius: 5,
            fontFamily: FONTS.mono,
            fontSize: 8,
            lineHeight: 1.9,
          }}>
            {Object.entries(log.payload).map(([k, v]) => (
              <div key={k} style={{ display: "flex", gap: 4 }}>
                <span style={{ color: `${a.color}BB` }}>{k}</span>
                <span style={{ color: C.textDim }}>:</span>
                <span style={{ color: C.textFaint }}>{JSON.stringify(v)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const Empty = () => (
  <div style={{ textAlign: "center", padding: "40px 0", color: C.textFaint }}>
    <div style={{ fontSize: 24, opacity: 0.25, marginBottom: 10 }}>⬡</div>
    <div style={{ fontSize: 11, lineHeight: 1.7 }}>
      Band log appears here<br />when agents are running
    </div>
  </div>
)

export default function BandLog({ bandLog, isStreaming }) {
  if (!bandLog?.length) return <Empty />
  return (
    <div>
      <div style={{
        display: "flex", alignItems: "center", gap: 7,
        marginBottom: 14, padding: "7px 10px",
        background: C.accentBg, border: `1px solid ${C.accentBorder}`, borderRadius: 8,
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%", background: C.accent, flexShrink: 0,
          animation: isStreaming ? "pulse 1s ease-in-out infinite" : "none",
        }} />
        <span style={{ fontSize: 9, fontWeight: 700, color: C.accent, letterSpacing: "0.8px", fontFamily: FONTS.mono }}>
          BAND · AGENT LOG
        </span>
        <span style={{ marginLeft: "auto", fontSize: 8, color: C.textFaint, fontFamily: FONTS.mono }}>
          {bandLog.length} events
        </span>
      </div>

      {bandLog.map((log, i) => <Entry key={i} log={log} idx={i} />)}
      {isStreaming && <TypingDots />}
    </div>
  )
}