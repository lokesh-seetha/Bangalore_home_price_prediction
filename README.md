# 🏠 Bangalore Home Price Prediction

An end-to-end Machine Learning web application that predicts residential property prices across 240+ neighborhoods in Bengaluru, India. Built with **scikit-learn**, **FastAPI**, and a responsive vanilla **HTML/CSS/JavaScript** frontend.

🚀 **Live Demo:** [https://bangalore-home-price-prediction-iwv1.onrender.com](https://bangalore-home-price-prediction-iwv1.onrender.com)  
📖 **Interactive API Docs:** [https://bangalore-home-price-prediction-iwv1.onrender.com/docs](https://bangalore-home-price-prediction-iwv1.onrender.com/docs)

---

## ✨ Features

- **Real-Time Price Estimation:** Predicts property values in Lakhs (₹) and Crores based on total area (sq. ft.), BHK count, bathrooms, and neighborhood location.
- **240+ Bengaluru Locations:** Dynamically populates locations directly from the trained model's feature schema (`columns.json`).
- **FastAPI Backend with Pydantic Validation:** Enforces strict input validation (`total_sqft > 0`, `bhk >= 1`, `bath >= 1`) and serves both the REST API and static frontend assets from a single service.
- **Clean, Responsive UI:** Built with semantic HTML5, CSS3, and native `fetch()` API—no heavy frontend frameworks required.

---

## 🛠️ Tech Stack

- **Machine Learning & Data Processing:** Python, NumPy, Pandas, scikit-learn (`LinearRegression`)
- **Backend API:** FastAPI, Uvicorn, Pydantic
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Deployment:** Render (Web Service)

---

## 📂 Project Structure

```text
Bangalore_home_price_prediction/
├── client/
│   ├── app.html             # Frontend UI markup
│   ├── app.css              # Responsive card & toggle styling
│   └── app.js               # Fetch API calls for locations & price estimation
├── server/
│   ├── artifacts/
│   │   ├── banglore_home_prices_model.pickle   # Serialized LinearRegression model
│   │   └── columns.json                        # Feature & one-hot location columns
│   ├── main.py              # FastAPI routes & static file mounting
│   └── util.py              # Artifact loading & inference helper functions
├── requirements.txt         # Python dependencies
└── README.md
