import requests
import json

test_image = 'assets/nv_samplepic.jpg'

with open(test_image, 'rb') as f:
    files = {'image': f}
    response = requests.post('http://localhost:5000/api/predict', files=files)

data = response.json()

print("Raw API Response:")
print(json.dumps(data, indent=2))

print("\n\nTop Prediction:")
top = data['topPrediction']
print(f"Class: {top['class']}")
print(f"Name: {top['name']}")
print(f"Confidence (float): {top['confidence']}")
print(f"Percentage: {top['percentage']}")

print("\n\nAll Probabilities:")
for item in data['allProbabilities']:
    print(f"{item['class'].upper()}: {item['probability']}")
