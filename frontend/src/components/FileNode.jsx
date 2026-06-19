import { Handle, Position } from "reactflow"
import { C, F } from "../constants"

const EXT_ICONS = { py:"🐍", js:"⚡", ts:"💙", jsx:"⚛", tsx:"⚛", json:"{ }", md:"📝", go:"🔵", rs:"🦀", yaml:"⚙", yml:"⚙" }
const getExt  = p => p.split(".").pop()?.toLowerCase() || ""
const getFile = p => p.split("/").pop()
const getDir  = p => p.includes("/") ? p.split("/").slice(0, -1).join("/") + "/" : ""

export default function FileNode({ data, selected }) {
  const isCritical = data.type === "critical"
  const isDead     = data.type === "dead"

  return (
    <div
      className={`node-in ${isCritical ? "glow-critical" : isDead ? "glow-dead" : ""}`}
      style={{
        borderRadius: 10,
        padding: "10px 13px",
        minWidth: 190,
        maxWidth: 225,
        cursor: "pointer",
        outline: selected ? `2px solid ${C.accent}` : "none",
        outlineOffset: 3,
        background: isDead
          ? C.deadBg
          : isCritical
            ? C.accentBg
            : C.surface,
        border: `1px solid ${
          isDead ? C.deadBorder : isCritical ? C.accentBorder : C.border
        }`,
      }}
    >
      <Handle type="target" position={Position.Top}
        style={{ background: C.textFaint, width: 5, height: 5, top: -3 }} />

      <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 5 }}>
        <span style={{ fontSize: 14, flexShrink: 0, lineHeight: 1.4 }}>
          {EXT_ICONS[getExt(data.label)] || "📄"}
        </span>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{
            fontSize: 12,
            fontWeight: 600,
            fontFamily: F.mono,
            color: isDead ? C.dead : isCritical ? C.accent : C.text,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            lineHeight: 1.35,
          }}>
            {getFile(data.label)}
          </div>
          {getDir(data.label) && (
            <div style={{
              fontSize: 10,
              fontFamily: F.mono,
              color: C.textFaint,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              marginTop: 1,
            }}>
              {getDir(data.label)}
            </div>
          )}
        </div>
      </div>

      <div style={{
        fontSize: 11,
        color: C.textFaint,
        lineHeight: 1.55,
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      }}>
        {data.purpose}
      </div>

      {(isDead || isCritical) && (
        <div style={{
          marginTop: 7,
          fontSize: 9,
          fontWeight: 700,
          color: isDead ? C.dead : C.accent,
          letterSpacing: "0.6px",
          textTransform: "uppercase",
          fontFamily: F.mono,
          opacity: 0.85,
        }}>
          {isDead ? "⚠ dead code" : "⭐ critical"}
        </div>
      )}

      <Handle type="source" position={Position.Bottom}
        style={{ background: C.textFaint, width: 5, height: 5, bottom: -3 }} />
    </div>
  )
}