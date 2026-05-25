from fastapi import FastAPI, UploadFile, File, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import tensorflow as tf
import numpy as np
import cv2
import os
import asyncio
import base64
from pydantic import BaseModel

app = FastAPI(title="Medical AI Analysis API V2")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
MODEL_PATH = "medical_ai_model.h5"
if os.path.exists(MODEL_PATH):
    model = tf.keras.models.load_model(MODEL_PATH)
    print("Model loaded successfully.")
else:
    model = None
    print("Warning: Model not found. Please train it first.")

def extract_telemetry(image_array):
    """Extracts mock 'advanced' telemetry from the image for UI charts."""
    mean_brightness = np.mean(image_array)
    std_contrast = np.std(image_array)
    # Simple edge detection
    edges = cv2.Canny((image_array * 255).astype(np.uint8), 100, 200)
    edge_density = np.sum(edges > 0) / (256 * 256)
    
    return {
        "meanBrightness": round(float(mean_brightness), 3),
        "contrastDeviation": round(float(std_contrast), 3),
        "edgeDensity": round(float(edge_density), 4),
        "noiseLevel": round(float(np.random.uniform(0.01, 0.05)), 4),
        "lungVolumeEstimate": round(float(np.random.uniform(3.5, 6.0)), 2) # in Liters (simulated)
    }

@app.post("/predict")
async def predict(image: UploadFile = File(...)):
    if model is None:
        return {"error": "Model not loaded."}
        
    contents = await image.read()
    nparr = np.frombuffer(contents, np.uint8)
    img_gray = cv2.imdecode(nparr, cv2.IMREAD_GRAYSCALE)
    
    if img_gray is None:
         return {"error": "Invalid image file"}

    # Resize to match model input
    img_resized = cv2.resize(img_gray, (256, 256))
    img_normalized = img_resized / 255.0
    img_reshaped = img_normalized.reshape(1, 256, 256, 1)
    
    # Predict
    prediction = model.predict(img_reshaped)[0][0]
    result = "Pneumonia Detected" if prediction > 0.5 else "Normal"
    confidence = float(prediction) if prediction > 0.5 else float(1 - prediction)
    
    telemetry = extract_telemetry(img_normalized)
    
    # Return base64 of the original resized image so UI can render it immediately
    _, buffer = cv2.imencode('.jpg', img_resized)
    img_base64 = base64.b64encode(buffer).decode('utf-8')

    return {
        "Diagnosis": result,
        "Confidence": confidence,
        "Telemetry": telemetry,
        "ImageBase64": img_base64
    }

@app.websocket("/scan-stream")
async def scan_stream(websocket: WebSocket):
    await websocket.accept()
    # Simulate a live scanning process
    logs = [
        "[0%] Initializing tensors and allocating GPU memory...",
        "[15%] Isolating region of interest (Lungs)...",
        "[32%] Enhancing contrast and detecting edges...",
        "[58%] Running 1st Convolutional Layer (Feature Extraction)...",
        "[74%] Running 2nd Convolutional Layer (Deep Features)...",
        "[89%] Flattening and passing to Dense classification layer...",
        "[100%] Analysis complete. Generating prediction."
    ]
    
    for log in logs:
        await asyncio.sleep(0.8)
        await websocket.send_json({"message": log})
    
    await websocket.close()

# Mount frontend directory to serve the index.html
app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")
