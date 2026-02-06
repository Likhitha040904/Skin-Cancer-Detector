import requests
import base64

# Test prediction
image_path = 'assets/nv_samplepic.jpg'

with open(image_path, 'rb') as f:
    files = {'image': f}
    response = requests.post('http://localhost:5000/api/predict', files=files)

print(f"Status: {response.status_code}")
print("\nResponse JSON:")
import json
data = response.json()
print(json.dumps(data, indent=2))

# Show top prediction
if 'topPrediction' in data:
    top = data['topPrediction']
    print(f"\n🎯 TOP PREDICTION: {top['name']}")
    print(f"   Confidence: {top['percentage']:.1f}%")
