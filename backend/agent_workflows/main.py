from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import json
import os
from datetime import datetime

app = FastAPI()

# Enable CORS for your React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for API
class NotificationCriteria(BaseModel):
    email: str
    max_price: Optional[float] = None
    min_price: Optional[float] = None
    preferred_locations: Optional[List[str]] = []
    min_bedrooms: Optional[int] = None
    max_bedrooms: Optional[int] = None
    min_bathrooms: Optional[float] = None
    listing_type: Optional[str] = None
    keywords: Optional[List[str]] = []

class Listing(BaseModel):
    title: str
    price: float
    location: str
    bedrooms: int
    bathrooms: float
    square_feet: Optional[int] = None
    listing_type: str
    description: str

# In-memory storage (replace with database in production)
user_criteria_store = []
listings_store = []

@app.get("/")
async def root():
    return {"message": "SmartRealtor CrewAI API"}

@app.post("/api/notifications/subscribe")
async def subscribe_to_notifications(criteria: NotificationCriteria):
    """Subscribe user to listing notifications"""
    user_criteria_store.append(criteria.dict())
    return {"status": "subscribed", "criteria": criteria}

@app.get("/api/notifications/criteria")
async def get_user_criteria(email: str):
    """Get user's notification criteria"""
    user_criteria = [c for c in user_criteria_store if c['email'] == email]
    return {"criteria": user_criteria}

@app.post("/api/listings")
async def add_listing(listing: Listing, background_tasks: BackgroundTasks):
    """Add new listing and trigger notifications"""
    listing_dict = listing.dict()
    listing_dict['id'] = len(listings_store) + 1
    listing_dict['date_added'] = datetime.now().isoformat()
    
    listings_store.append(listing_dict)
    
    # Trigger background notification processing
    background_tasks.add_task(process_listing_notifications, listing_dict)
    
    return {"status": "created", "listing": listing_dict}

@app.post("/api/notifications/check")
async def manual_notification_check():
    """Manually trigger notification check"""
    from .crewai_system.crew import NotificationCrew
    
    crew = NotificationCrew()
    result = crew.run_notification_cycle(listings_store, user_criteria_store)
    
    return {"status": "processed", "result": result}

async def process_listing_notifications(listing: Dict[str, Any]):
    """Background task to process notifications for new listing"""
    from .crewai_system.crew import NotificationCrew
    
    crew = NotificationCrew()
    result = crew.process_single_listing(listing, user_criteria_store)
    print(f"Processed notifications for listing {listing['id']}: {result}")