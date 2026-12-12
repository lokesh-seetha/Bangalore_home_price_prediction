from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
import util

CLIENT_DIR = Path(__file__).resolve().parent.parent / "client"


@asynccontextmanager
async def lifespan(app: FastAPI):
    util.load_saved_artifacts()
    yield


app = FastAPI(title="Bangalore Home Price Prediction API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HomeFeatures(BaseModel):
    total_sqft: float = Field(..., gt=0, example=1000)
    location: str = Field(..., min_length=1, example="1st Phase JP Nagar")
    bhk: int = Field(..., ge=1, example=2)
    bath: int = Field(..., ge=1, example=2)


@app.get("/")
def serve_ui():
    return FileResponse(CLIENT_DIR / "app.html")


@app.get("/get_location_names")
def get_location_names():
    return {"locations": util.get_location_names()}


@app.post("/predict_home_price")
def predict_home_price(features: HomeFeatures):
    price = util.get_estimated_price(
        location=features.location,
        sqft=features.total_sqft,
        bhk=features.bhk,
        bath=features.bath,
    )
    return {"estimated_price": price}


app.mount("/", StaticFiles(directory=CLIENT_DIR), name="client")