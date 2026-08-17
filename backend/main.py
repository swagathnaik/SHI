from fastapi import FastAPI, UploadFile, File, Form
from utils.ufdr_parser import parse_ufdr
from utils.nlp_utils import search_evidence, chat_analysis, call_analysis
from utils.media_utils import media_gallery
from utils.graph_utils import entity_graph
from utils.alerts import get_notifications
from ai_models import nlp_model
import db

app = FastAPI()

@app.post("/api/upload_ufdr/")
async def upload_ufdr(file: UploadFile = File(...)):
    contents = await file.read()
    entries = parse_ufdr(contents)
    db.save_entries(entries)  # Stores to PostgreSQL/MongoDB
    return {"message": "UFDR uploaded", "data_count": len(entries)}

@app.post("/api/search/")
async def search(query: str = Form(...)):
    res = search_evidence(query, db.get_all_entries(), nlp_model)
    return res

@app.get("/api/chat_analysis/")
async def chat():
    return chat_analysis(db.get_chats(), nlp_model)

@app.get("/api/call_analysis/")
async def call():
    return call_analysis(db.get_calls())

@app.get("/api/media_gallery/")
async def media():
    return media_gallery(db.get_media())

@app.get("/api/geo_data/")
async def geo_data():
    # Geolocation extraction, timeline mapping etc.
    return db.get_geolocations()

@app.get("/api/entity_graph/")
async def entity_graph():
    return entity_graph(db.get_all_entries())

@app.get("/api/notifications/")
async def notifications():
    return get_notifications(db.get_alerts())

@app.get("/api/reports/")
async def reports():
    return db.get_case_reports()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
  CORSMiddleware,
  allow_origins=["http://localhost:3000"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)
