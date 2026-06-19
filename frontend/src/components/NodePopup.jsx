import { useEffect, useRef } from "react"
import { C, F } from "../constants"

const FileIcon = ({ path }) => {
  const ext = path.split(".").pop()?.toLowerCase()
  const icons = { py:"🐍", js:"⚡", ts:"💙", jsx:"⚛", tsx:"⚛", json:"{ }", md:"📝", go:"🔵", rs:"🦀", yaml:"⚙", yml:"⚙", toml:"⚙" }
  return <span style={{ fontSize: 16 }}>{icons[ext] || "📄"}</span>
}

const Badge = ({ type }) => {
  if (!type || type === "normal") return null
  const cfg = {
    dead:     { label: "DEAD CODE",  color: C.dead,    bg: C.deadBg2,   border: C.deadBorder },
    critical: { label: "CRITICAL",   color: C.accent,  bg: C.accentBg2, border: C.accentBorder },
  }[type]
  if (!cfg) return null
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, color: cfg.color,
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      borderRadius: 5, padding: "2px 7px", letterSpacing: "0.5px",
      fontFamily: F.mono, flexShrink: 0,
    }}>
      {cfg.label}
    </span>
  )
}

const Divider = () => (
  <div style={{ height: 1, background: C.border, margin: "14px 0" }} />
)

const SectionLabel = ({ children }) => (
  <div style={{
    fontSize: 11, fontWeight: 600, color: C.textFaint,
    textTransform: "uppercase", letterSpacing: "0.8px",
    fontFamily: F.mono, marginBottom: 8,
  }}>
    {children}
  </div>
)

const CommitBar = ({ count }) => {
  const pct = Math.min((count / 100) * 100, 100)
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, height: 4, background: C.border2, borderRadius: 4, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: `${pct}%`,
          background: pct > 60 ? C.accent : C.textFaint,
          borderRadius: 4,
          transition: "width 0.5s ease",
        }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color: C.text, minWidth: 30, textAlign: "right" }}>
        {count}
      </span>
    </div>
  )
}

