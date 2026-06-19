<div align="center">
  <h1>⬡ RepoMap</h1>
  <p><strong>Understand any codebase instantly.</strong></p>
  <p>A multi-agent pipeline that ingests GitHub repositories, builds dependency graphs, and autonomously hunts down dead code.</p>
</div>

---

## The Vision

Modern codebases are massive, tangled, and poorly documented. Onboarding a new developer can take weeks. **RepoMap** solves this by turning static code into an interactive, time-traveling knowledge graph. 

By giving RepoMap read access to a GitHub repository, a pipeline of autonomous AI agents will map every file, analyze every import, attach historical commit data, and proactively open Pull Requests to clean up dead code.

*(Note: Built during the Hackathon by **Gaadiwalaaya**. The live frontend demo showcases the architecture and capabilities of the backend pipeline).*

##  Features

### 1. ⬡ Time-Travel Architecture Graph
See how every file connects to every other—like Obsidian for code. Use the **Timeline Slider** to step through versions and watch your architecture evolve from its initial commit to today.

### 2. ⚠ Autonomous Dead Code Detection
Files with zero incoming edges (nobody imports them) are automatically flagged as dead code. The Maintenance Agent verifies this with high confidence to prevent accidental deletions.

### 3. ✦ Auto-PR Generation
Critical files—those depended on by many others—get auto-generated markdown documentation committed on a new branch and opened as a GitHub Pull Request autonomously.

---

## How It Works: The 4 Agents

Our architecture relies on a BAND pub/sub event system orchestrating four specialized agents:

1. **⬇️ Ingestion Agent:** Clones your repo, reads every file, and extracts imports using regex + Llama 3.3-70B LLM.
2. **⬡ Graph Agent:** Builds a Neo4j knowledge graph. Each file becomes a node; each import becomes a directed edge.
3. **⏱️ History Agent:** Attaches git commit history, authors, and last-modified dates to every node via the GitHub API.
4. **🔧 Maintenance Agent:** Detects dead code, documents critical hubs, and opens GitHub PRs autonomously.

```mermaid
graph LR
    A[GitHub Repo] -->|Clone| B(Ingestion Agent)
    B -->|Extract Imports| C(Graph Agent)
    C -->|Neo4j Graph| D(History Agent)
    D -->|Commit Data| E(Maintenance Agent)
    E -->|Clean up & Docs| F[Auto Pull Request]
```

---

## Tech Stack

**Frontend (The Visualizer)**
* React.js & Vite
* ReactFlow (Graph Visualization)
* Dagre (Directed Graph Layouts)
* Pure CSS (Custom Dark/Light Themes)

**Backend (The Brains - Architecture)**
* Python (FastAPI)
* Neo4j (Graph Database)
* Llama 3.3-70B (LLM via Groq)
* PyGithub (Commit & PR Management)
* BAND (Agent Pub/Sub Orchestration)

---

## How to Run Locally

If you want to spin up the interactive frontend visualizer on your own machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME/frontend
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

4. **Explore:** Open `http://localhost:5173` in your browser. Toggle between the *Maintenance Demo* and the *Time-Travel Demo* to see the agents' outputs visualized!

---

