import numpy as np
from typing import Tuple

from model_loader import run_inference
from preprocessing import preprocess_image, load_original_image
from gradcam import create_gradcam_visualization, create_placeholder_heatmap


CLASS_NAMES = ["Benign", "Malignant"]


def run_prediction(image_bytes: bytes) -> Tuple[str, float, str, np.ndarray]:
    preprocessed = preprocess_image(image_bytes)
    original = load_original_image(image_bytes)

    predictions, model = run_inference(preprocessed)

    class_index = int(np.argmax(predictions))
    confidence = float(predictions[class_index] * 100)

    prediction_label = CLASS_NAMES[class_index]

    message = get_result_message(prediction_label, confidence)

    try:
        heatmap = create_gradcam_visualization(
            model, preprocessed, original, class_index
        )
    except Exception:
        heatmap = create_placeholder_heatmap(original)

    return prediction_label, confidence, message, heatmap


def get_result_message(prediction: str, confidence: float) -> str:
    if prediction == "Benign":
        if confidence >= 90:
            return "High confidence in benign classification. The AI detected characteristics typical of non-cancerous skin lesions."
        elif confidence >= 70:
            return "Moderate confidence in benign classification. Some features suggest non-cancerous nature, but monitoring is recommended."
        else:
            return "Low confidence in benign classification. Please consult a dermatologist for proper evaluation."
    else:
        if confidence >= 90:
            return "High confidence detection of potentially concerning features. Immediate consultation with a dermatologist is strongly recommended."
        elif confidence >= 70:
            return "Moderate confidence detection of potentially concerning features. Please schedule an appointment with a dermatologist."
        else:
            return "Some concerning features detected. While confidence is lower, consulting a dermatologist is still advisable."


def interpret_prediction(predictions: np.ndarray) -> dict:
    benign_prob = float(predictions[0]) * 100
    malignant_prob = float(predictions[1]) * 100

    return {
        "benign_probability": round(benign_prob, 2),
        "malignant_probability": round(malignant_prob, 2),
        "predicted_class": CLASS_NAMES[int(np.argmax(predictions))],
        "confidence": round(max(benign_prob, malignant_prob), 2),
    }