export default function NodePopup({ node, edges, position, onClose }) {
  const ref = useRef()

  useEffect(() => {
    const handler = e => {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [onClose])

  if (!node) return null

  const { id, data } = node
  const filename = id.split("/").pop()
  const dir      = id.includes("/") ? id.split("/").slice(0, -1).join("/") + "/" : ""

  const requiredBy = (edges || [])
    .filter(e => e.target === id)
    .map(e => e.source)

  const dependsOn = data.imports || []

  const POPUP_W = 400
  const POPUP_MAX_H = 520
  const MARGIN = 16
  const vw = window.innerWidth
  const vh = window.innerHeight

  let left = position.x + 16
  let top  = position.y - 40

  if (left + POPUP_W + MARGIN > vw) left = position.x - POPUP_W - 16
  if (left < MARGIN) left = MARGIN
  if (top + POPUP_MAX_H + MARGIN > vh) top = vh - POPUP_MAX_H - MARGIN
  if (top < MARGIN) top = MARGIN

  return (
    <div
      ref={ref}
      className="pop-in"
      style={{
        position: "fixed",
        left,
        top,
        width: POPUP_W,
        maxHeight: POPUP_MAX_H,
        overflowY: "auto",
        zIndex: 9999,
        background: C.surface,
        border: `1px solid ${C.border2}`,
        borderRadius: 14,
        boxShadow: "var(--shadow-popup)",
        padding: 20,
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: "absolute", top: 12, right: 12,
          width: 24, height: 24,
          borderRadius: 6,
          border: `1px solid ${C.border}`,
          background: C.surface2,
          color: C.textFaint,
          cursor: "pointer",
          fontSize: 14, lineHeight: 1,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        ×
      </button>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, paddingRight: 28, marginBottom: 14 }}>
        <FileIcon path={id} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 15, fontWeight: 700, color: C.text,
            fontFamily: F.mono, lineHeight: 1.3, marginBottom: 4,
          }}>
            {filename}
          </div>
          {dir && (
            <div style={{
              fontSize: 11, color: C.textFaint, fontFamily: F.mono,
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>
              {dir}
            </div>
          )}
          <div style={{ marginTop: 6 }}>
            <Badge type={data.type} />
          </div>
        </div>
      </div>

      <Divider />

      {/* about */}
      <div style={{ marginBottom: 14 }}>
        <SectionLabel>About this file</SectionLabel>
        <p style={{
          fontSize: 13,
          color: C.textMuted,
          lineHeight: 1.75,
        }}>
          {data.fullPurpose || data.purpose}
        </p>
      </div>

      {/* Dependencies */}
      {(dependsOn.length > 0 || requiredBy.length > 0) && (
        <>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 0 }}>

            {/* This file imports (depends on) */}
            <div>
              <SectionLabel>This file imports</SectionLabel>
              <div style={{ fontSize: 11, color: C.textFaint, marginBottom: 6 }}>
                {dependsOn.length === 0 ? "No imports" : `${dependsOn.length} module${dependsOn.length > 1 ? "s" : ""}`}
              </div>
              {dependsOn.slice(0, 5).map((imp, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "3px 0",
                }}>
                  <span style={{ color: C.dead, fontSize: 11 }}>↘</span>
                  <span style={{ fontSize: 11, fontFamily: F.mono, color: C.textMuted }}>
                    {imp.split("/").pop()}
                  </span>
                </div>
              ))}
              {dependsOn.length > 5 && (
                <div style={{ fontSize: 10, color: C.textFaint, marginTop: 4 }}>
                  +{dependsOn.length - 5} more
                </div>
              )}
            </div>

            {/* Required by who imports this */}
            <div>
              <SectionLabel>Required by</SectionLabel>
              <div style={{ fontSize: 11, color: C.textFaint, marginBottom: 6 }}>
                {requiredBy.length === 0 ? (
                  <span style={{ color: C.dead }}>⚠ Nobody imports this</span>
                ) : (
                  `${requiredBy.length} file${requiredBy.length > 1 ? "s" : ""}`
                )}
              </div>
              {requiredBy.slice(0, 5).map((dep, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "3px 0" }}>
                  <span style={{ color: C.success, fontSize: 11 }}>↗</span>
                  <span style={{ fontSize: 11, fontFamily: F.mono, color: C.textMuted }}>
                    {dep.split("/").pop()}
                  </span>
                </div>
              ))}
              {requiredBy.length > 5 && (
                <div style={{ fontSize: 10, color: C.textFaint, marginTop: 4 }}>
                  +{requiredBy.length - 5} more
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Commit history */}
      {data.commitCount > 0 && (
        <>
          <Divider />
          <SectionLabel>Commit Activity — {data.commitCount} commits</SectionLabel>
          <CommitBar count={data.commitCount} />
          {data.lastCommit && (
            <div style={{
              marginTop: 12,
              padding: "10px 12px",
              background: C.surface2,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
            }}>
              <div style={{ fontSize: 12, color: C.text, fontFamily: F.mono, marginBottom: 6, lineHeight: 1.5 }}>
                "{data.lastCommit}"
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.textFaint }}>
                <span>@{data.author}</span>
                <span>{data.date}</span>
              </div>
            </div>
          )}
        </>
      )}

      {data.type === "dead" && (
        <>
          <Divider />
          <div style={{
            padding: "10px 12px",
            background: C.deadBg,
            border: `1px solid ${C.deadBorder}`,
            borderRadius: 8,
            fontSize: 12,
            color: C.dead,
            lineHeight: 1.6,
          }}>
            <strong>Dead code detected.</strong> No other file imports this module. It is safe to delete or archive — consider opening a cleanup PR.
          </div>
        </>
      )}
      {data.type === "critical" && (
        <>
          <Divider />
          <div style={{
            padding: "10px 12px",
            background: C.accentBg,
            border: `1px solid ${C.accentBorder}`,
            borderRadius: 8,
            fontSize: 12,
            color: C.accent,
            lineHeight: 1.6,
          }}>
            <strong>High-impact file.</strong> {requiredBy.length} other files depend on this — any change here ripples across the codebase. Modify with caution.
          </div>
        </>
      )}
    </div>
  )
}
