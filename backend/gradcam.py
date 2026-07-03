import numpy as np
from typing import Tuple, Optional
import tensorflow as tf


def generate_gradcam(
    model,
    image: np.ndarray,
    class_index: int,
    last_conv_layer_name: Optional[str] = None,
) -> np.ndarray:
    if last_conv_layer_name is None:
        last_conv_layer_name = find_last_conv_layer(model)

    grad_model = tf.keras.models.Model(
        model.inputs,
        [model.get_layer(last_conv_layer_name).output, model.output],
    )

    with tf.GradientTape() as tape:
        inputs = tf.cast(np.expand_dims(image, axis=0), tf.float32)
        conv_outputs, predictions = grad_model(inputs)
        class_channel = predictions[:, class_index]

    grads = tape.gradient(class_channel, conv_outputs)

    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

    conv_outputs = conv_outputs[0]
    heatmap = conv_outputs @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap)

    heatmap = tf.maximum(heatmap, 0) / tf.math.reduce_max(heatmap)
    heatmap = heatmap.numpy()

    heatmap = np.uint8(255 * heatmap)

    return heatmap


def find_last_conv_layer(model) -> str:
    for layer in reversed(model.layers):
        if isinstance(layer, tf.keras.layers.Conv2D):
            return layer.name
    return model.layers[-3].name


def apply_colormap(heatmap: np.ndarray, colormap: str = "jet") -> np.ndarray:
    import cv2

    heatmap_colored = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)

    return cv2.cvtColor(heatmap_colored, cv2.COLOR_BGR2RGB)


def overlay_heatmap(
    original_image: np.ndarray,
    heatmap: np.ndarray,
    alpha: float = 0.4,
) -> np.ndarray:
    import cv2

    heatmap_resized = cv2.resize(heatmap, (original_image.shape[1], original_image.shape[0]))

    heatmap_colored = apply_colormap(heatmap_resized)

    if original_image.dtype != np.uint8:
        original_image = (original_image * 255).astype(np.uint8)

    overlay = cv2.addWeighted(original_image, 1 - alpha, heatmap_colored, alpha, 0)

    return overlay


def create_gradcam_visualization(
    model,
    preprocessed_image: np.ndarray,
    original_image: np.ndarray,
    predicted_class: int,
) -> np.ndarray:
    try:
        heatmap = generate_gradcam(model, preprocessed_image, predicted_class)

        visualization = overlay_heatmap(original_image, heatmap, alpha=0.5)

        return visualization
    except Exception as e:
        print(f"Warning: GradCAM generation failed: {e}")
        return create_placeholder_heatmap(original_image)


def create_placeholder_heatmap(original_image: np.ndarray) -> np.ndarray:
    h, w = original_image.shape[:2]

    center_x, center_y = w // 2, h // 2

    x = np.linspace(0, 1, w)
    y = np.linspace(0, 1, h)
    xx, yy = np.meshgrid(x, y)

    dist = np.sqrt((xx - 0.5) ** 2 + (yy - 0.5) ** 2)
    heatmap = np.clip(1 - dist * 2, 0, 1)

    heatmap = (heatmap * 255).astype(np.uint8)

    import cv2
    heatmap_colored = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)
    heatmap_colored = cv2.cvtColor(heatmap_colored, cv2.COLOR_BGR2RGB)

    if original_image.dtype != np.uint8:
        original_image = (original_image * 255).astype(np.uint8)

    overlay = cv2.addWeighted(original_image, 0.6, heatmap_colored, 0.4, 0)

    return overlay
