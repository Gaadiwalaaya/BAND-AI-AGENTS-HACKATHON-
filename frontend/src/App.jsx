import { useState, useCallback, useEffect } from "react"
import axios from "axios"
import Header from "./components/Header"
import Homepage from "./components/Homepage"
import GraphView, { layoutNodes, formatEdges } from "./components/GraphView"
import RightPanel from "./components/RightPanel"
import { C, F, VIEWS, API_BASE } from "./constants"
import {
  DEMO1_NODES, DEMO1_EDGES, DEMO1_BAND_LOG, DEMO1_MAINTENANCE,
  DEMO2_NODES, DEMO2_EDGES, DEMO2_BAND_LOG, DEMO2_MAINTENANCE,
} from "./data/demoData"

const StatusBar = ({ status, loading }) => {
  if (!status) return null
  return (
    <div style={{
      padding: "5px 16px",
      borderBottom: `1px solid ${C.border}`,
      display: "flex", alignItems: "center", gap: 8, flexShrink: 0,
    }}>
      {loading && (
        <div style={{
          width: 6, height: 6, borderRadius: "50%",
          background: C.accent, animation: "pulse 1s ease-in-out infinite",
        }} />
      )}
      <span style={{ fontSize: 12, color: C.textFaint, fontFamily: F.mono }}>
        {status}
      </span>
    </div>
  )
}

export default function App() {
  const [isDark,      setIsDark]      = useState(true)
  const [repoUrl,     setRepoUrl]     = useState("")
  const [nodes,       setNodes]       = useState([])
  const [edges,       setEdges]       = useState([])
  const [status,      setStatus]      = useState("")
  const [loading,     setLoading]     = useState(false)
  const [maintenance, setMaintenance] = useState(null)
  const [bandLog,     setBandLog]     = useState([])
  const [view,        setView]        = useState(VIEWS.MAINTENANCE)
  const [isStreaming, setIsStreaming] = useState(false)

  const hasData = nodes.length > 0

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light")
  }, [isDark])

  const reset = () => {
    setNodes([]); setEdges([])
    setMaintenance(null); setBandLog([])
    setStatus(""); setView(VIEWS.MAINTENANCE)
  }

  const streamLog = async (logs, delay = 580) => {
    setIsStreaming(true)
    setView(VIEWS.BAND)
    for (const log of logs) {
      await new Promise(r => setTimeout(r, delay))
      setBandLog(prev => [...prev, log])
      setStatus(`${log.sender} → ${log.channel}`)
    }
    setIsStreaming(false)
  }

  const goHome = () => { reset(); setRepoUrl("") }

  const loadDemo1 = async () => {
    setLoading(true); reset()
    setStatus("Connecting agents via Band…")
    await streamLog(DEMO1_BAND_LOG, 600)
    await new Promise(r => setTimeout(r, 200))
    setNodes(layoutNodes(DEMO1_NODES, DEMO1_EDGES))
    setEdges(formatEdges(DEMO1_EDGES))
    setMaintenance(DEMO1_MAINTENANCE)
    setStatus("10 files · 2 dead · 3 critical · 2 PRs opened")
    setView(VIEWS.MAINTENANCE)
    setLoading(false)
  }

  const loadDemo2 = async () => {
    setLoading(true); reset()
    setStatus("Connecting agents via Band…")
    await streamLog(DEMO2_BAND_LOG, 560)
    await new Promise(r => setTimeout(r, 200))
    setNodes(layoutNodes(DEMO2_NODES, DEMO2_EDGES))
    setEdges(formatEdges(DEMO2_EDGES))
    setMaintenance(DEMO2_MAINTENANCE)
    setStatus("14 files · 4 critical hubs · pallets/flask fully mapped")
    setView(VIEWS.MAINTENANCE)
    setLoading(false)
  }

  const analyze = async (url) => {
    const target = url || repoUrl
    if (!target) return
    if (url) setRepoUrl(url)
    setLoading(true); reset()
    setStatus("Agents connecting through Band…")
    try {
      const res      = await axios.post(`${API_BASE}/analyze`, { repo_url: target })
      const path     = target.replace("https://github.com/", "")
      const graphRes = await axios.get(`${API_BASE}/graph/${path}`)
      const rawNodes = graphRes.data.nodes.map(n => ({
        id: n.path, purpose: n.purpose, fullPurpose: n.fullPurpose || n.purpose,
        type: "normal", imports: [], lastCommit: "", author: "", date: "", commitCount: 0,
      }))
      setNodes(layoutNodes(rawNodes, graphRes.data.edges))
      setEdges(formatEdges(graphRes.data.edges))
      setBandLog(res.data.band_log || [])
      setMaintenance(res.data.maintenance || null)
      setStatus(`${rawNodes.length} files mapped`)
      setView(VIEWS.BAND)
    } catch {
      setStatus("Backend offline — try the demo buttons")
      reset()
    }
    setLoading(false)
  }

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: C.bg, overflow: "hidden" }}>

      <Header
        hasData={hasData}
        repoUrl={repoUrl}
        setRepoUrl={setRepoUrl}
        onAnalyze={() => analyze()}
        onHome={goHome}
        onDemo1={loadDemo1}
        onDemo2={loadDemo2}
        loading={loading}
        isDark={isDark}
        onThemeToggle={() => setIsDark(d => !d)}
      />

      {hasData && <StatusBar status={status} loading={loading} />}

      {!hasData ? (
        <Homepage
          onAnalyze={analyze}
          onDemo1={loadDemo1}
          onDemo2={loadDemo2}
          loading={loading}
        />
      ) : (
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <GraphView
            nodes={nodes}
            edges={edges}
            status={status}
          />
          <RightPanel
            maintenance={maintenance}
            bandLog={bandLog}
            view={view}
            setView={setView}
            isStreaming={isStreaming}
          />
        </div>
      )}

    </div>
  )
}