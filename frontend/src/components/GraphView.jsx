import { useState, useCallback, useMemo } from "react"
import ReactFlow, { Background, Controls, MiniMap, MarkerType } from "reactflow"
import "reactflow/dist/style.css"
import dagre from "@dagrejs/dagre"
import FileNode from "./FileNode"
import NodePopup from "./NodePopup"
import { C, F } from "../constants"

const nodeTypes = { fileNode: FileNode }

const g = new dagre.graphlib.Graph()
g.setDefaultEdgeLabel(() => ({}))

export const layoutNodes = (rawNodes, rawEdges = []) => {
  g.setGraph({ rankdir: "TB", nodesep: 80, ranksep: 100, marginx: 40, marginy: 40 })
  rawNodes.forEach(n => g.setNode(n.id, { width: 220, height: 80 }))
  rawEdges.forEach(e => g.setEdge(e.source, e.target))
  dagre.layout(g)

  return rawNodes.map(n => {
    const pos = g.node(n.id)
    return {
      id:   n.id,
      type: "fileNode",
      position: { x: pos.x - 110, y: pos.y - 40 },
      data: {
        label:       n.id,
        purpose:     n.purpose,
        fullPurpose: n.fullPurpose || n.purpose,
        type:        n.type || "normal",
        imports:     n.imports || [],
        lastCommit:  n.lastCommit || "",
        author:      n.author || "",
        date:        n.date || "",
        commitCount: n.commitCount || 0,
        addedIn:     n.addedIn || 1,
      },
    }
  })
}

export const formatEdges = rawEdges =>
  rawEdges.map((e, i) => ({
    id:     `e${i}`,
    source: e.source,
    target: e.target,
    animated: true,
    style: { stroke: "var(--c-accent)", strokeWidth: 1.5, opacity: 0.6 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "var(--c-accent)", width: 12, height: 12 },
    data: { addedIn: e.addedIn || 1 },
  }))

const EmptyState = () => (
  <div style={{
    flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: C.bg,
  }}>
    <div style={{ fontSize: 13, color: C.textFaint, fontFamily: F.mono, textAlign: "center", lineHeight: 2 }}>
      graph will appear here after analysis
    </div>
  </div>
)

const Legend = () => (
  <div style={{
    position: "absolute", top: 16, left: 16,
    display: "flex", gap: 14, zIndex: 10,
    background: C.glass, backdropFilter: "blur(12px)",
    border: `1px solid ${C.border}`, borderRadius: 8,
    padding: "6px 14px", boxShadow: "var(--shadow-sm)",
  }}>
    {[
      { color: C.textFaint, label: "Normal" },
      { color: C.accent,   label: "Critical" },
      { color: C.dead,     label: "Dead code" },
    ].map(({ color, label }) => (
      <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: color }} />
        <span style={{ fontSize: 11, color: C.textMuted, fontFamily: F.mono }}>{label}</span>
      </div>
    ))}
    <div style={{ width: 1, background: C.border, alignSelf: "stretch", margin: "0 2px" }} />
    <span style={{ fontSize: 11, color: C.textFaint, fontFamily: F.mono, alignSelf: "center" }}>
      hover node for details
    </span>
  </div>
)

const TimelineSlider = ({ currentVersion, onChange, maxVersion }) => {
  const labels = {
    1: "v0.1 / Core",
    2: "v1.0 / Features",
    3: "v2.0 / Refactor",
  }
  return (
    <div style={{
      position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
      background: C.glass, backdropFilter: "blur(12px)",
      border: `1px solid ${C.border}`, borderRadius: 16,
      padding: "12px 24px", boxShadow: "var(--shadow-md)",
      display: "flex", flexDirection: "column", gap: 8,
      zIndex: 10, width: 340,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: C.textFaint, fontFamily: F.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
          Repository Evolution
        </span>
        <span style={{ fontSize: 12, fontWeight: 700, color: C.accent, fontFamily: F.mono }}>
          {labels[currentVersion] || `v${currentVersion}.0`}
        </span>
      </div>
      <input 
        type="range" min={1} max={maxVersion} step={1} 
        value={currentVersion} onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", cursor: "pointer", accentColor: C.accent }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.textFaint, fontFamily: F.mono }}>
        <span>Start</span>
        <span>Latest</span>
      </div>
    </div>
  )
}

export default function GraphView({ nodes, edges, status }) {
  const [popup, setPopup] = useState(null)
  const [currentVersion, setCurrentVersion] = useState(3)

  const onNodeMouseEnter = useCallback((event, node) => {
    setPopup({ node, position: { x: event.clientX, y: event.clientY } })
  }, [])

  const maxVersion = useMemo(() => {
    return nodes?.reduce((max, n) => Math.max(max, n.data.addedIn || 1), 1) || 1
  }, [nodes])

  // Only run when nodes change, to reset the timeline slider
  useMemo(() => {
    setCurrentVersion(maxVersion)
  }, [maxVersion])

  const visibleNodes = useMemo(() => {
    return nodes?.filter(n => n.data.addedIn <= currentVersion) || []
  }, [nodes, currentVersion])

  const visibleEdges = useMemo(() => {
    return edges?.filter(e => (e.data?.addedIn || 1) <= currentVersion) || []
  }, [edges, currentVersion])

  if (!nodes || nodes.length === 0) return <EmptyState />

  return (
    <div
      style={{ position: "relative", flex: 1, height: "100%" }}
      onMouseLeave={() => setTimeout(() => setPopup(null), 50)}
    >
      <ReactFlow
        nodes={visibleNodes}
        edges={visibleEdges}
        nodeTypes={nodeTypes}
        onNodeMouseEnter={onNodeMouseEnter}
        onNodeMouseLeave={() => {}}
        onPaneClick={() => setPopup(null)}
        fitView
        fitViewOptions={{ padding: 0.18 }}
        minZoom={0.1}
        maxZoom={2.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant="dots" color="var(--c-border)" gap={28} size={1} />
        <Controls style={{ bottom: 100 }} />
        <MiniMap
          style={{ background: "var(--c-surface)", bottom: 100 }}
          nodeColor={n =>
            n.data?.type === "dead"     ? "var(--c-dead)"   :
            n.data?.type === "critical" ? "var(--c-accent)" :
            "var(--c-border2)"
          }
          maskColor="rgba(0,0,0,0.55)"
        />
      </ReactFlow>

      <Legend />
      
      {maxVersion > 1 && (
        <TimelineSlider 
          maxVersion={maxVersion} 
          currentVersion={currentVersion} 
          onChange={setCurrentVersion} 
        />
      )}

      {popup && (
        <div onMouseEnter={() => {}} onMouseLeave={() => setPopup(null)}>
          <NodePopup
            node={popup.node}
            edges={edges} 
            position={popup.position}
            onClose={() => setPopup(null)}
          />
        </div>
      )}
    </div>
  )
}