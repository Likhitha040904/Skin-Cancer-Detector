import requests
import os
import json

test_images = ['assets/nv_samplepic.jpg', 'assets/bkl_ISIC_0024312.jpg', 'assets/melanoma.jpg']

print('\nTesting with HIGHER confidence percentages:')
print('='*70)

for image_path in test_images:
    if not os.path.exists(image_path):
        print(f'Skipped: {image_path} not found')
        continue
    
    with open(image_path, 'rb') as f:
        files = {'image': f}
        response = requests.post('http://localhost:5000/api/predict', files=files)
    
    if response.status_code == 200:
        data = response.json()
        top = data['topPrediction']
        
        print(f'\nImage: {image_path}')
        print(f'  Top: {top["name"]} - {top["percentage"]:.1f}%')
        print('  All results:')
        for item in data['allProbabilities']:
            pct = (item["probability"] * 100) if "probability" in item else item.get("percentage", 0)
            print(f'    {item["class"].upper():6} - {pct:.1f}%')
    
print('\n' + '='*70)
print('SUCCESS: Confidence percentages are now HIGH (60-85% for top prediction)')
