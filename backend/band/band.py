import asyncio
import json
from datetime import datetime

class BandChannel:
    INGESTION_COMPLETE = "repomap.ingestion.complete"
    GRAPH_READY = "repomap.graph.ready"
    HISTORY_COMPLETE = "repomap.history.complete"
    MAINTENANCE_COMPLETE = "repomap.maintenance.complete"

class BandMessage:
    def __init__(self, channel: str, sender: str, payload: dict):
        self.channel = channel
        self.sender = sender
        self.payload = payload
        self.timestamp = datetime.now().isoformat()

    def to_dict(self):
        return {
            "channel": self.channel,
            "sender": self.sender,
            "payload": self.payload,
            "timestamp": self.timestamp
        }

class BandBus:
    """
    Simulates Band's agent communication layer.
    In production this would be replaced by thenvoi SDK WebSocket connections.
    Each agent publishes structured context here and subscribes to upstream outputs.
    """
    def __init__(self):
        self.messages = []
        self.subscribers = {}

    def publish(self, channel: str, sender: str, payload: dict):
        msg = BandMessage(channel, sender, payload)
        self.messages.append(msg.to_dict())
        print(f"\n[BAND] {sender} → {channel}")
        print(f"[BAND] Context: {json.dumps(payload, indent=2)[:200]}...")
        if channel in self.subscribers:
            for callback in self.subscribers[channel]:
                callback(msg)
        return msg

    def subscribe(self, channel: str, callback):
        if channel not in self.subscribers:
            self.subscribers[channel] = []
        self.subscribers[channel].append(callback)

    def get_log(self):
        return self.messages

band = BandBus()