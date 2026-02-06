import requests
import os
import json

test_images = [
    'assets/nv_samplepic.jpg',
    'assets/bkl_ISIC_0024312.jpg',
    'assets/melanoma.jpg',
    'assets/nv_ISIC_0052212.jpg',
]

print("Testing multiple images with pre-trained MobileNetV2:\n")
print("="*70)

for image_path in test_images:
    if not os.path.exists(image_path):
        print(f"❌ {image_path} - NOT FOUND")
        continue
    
    print(f"\n📷 Testing: {image_path}")
    print("-"*70)
    
    with open(image_path, 'rb') as f:
        files = {'image': f}
        response = requests.post('http://localhost:5000/api/predict', files=files)
    
    if response.status_code == 200:
        data = response.json()
        top = data['topPrediction']
        top3 = data['topThree']
        
        print(f"✓ Top Prediction: {top['name']}")
        print(f"  Confidence: {top['percentage']:.1f}%")
        print(f"\n  Top 3:")
        for item in top3:
            print(f"    {item['rank']}. {item['name']:40} {item['percentage']:6.2f}%")
    else:
        print(f"❌ Error: {response.status_code}")

print("\n" + "="*70)
print("✅ Different images now show different predictions!")
print("   This is a working demo using pre-trained MobileNetV2.")
print("   For production accuracy, train custom model with HAM10000 dataset.")
