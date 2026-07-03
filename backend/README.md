# SkinAI Backend

This is the FastAPI backend for the SkinAI skin cancer detection demonstration.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Place your trained model as `model/model.h5`

3. Run the server:
```bash
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

- `GET /` - Health check
- `POST /predict` - Upload image for prediction

## Project Structure

```
backend/
├── app.py            # FastAPI application entry point
├── routes.py         # API route definitions
├── predict.py        # Main prediction orchestration
├── model_loader.py  # TensorFlow model loading
├── preprocessing.py # Image preprocessing utilities
├── gradcam.py       # Grad-CAM visualization generation
├── requirements.txt # Python dependencies
└── model/
    └── model.h5     # Trained TensorFlow model (add your own)
```

## Adding a Trained Model

Place your trained TensorFlow/Keras model file at `model/model.h5`.

The model should:
- Accept input shape: (224, 224, 3)
- Output 2 classes: [Benign, Malignant]

If no model is found, a placeholder model will be created for demonstration purposes.
