import os
import numpy as np
from typing import Optional

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model", "model.h5")

_model = None


def get_model():
    global _model
    if _model is None:
        _model = load_model()
    return _model


def load_model():
    try:
        import tensorflow as tf
        if os.path.exists(MODEL_PATH):
            model = tf.keras.models.load_model(MODEL_PATH)
            return model
        else:
            return create_placeholder_model()
    except Exception as e:
        print(f"Warning: Could not load model: {e}")
        return create_placeholder_model()


def create_placeholder_model():
    import tensorflow as tf
    from tensorflow import keras
    from tensorflow.keras import layers

    inputs = keras.Input(shape=(224, 224, 3))
    x = layers.Conv2D(32, (3, 3), activation="relu")(inputs)
    x = layers.MaxPooling2D((2, 2))(x)
    x = layers.Conv2D(64, (3, 3), activation="relu")(x)
    x = layers.MaxPooling2D((2, 2))(x)
    x = layers.Conv2D(128, (3, 3), activation="relu")(x)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dense(128, activation="relu")(x)
    outputs = layers.Dense(2, activation="softmax")(x)

    model = keras.Model(inputs, outputs)
    model.compile(
        optimizer="adam",
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )

    return model


def run_inference(preprocessed_image: np.ndarray) -> tuple[np.ndarray, object]:
    model = get_model()
    image_batch = np.expand_dims(preprocessed_image, axis=0)
    predictions = model.predict(image_batch, verbose=0)
    return predictions[0], model
