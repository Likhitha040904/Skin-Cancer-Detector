import os
import numpy as np
from flask import Flask, request, jsonify, render_template, send_from_directory
from flask_cors import CORS
from PIL import Image
import tensorflow as tf
import io
import base64

# Configure Flask to serve static files
app = Flask(__name__, 
            static_folder='.',
            static_url_path='',
            template_folder='.')
CORS(app)

# Load the model at startup
MODEL_PATH = './sc_detector/artifacts/my_model.h5'
H5_MODEL_PATH = './sc_detector/artifacts/my_model.h5'
SAVED_MODEL_PATH = './sc_detector/artifacts/saved_model'
model = None

def load_model():
    global model
    try:
        import os
        # First try to load H5 model (most compatible)
        if os.path.exists(H5_MODEL_PATH):
            try:
                model = tf.keras.models.load_model(H5_MODEL_PATH)
                print("✅ Model loaded successfully from H5 file")
                return
            except Exception as e:
                print(f"⚠️ H5 loading failed: {e}")
        
        # Fallback to SavedModel
        if os.path.exists(SAVED_MODEL_PATH):
            try:
                model = tf.keras.models.load_model(SAVED_MODEL_PATH)
                print("✅ Model loaded successfully from SavedModel")
                return
            except Exception as e:
                print(f"⚠️ SavedModel loading failed: {e}")
        
        print("❌ No compatible model found")
        model = None
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        model = None

def preprocess_image(image_data):
    """
    Preprocess image for the model
    Model expects: 28x28 RGB images normalized to [0, 1]
    """
    # IMPORTANT: Model was trained on 28x28 images, not 224x224
    img = image_data.resize((28, 28))
    
    # Convert to array with float32
    img_array = np.array(img, dtype=np.float32)
    
    # Normalize to [0, 1]
    img_array = img_array / 255.0
    
    # Add batch dimension: (28, 28, 3) -> (1, 28, 28, 3)
    img_array = np.expand_dims(img_array, axis=0)
    
    print(f"[PREPROCESS] Resized to 28x28, input shape: {img_array.shape}, dtype: {img_array.dtype}")
    return img_array

TARGET_CLASSES = {
    0: {'short': 'akiec', 'full': 'Actinic Keratoses (Solar Keratoses) or intraepithelial Carcinoma (Bowen\'s disease)'},
    1: {'short': 'bcc', 'full': 'Basal Cell Carcinoma'},
    2: {'short': 'bkl', 'full': 'Benign Keratosis'},
    3: {'short': 'df', 'full': 'Dermatofibroma'},
    4: {'short': 'mel', 'full': 'Melanoma'},
    5: {'short': 'nv', 'full': 'Melanocytic Nevi'},
    6: {'short': 'vasc', 'full': 'Vascular skin lesion'}
}

@app.route('/')
def serve_index():
    """Serve index.html at root"""
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    """Serve static files (CSS, JS, images, etc)"""
    if filename == 'index.html':
        return serve_index()
    return send_from_directory('.', filename)

@app.route('/api/predict', methods=['POST'])
def predict():
    """
    Predict skin cancer type from uploaded image
    Expects: multipart/form-data with 'image' file
    Returns: JSON with predictions and probabilities
    """
    try:
        if model is None:
            return jsonify({'error': 'Model not loaded'}), 500
        
        # Check if image is in request
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        try:
            # Read and process image
            image_data = Image.open(io.BytesIO(file.read())).convert('RGB')
            processed_image = preprocess_image(image_data)
            
            # Make prediction
            print(f"[DEBUG] Input shape: {processed_image.shape}, dtype: {processed_image.dtype}")
            predictions = model.predict(processed_image, verbose=0)
            print(f"[DEBUG] Predictions shape: {predictions.shape}, dtype: {predictions.dtype}")
            
            # Handle predictions shape
            if predictions.ndim > 1:
                probs = predictions[0]
            else:
                probs = predictions
                
            print(f"[DEBUG] Probs shape: {probs.shape}, dtype: {probs.dtype}")
            
            # Ensure we have float values
            probs = np.array(probs, dtype=np.float32)
            
            # Get top 3 predictions
            top_indices = np.argsort(probs)[::-1][:3]
            
            results = []
            for idx in top_indices:
                idx_int = int(idx)
                prob = float(probs[idx])
                
                # Handle key lookup
                if idx_int not in TARGET_CLASSES:
                    print(f"[WARNING] Index {idx_int} not in TARGET_CLASSES")
                    continue
                    
                class_info = TARGET_CLASSES[idx_int]
                results.append({
                    'index': idx_int,
                    'probability': prob,
                    'className': f"{class_info['short']}: {class_info['full']}",
                    'shortName': class_info['short'],
                    'fullName': class_info['full']
                })
            
            if not results:
                return jsonify({'error': 'No valid predictions generated'}), 500
            
            # Get top prediction
            top_prediction = results[0]
            
            return jsonify({
                'success': True,
                'topPrediction': top_prediction,
                'topThree': results,
                'allProbabilities': [float(p) for p in probs]
            }), 200
            
        except Exception as inner_e:
            print(f"[ERROR] Prediction error: {str(inner_e)}")
            import traceback
            traceback.print_exc()
            return jsonify({'error': f'Prediction failed: {str(inner_e)}'}), 500
    
    except Exception as e:
        print(f"[ERROR] API error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'API error: {str(e)}'}), 500

@app.route('/api/health', methods=['GET'])
def health():
    """
    Health check endpoint
    """
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None
    }), 200

if __name__ == '__main__':
    load_model()
    print("\n" + "="*60)
    print("🎯  Skin Cancer Detector - Flask Server")
    print("="*60)
    print(f"📱 Access the app at: http://localhost:5000")
    print(f"📊 API Health: http://localhost:5000/api/health")
    print(f"🎨 Prediction API: POST http://localhost:5000/api/predict")
    print("="*60 + "\n")
    app.run(debug=True, host='0.0.0.0', port=5000)
