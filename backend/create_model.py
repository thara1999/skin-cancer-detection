"""
Script to create a placeholder TensorFlow model for demonstration.
Run this script to generate model.h5 if you don't have a trained model.
"""
import os
import numpy as np

os.environ["TF_CPP_MIN_LOG_LEVEL"] = "2"

import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers


def create_demo_model():
    """Create a simple CNN model for demonstration purposes."""
    inputs = keras.Input(shape=(224, 224, 3), name="input_image")

    x = layers.Conv2D(32, (3, 3), activation="relu", name="conv1")(inputs)
    x = layers.MaxPooling2D((2, 2), name="pool1")(x)

    x = layers.Conv2D(64, (3, 3), activation="relu", name="conv2")(x)
    x = layers.MaxPooling2D((2, 2), name="pool2")(x)

    x = layers.Conv2D(128, (3, 3), activation="relu", name="conv3")(x)
    x = layers.MaxPooling2D((2, 2), name="pool3")(x)

    x = layers.Conv2D(256, (3, 3), activation="relu", name="conv4", padding="same")(x)
    x = layers.GlobalAveragePooling2D(name="gap")(x)

    x = layers.Dense(128, activation="relu", name="fc1")(x)
    x = layers.Dropout(0.5, name="dropout")(x)
    outputs = layers.Dense(2, activation="softmax", name="predictions")(x)

    model = keras.Model(inputs, outputs, name="skin_cancer_demo_model")

    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=0.001),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )

    return model


def train_with_dummy_data(model, epochs=5):
    """Train model briefly with random data for demonstration."""
    print("Training model with dummy data for demonstration...")

    x_train = np.random.rand(100, 224, 224, 3).astype(np.float32)
    y_train = np.random.randint(0, 2, size=(100,))

    model.fit(
        x_train,
        y_train,
        epochs=epochs,
        batch_size=16,
        verbose=1,
        validation_split=0.2,
    )

    return model


def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    model_dir = os.path.join(script_dir, "model")
    os.makedirs(model_dir, exist_ok=True)

    model_path = os.path.join(model_dir, "model.h5")

    if os.path.exists(model_path):
        print(f"Model already exists at: {model_path}")
        response = input("Do you want to overwrite it? (y/N): ")
        if response.lower() != "y":
            print("Aborted.")
            return

    print("Creating demonstration model...")
    model = create_demo_model()

    model = train_with_dummy_data(model, epochs=3)

    model.save(model_path)
    print(f"Model saved to: {model_path}")

    print("\nModel Summary:")
    model.summary()

    print("\nModel created successfully!")
    print("Note: This is a placeholder model for demonstration purposes.")
    print("For real predictions, replace it with a trained model.")


if __name__ == "__main__":
    main()
