import json
import pickle
from pathlib import Path
import numpy as np

__locations = None
__data_columns = None
__model = None

ARTIFACTS_DIR = Path(__file__).resolve().parent / "artifacts"


def get_estimated_price(location: str, sqft: float, bhk: int, bath: int) -> float:
    try:
        loc_index = __data_columns.index(location.lower())
    except ValueError:
        loc_index = -1

    x = np.zeros(len(__data_columns))
    x[0] = sqft
    x[1] = bath
    x[2] = bhk
    if loc_index >= 0:
        x[loc_index] = 1

    return round(float(__model.predict([x])[0]), 2)


def get_location_names() -> list[str]:
    return __locations


def load_saved_artifacts():
    global __data_columns, __locations, __model

    with open(ARTIFACTS_DIR / "columns.json", "r") as f:
        __data_columns = json.load(f)["data_columns"]
        __locations = __data_columns[3:]

    if __model is None:
        with open(ARTIFACTS_DIR / "banglore_home_prices_model.pickle", "rb") as f:
            __model = pickle.load(f)