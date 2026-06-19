import { C, F } from "../../constants"
import Maintenance from "./Maintenance"
import BandLog from "./BandLog"
import { VIEWS } from "../../constants"

const Tab = ({ label, active, badge, onClick }) => (
  <button
    onClick={onClick}
    style={{
      flex: 1,
      padding: "10px 4px",
      background: "transparent",
      color: active ? C.text : C.textFaint,
      border: "none",
      borderBottom: `2px solid ${active ? C.accent : "transparent"}`,
      cursor: "pointer",
      fontSize: 12,
      fontWeight: 600,
      fontFamily: F.sans,
      transition: "color 0.15s, border-color 0.15s",
      whiteSpace: "nowrap",
    }}
  >
    {label}
    {badge > 0 && (
      <span style={{
        marginLeft: 5, fontSize: 9, fontWeight: 700,
        color: C.dead, background: C.deadBg2,
        border: `1px solid ${C.deadBorder}`,
        borderRadius: 8, padding: "0 5px",
        verticalAlign: "middle", fontFamily: F.mono,
      }}>
        {badge}
      </span>
    )}
  </button>
)

export default function RightPanel({ maintenance, bandLog, view, setView, isStreaming }) {
  const deadCount = maintenance?.dead_code?.length || 0

  return (
    <div style={{
      width: 300,
      borderLeft: `1px solid ${C.border}`,
      display: "flex",
      flexDirection: "column",
      background: C.bg,
      flexShrink: 0,
    }}>
      <div style={{
        display: "flex",
        borderBottom: `1px solid ${C.border}`,
        background: C.surface,
        flexShrink: 0,
      }}>
        <Tab
          label="Maintenance"
          active={view === VIEWS.MAINTENANCE}
          badge={deadCount}
          onClick={() => setView(VIEWS.MAINTENANCE)}
        />
        <Tab
          label="Band Log"
          active={view === VIEWS.BAND}
          onClick={() => setView(VIEWS.BAND)}
        />
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
        {view === VIEWS.MAINTENANCE && <Maintenance maintenance={maintenance} />}
        {view === VIEWS.BAND        && <BandLog bandLog={bandLog} isStreaming={isStreaming} />}
      </div>
    </div>
  )
}