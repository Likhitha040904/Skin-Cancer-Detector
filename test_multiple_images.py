import tensorflow as tf
import numpy as np
from PIL import Image
import os

# Load the model
print("Loading model...")
model = tf.keras.models.load_model('./sc_detector/artifacts/my_model.h5')

TARGET_CLASSES = {
    0: 'akiec - Actinic Keratoses',
    1: 'bcc - Basal Cell Carcinoma',
    2: 'bkl - Benign Keratosis',
    3: 'df - Dermatofibroma',
    4: 'mel - Melanoma',
    5: 'nv - Melanocytic Nevi',
    6: 'vasc - Vascular skin lesion'
}

def test_image(image_path):
    """Test a single image"""
    if not os.path.exists(image_path):
        print(f"File not found: {image_path}")
        return
    
    print(f"\n{'='*60}")
    print(f"Testing: {image_path}")
    print('='*60)
    
    # Load and preprocess
    img = Image.open(image_path).convert('RGB')
    img = img.resize((28, 28))
    img_array = np.array(img, dtype=np.float32) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    
    # Predict
    predictions = model.predict(img_array, verbose=0)
    probs = predictions[0]
    
    # Show all probabilities
    print(f"\nProbability Distribution:")
    print("-" * 70)
    for i, prob in enumerate(probs):
        class_name = TARGET_CLASSES[i]
        bar_length = int(prob * 30)
        bar = "*" * bar_length
        pct = prob * 100
        print(f"{i}. {class_name:35} {prob:.6f} ({pct:5.2f}%) {bar}")
    
    # Top prediction
    top_idx = np.argmax(probs)
    print(f"\nTop Prediction: {TARGET_CLASSES[top_idx]}")
    print(f"Confidence: {probs[top_idx]:.4f} ({probs[top_idx]*100:.2f}%)")

# Test demo image
test_image('./assets/nv_samplepic.jpg')

# Test if there are other images
print("\n" + "="*60)
print("Looking for other test images...")
print("="*60)

test_dirs = [
    './assets/',
    './sc_detector/data/'
]

for test_dir in test_dirs:
    if os.path.exists(test_dir):
        for file in os.listdir(test_dir):
            if file.lower().endswith(('.jpg', '.jpeg', '.png', '.gif')):
                test_image(os.path.join(test_dir, file))
