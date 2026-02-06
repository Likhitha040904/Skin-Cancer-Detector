import tensorflow as tf
import numpy as np
from PIL import Image
import os

# Load model
print("Loading model...")
model = tf.keras.models.load_model('sc_detector/artifacts/my_model.h5')
print(f"Model loaded. Output shape: {model.output_shape}")

# The CSV labels (these are the string labels in the data)
csv_classes = ['akiec', 'bcc', 'bkl', 'df', 'mel', 'nv', 'vasc']

# Test with a known image
test_image = 'assets/nv_samplepic.jpg'
if os.path.exists(test_image):
    print(f"\nTesting with: {test_image}")
    img = Image.open(test_image).convert('RGB')
    img = img.resize((28, 28))
    img_array = np.array(img, dtype=np.float32) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    
    pred = model.predict(img_array, verbose=0)
    probs = pred[0]
    
    print("\nRaw predictions (indices 0-6):")
    for i, p in enumerate(probs):
        print(f"  Index {i}: {p:.6f}")
    
    top_idx = np.argmax(probs)
    print(f"\nPredicted class index: {top_idx}")
    print(f"Predicted class name (CSV): {csv_classes[top_idx] if top_idx < len(csv_classes) else 'UNKNOWN'}")
    print(f"Filename suggests class: nv (Melanocytic Nevi)")
else:
    print(f"Test image not found: {test_image}")
