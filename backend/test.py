from band.band_layer import band, BandChannel
from agents.ingestion import run_ingestion
from agents.graph_agent import build_graph
from agents.history_agent import run_history_agent
from agents.maintenance_agent import run_maintenance

@app.post("/analyze")
async def analyze_repo(request: RepoRequest):
    repo_url = request.repo_url

    # Ingestion Agent runs and publishes to Band
    results = run_ingestion(repo_url)
    band.publish(
        channel=BandChannel.INGESTION_COMPLETE,
        sender="ingestion-agent",
        payload={"repo_url": repo_url, "files_analyzed": len(results), "files": results}
    )

    # Graph Agent subscribes to ingestion output via Band
    build_graph(repo_url, results)
    band.publish(
        channel=BandChannel.GRAPH_READY,
        sender="graph-agent",
        payload={"repo_url": repo_url, "nodes_created": len(results)}
    )

    # History Agent picks up from Band after graph is ready
    file_paths = [r["path"] for r in results]
    run_history_agent(repo_url, file_paths)
    band.publish(
        channel=BandChannel.HISTORY_COMPLETE,
        sender="history-agent",
        payload={"repo_url": repo_url, "files_with_history": len(file_paths)}
    )

    return {
        "status": "analyzed",
        "files": len(results),
        "band_log": band.get_log()
    }

@app.post("/maintain")
async def maintain_repo(request: RepoRequest):
    report = run_maintenance(request.repo_url)
    band.publish(
        channel=BandChannel.MAINTENANCE_COMPLETE,
        sender="maintenance-agent",
        payload=report
    )
    return {
        "report": report,
        "band_log": band.get_log()
    }

@app.get("/band/log")
async def get_band_log():
    return {"messages": band.get_log()}