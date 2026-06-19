export const C = {
  bg:            "var(--c-bg)",
  surface:       "var(--c-surface)",
  surface2:      "var(--c-surface2)",
  surface3:      "var(--c-surface3)",
  glass:         "var(--c-glass)",
  border:        "var(--c-border)",
  border2:       "var(--c-border2)",

  accent:        "var(--c-accent)",
  accentSoft:    "var(--c-accent-soft)",
  accentBg:      "var(--c-accent-bg)",
  accentBg2:     "var(--c-accent-bg2)",
  accentBorder:  "var(--c-accent-border)",
  accentGlow:    "var(--c-accent-glow)",

  dead:          "var(--c-dead)",
  deadSoft:      "var(--c-dead-soft)",
  deadBg:        "var(--c-dead-bg)",
  deadBg2:       "var(--c-dead-bg2)",
  deadBorder:    "var(--c-dead-border)",
  deadGlow:      "var(--c-dead-glow)",

  success:       "var(--c-success)",
  successBg:     "var(--c-success-bg)",
  successBorder: "var(--c-success-border)",

  danger:        "var(--c-danger)",

  text:          "var(--c-text)",
  textMuted:     "var(--c-text-muted)",
  textFaint:     "var(--c-text-faint)",
  textDim:       "var(--c-text-dim)",
  
  sticker:       "var(--c-sticker)",

  agents: {
    ingestion:   "#60A5FA",
    graph:       "#C084FC",
    history:     "#2DD4BF",
    maintenance: "#4ADE80",
  },
}

export const COLORS = C  

export const F = {
  sans: "'DM Sans', system-ui, sans-serif",
  mono: "'Fira Code', 'JetBrains Mono', monospace",
}

export const FONTS = {
  display: F.sans,
  body:    F.sans,
  mono:    F.mono,
}

export const API_BASE = "http://localhost:8000"

export const VIEWS = {
  MAINTENANCE: "maintenance",
  BAND:        "band",
  INFO:        "info",
}