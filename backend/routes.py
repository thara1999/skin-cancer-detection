import base64
from io import BytesIO
from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse

from predict import run_prediction
from preprocessing import validate_image

router = APIRouter()


@router.post("/predict")
async def predict_endpoint(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")

    allowed_types = ["image/jpeg", "image/jpg", "image/png"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Please upload a JPG or PNG image.",
        )

    try:
        image_bytes = await file.read()
        validate_image(image_bytes)

        prediction, confidence, message, heatmap_array = run_prediction(image_bytes)

        buffer = BytesIO()
        from PIL import Image
        heatmap_image = Image.fromarray(heatmap_array)
        heatmap_image.save(buffer, format="PNG")
        buffer.seek(0)
        heatmap_base64 = base64.b64encode(buffer.read()).decode("utf-8")

        return JSONResponse(
            content={
                "prediction": prediction,
                "confidence": round(confidence, 1),
                "message": message,
                "heatmap": f"data:image/png;base64,{heatmap_base64}",
            }
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}",
        )
