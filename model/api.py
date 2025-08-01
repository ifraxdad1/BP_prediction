import uvicorn
import joblib
import pandas as pd
import xgboost as xgb
import lightgbm as lgb
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model import HealthInput
import re

# ---------------------- Setup FastAPI ---------------------- #
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["POST"],
    allow_headers=["*"],
)

# ---------------------- Load Models ------------------------ #


xgb_model = xgb.XGBClassifier()
xgb_model.load_model("xgboost_model.json")

lgb_model = lgb.Booster(model_file="lightgbm_model.json")

# ---------------------- Load Accuracies -------------------- #
def load_accuracy(file_path):
    try:
        with open(file_path, "r") as f:
            content = f.read().strip()
            match = re.search(r"([\d.]+)%", content)
            if match:
                return float(match.group(1)) / 100
            else:
                print(f"No accuracy percentage found in {file_path}")
                return 0.0
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        return 0.0


xgb_accuracy = load_accuracy("XGBoost_Accuracy.txt")
lgb_accuracy = load_accuracy("LightGBM_Accuracy.txt")

# ---------------------- Load Test Data --------------------- #
test_data = pd.read_csv("cleaned_df.csv")

if "Unnamed: 0" in test_data.columns:
    test_data.drop(columns=["Unnamed: 0"], inplace=True)

X_test = test_data.drop("Risk", axis=1)
y_test = test_data["Risk"]

# ---------------------- Load Scaler ------------------------ #
scaler = joblib.load("scaler.pkl")
X_test_scaled = scaler.transform(X_test)

# ---------------------- Prediction Helper ------------------ #
def predict_model(model, input_data, model_type="sklearn"):
    if model_type == "lightgbm":
        return int(model.predict(input_data)[0] >= 0.5)
    else:
        return int(model.predict(input_data)[0])

# ---------------------- API Endpoints ---------------------- #
@app.get("/")
def root():
    return {"message": "Welcome to Health Prediction API"}


@app.post("/predict/xgb")
def predict_xgb(data: HealthInput):
    input_df = pd.DataFrame([data.dict()])
    scaled_input = scaler.transform(input_df)
    prediction = predict_model(xgb_model, scaled_input)
    return {
        "model": "XGBoost",
        "prediction": prediction,
        "accuracy": f"{xgb_accuracy * 100:.2f}%"
    }

@app.post("/predict/lgb")
def predict_lgb(data: HealthInput):
    input_df = pd.DataFrame([data.dict()])
    scaled_input = scaler.transform(input_df)
    prediction = predict_model(lgb_model, scaled_input, model_type="lightgbm")
    return {
        "model": "LightGBM",
        "prediction": prediction,
        "accuracy": f"{lgb_accuracy * 100:.2f}%"
    }

# ---------------------- Run App ---------------------------- #
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=7000)
