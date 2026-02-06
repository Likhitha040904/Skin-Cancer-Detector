import tensorflow as tf
import numpy as np
from PIL import Image

# Load the model
print("Loading model...")
model = tf.keras.models.load_model('./sc_detector/artifacts/my_model.h5')

print("\n===== MODEL INFO =====")
print(f"Model name: {model.name}")
print(f"\nInput shape(s):")
for inp in model.inputs:
    print(f"  {inp.name}: {inp.shape}")
    
print(f"\nOutput shape(s):")
for out in model.outputs:
    print(f"  {out.name}: {out.shape}")

print(f"\nModel summary:")
model.summary()

# Test with a dummy image - resize to 28x28 (what the model expects)
print("\n===== TESTING PREDICTION =====")
test_image = Image.open('./assets/nv_samplepic.jpg').convert('RGB')
test_image = test_image.resize((28, 28))  # Changed from 224x224 to 28x28
test_array = np.array(test_image, dtype=np.float32) / 255.0
test_array = np.expand_dims(test_array, axis=0)

print(f"Input array shape: {test_array.shape}, dtype: {test_array.dtype}")
print(f"Input array min: {test_array.min()}, max: {test_array.max()}")

try:
    result = model.predict(test_array, verbose=0)
    print(f"Prediction successful!")
    print(f"Output shape: {result.shape}")
    print(f"Output dtype: {result.dtype}")
    print(f"Results: {result}")
    print(f"Top class: {np.argmax(result[0])}")
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
