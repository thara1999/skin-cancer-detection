import io
from typing import Tuple
import numpy as np
from PIL import Image


def validate_image(image_bytes: bytes) -> bool:
    try:
        image = Image.open(io.BytesIO(image_bytes))
        image.verify()
        return True
    except Exception as e:
        raise ValueError(f"Invalid image file: {str(e)}")


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    image = Image.open(io.BytesIO(image_bytes))

    if image.mode != "RGB":
        image = image.convert("RGB")

    image = image.resize((224, 224), Image.Resampling.BILINEAR)

    image_array = np.array(image, dtype=np.float32)

    image_array = image_array / 255.0

    return image_array


def load_original_image(image_bytes: bytes) -> np.ndarray:
    image = Image.open(io.BytesIO(image_bytes))
    if image.mode != "RGB":
        image = image.convert("RGB")
    return np.array(image)
