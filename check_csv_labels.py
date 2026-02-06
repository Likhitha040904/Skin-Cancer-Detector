import csv
from collections import Counter

labels = []
with open('sc_detector/data/hmnist_28_28_RGB.csv', 'r') as f:
    reader = csv.DictReader(f)
    for row in reader:
        labels.append(row['label'])

unique_labels = sorted(set(labels))
print("Unique labels (sorted):", unique_labels)
print("\nLabel counts:")
for label, count in sorted(Counter(labels).items()):
    print(f"  {label}: {count}")

# Now test with label encoding
from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
encoded = le.fit_transform(unique_labels)
print("\nLabel encoding (sorted order):")
for label, code in zip(le.classes_, range(len(le.classes_))):
    print(f"  {code} -> {label}")
