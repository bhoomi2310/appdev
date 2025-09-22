from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Literal, Optional
import os
import json
from .auth import hash_password, verify_password, create_access_token, decode_access_token
from .ml.loader import get_scorer
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

app = FastAPI(title="Naksha Backend", version="1.0.0")

app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)

security = HTTPBearer()

# In-memory user store for demo. Replace with DB in production.
USERS = {}


class Coordinate(BaseModel):
	lat: float
	lng: float


class RoutePreference(BaseModel):
	type: Literal[
		"fastest",
		"eco",
		"safest",
		"scenic",
		"cheapest",
		"popular",
	] = "fastest"


class RouteRequest(BaseModel):
	origin: Coordinate
	destination: Coordinate
	preference: RoutePreference
	via: Optional[List[Coordinate]] = None


@app.get("/")
def read_root():
	return {"status": "ok", "service": "naksha-backend"}


class RegisterPayload(BaseModel):
	email: str
	password: str


class LoginPayload(BaseModel):
	email: str
	password: str


@app.post("/auth/register")
def register(payload: RegisterPayload):
	if payload.email in USERS:
		raise HTTPException(status_code=400, detail="User already exists")
	USERS[payload.email] = {
		"email": payload.email,
		"password_hash": hash_password(payload.password),
	}
	return {"ok": True}


@app.post("/auth/login")
def login(payload: LoginPayload):
	user = USERS.get(payload.email)
	if not user or not verify_password(payload.password, user["password_hash"]):
		raise HTTPException(status_code=401, detail="Invalid credentials")
	token = create_access_token(subject=payload.email)
	return {"access_token": token, "token_type": "bearer"}


def require_auth(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
	token = credentials.credentials
	user_email = decode_access_token(token)
	if not user_email:
		raise HTTPException(status_code=401, detail="Invalid or expired token")
	return user_email


@app.post("/routes")
def get_routes(payload: RouteRequest, user_email: str = Depends(require_auth)):
    pref = payload.preference.type
    scorer = get_scorer()
    if callable(scorer):
        try:
            options = scorer(
                origin=payload.origin.model_dump(),
                destination=payload.destination.model_dump(),
                preference=pref,
            )
            return {"routes": options}
        except Exception:
            pass

    # Fallback mock options if no notebook or error
    base = {
        "distance_km": 7.2,
        "segments": 12,
        "photos": [
            "dwarka_seg_101.jpg",
            "dwarka_seg_203.jpg",
        ],
    }
    options = [
        {"id": "fastest", "title": "Fastest", "eta_min": 18, "score": 0.92, **base},
        {"id": "eco", "title": "Eco-Friendly", "eta_min": 22, "score": 0.87, **base},
        {"id": "safest", "title": "Safest", "eta_min": 24, "score": 0.89, **base},
        {"id": "scenic", "title": "Scenic", "eta_min": 26, "score": 0.85, **base},
        {"id": "cheapest", "title": "Cheapest (Bus+Metro)", "eta_min": 35, "fare_inr": 35, "score": 0.81, **base},
        {"id": "popular", "title": "Most Popular", "eta_min": 23, "score": 0.88, **base},
    ]
    options.sort(key=lambda o: 0 if o["id"] == pref else 1)
    return {"routes": options}


