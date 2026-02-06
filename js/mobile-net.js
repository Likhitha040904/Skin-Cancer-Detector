// Configuration
const API_BASE_URL = 'http://localhost:5000';
let chart = null;

// API call to predict
async function predictFromAPI(imageFile) {
  console.log("Sending image to backend for prediction...");
  
  // Show loading indicator
  document.getElementById("progress-box").style.display = "block";
  
  try {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    const response = await fetch(`${API_BASE_URL}/api/predict`, {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const result = await response.json();
    
    if (result.error) {
      alert("Error: " + result.error);
    } else {
      displayPredictions(result.topPrediction, result.topThree, result.allProbabilities);
    }
  } catch (error) {
    console.error("Error calling API:", error);
    alert("Failed to process image: " + error.message);
  } finally {
    document.getElementById("progress-box").style.display = "none";
  }
}

// Load file from user upload
async function loadFile(event) {
  console.log("Image file loaded");
  document.getElementById("select-file-box").style.display = "block";
  document.getElementById("predict-box").style.display = "block";
  document.getElementById("chart-section").style.display = "block";
  
  var fileInputElement = document.getElementById("select-file-image");
  var imageFile = fileInputElement.files[0];
  
  if (!imageFile) {
    alert("Please select an image file");
    return;
  }
  
  // Display image preview
  renderImage(imageFile);
  
  // Auto-predict
  await predictFromAPI(imageFile);
}

// Render image preview
function renderImage(file) {
  var reader = new FileReader();
  reader.onload = function (event) {
    var img_url = event.target.result;
    document.getElementById("test-image").src = img_url;
  };
  reader.readAsDataURL(file);
}

// Display prediction results
function displayPredictions(topPrediction, topThree, allProbabilities) {
  // Display main prediction
  const predictionElement = document.getElementById("prediction");
  const confidence = (topPrediction.percentage || topPrediction.probability * 100).toFixed(1);
  predictionElement.innerHTML = `
    <span class="cancer-type">${topPrediction.class.toUpperCase()}</span>
    <br/>
    <span class="cancer-name">${topPrediction.name}</span>
    <br/>
    <span class="confidence">Confidence: ${confidence}%</span>
  `;

  // Display top 3 predictions
  var ul = document.getElementById("predict-list");
  ul.innerHTML = "";
  
  topThree.forEach(function (p, idx) {
    var li = document.createElement("LI");
    const pct = (p.percentage || p.probability * 100).toFixed(1);
    li.innerHTML = `
      <div class="prediction-item">
        <div class="item-header">
          <span class="item-index">${idx + 1}.</span>
          <span class="item-name">${p.class.toUpperCase()}</span>
          <span class="item-confidence">${pct}%</span>
        </div>
        <div class="item-description">${p.name}</div>
        <div class="item-bar">
          <div class="bar-fill" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
    ul.appendChild(li);
  });

  // ================================================================
  // PROCESSING MATRIX: Display all 7 diseases with confidence bars
  // ================================================================
  const confidenceBarsElement = document.getElementById("confidence-bars");
  confidenceBarsElement.innerHTML = "";
  
  // Sort by probability descending
  const sorted = [...allProbabilities].sort((a, b) => 
    (b.probability || 0) - (a.probability || 0)
  );
  
  sorted.forEach(function (item) {
    const prob = item.probability || 0;
    const pct = (prob * 100).toFixed(1);
    const classCode = item.class.toUpperCase();
    const name = item.name;
    
    // Color coding based on confidence
    let barColor = 'rgba(100, 100, 100, 0.6)';  // Gray for low
    if (prob > 0.1) barColor = 'rgba(31, 182, 179, 0.7)';  // Cyan
    if (prob > 0.3) barColor = 'rgba(31, 182, 179, 0.9)';  // Brighter cyan
    if (prob > 0.5) barColor = 'rgba(255, 209, 102, 0.9)'; // Gold
    
    const barHTML = `
      <div class="confidence-bar-item matrix-disease">
        <div class="matrix-label">
          <span class="disease-code">${classCode}</span>
          <span class="disease-name">${name}</span>
        </div>
        <div class="bar-container">
          <div class="bar-fill" style="width: ${pct}%; background-color: ${barColor}; background: linear-gradient(90deg, ${barColor} 0%, rgba(255,255,255,0.1) 100%);"></div>
          <span class="percentage">${pct}%</span>
        </div>
      </div>
    `;
    confidenceBarsElement.innerHTML += barHTML;
  });

  // Update chart
  updateChart(allProbabilities);
  
  // Integrate chatbot - show prediction in chat
  if (window.Chatbot) {
    const predictionStr = `${topPrediction.class.toUpperCase()}, ${topPrediction.name}`;
    window.Chatbot.showPrediction(predictionStr);
  }
}

// Update probability chart
function updateChart(probabilities) {
  const labels = probabilities.map(p => p.class.toUpperCase());
  const data = probabilities.map(p => ((p.probability || 0) * 100).toFixed(1));
  
  const colors = [
    'rgba(231, 76, 60, 0.7)',   // red
    'rgba(192, 57, 43, 0.7)',   // dark red
    'rgba(243, 156, 18, 0.7)',  // orange
    'rgba(241, 196, 15, 0.7)',  // yellow
    'rgba(39, 174, 96, 0.7)',   // green
    'rgba(52, 152, 219, 0.7)',  // light blue
    'rgba(41, 128, 185, 0.7)'   // blue
  ];
  
  const ctx = document.getElementById("chart-box");
  
  if (chart) {
    chart.destroy();
  }
  
  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Confidence %",
          backgroundColor: colors,
          borderColor: colors.map(c => c.replace('0.7', '1')),
          borderWidth: 1,
          data: data,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: "rgba(255, 255, 255, 0.9)",
            font: {
              size: 14,
              weight: "bold",
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          ticks: {
            color: "rgba(255, 255, 255, 0.8)",
            font: {
              size: 12,
            },
            callback: function (value) {
              return value + "%";
            },
          },
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
        },
        y: {
          ticks: {
            color: "rgba(255, 255, 255, 0.8)",
            font: {
              size: 12,
            },
          },
          grid: {
            color: "rgba(255, 255, 255, 0.05)",
          },
        },
      },
    },
  });
}

// Load demo image
function loadDemoImage() {
  document.getElementById("predict-box").style.display = "block";
  document.getElementById("select-file-box").style.display = "block";
  document.getElementById("chart-section").style.display = "block";

  // Use demo image
  const demoImagePath = "./assets/nv_samplepic.jpg";
  document.getElementById("test-image").src = demoImagePath;
  
  // Convert image to file for prediction
  fetch(demoImagePath)
    .then(response => response.blob())
    .then(blob => {
      const file = new File([blob], 'demo.jpg', { type: 'image/jpeg' });
      predictFromAPI(file);
    })
    .catch(error => {
      console.error("Error loading demo image:", error);
      alert("Failed to load demo image");
    });
}

// Check API health on page load
window.addEventListener('load', function () {
  fetch(`${API_BASE_URL}/api/health`)
    .then(response => response.json())
    .then(data => {
      console.log("API Status:", data);
    })
    .catch(error => {
      console.warn("Could not connect to API server.", error);
    });
});
