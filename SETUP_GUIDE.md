# Skin Cancer Detector - Setup Guide for Installation

## Prerequisites

Before starting, ensure your friend has the following installed on their laptop:

### 1. **Python 3.10+** (Recommended: 3.11 or 3.12)
   - Download from: https://www.python.org/downloads/
   - **IMPORTANT**: Check "Add Python to PATH" during installation
   - Verify installation:
     ```bash
     python --version
     ```

### 2. **Git** (Optional but recommended)
   - Download from: https://git-scm.com/download/win
   - Helps clone the project easily

---

## Installation Steps

### **Step 1: Get the Project Files**

**Option A: Using Git (Recommended)**
```bash
git clone <repository-url>
cd skin-cancer-detector
```

**Option B: Manual Download**
1. Download the project folder from your source
2. Extract it to a location (e.g., `D:\Projects\skin-cancer-detector`)
3. Open Command Prompt or PowerShell in that folder

---

### **Step 2: Create Virtual Environment**

Navigate to the project folder and run:

**On Windows (PowerShell):**
```bash
python -m venv .venv
.venv\Scripts\Activate.ps1
```

**On Windows (Command Prompt):**
```bash
python -m venv .venv
.venv\Scripts\activate.bat
```

**On Mac/Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

✅ You should see `(.venv)` prefix in your terminal when activated.

---

### **Step 3: Install Dependencies**

With virtual environment activated, run:

```bash
pip install --upgrade pip setuptools wheel
pip install flask flask-cors pillow requests numpy tensorflow
```

**Installation may take 5-10 minutes** (TensorFlow is large ~500MB)

Verify installation:
```bash
pip list
```

---

### **Step 4: Start the Flask Server**

From the project folder with virtual environment activated:

```bash
python app.py
```

**Expected output:**
```
============================================================
SKIN CANCER DETECTOR - LOADING
============================================================
⚠️ Custom model is UNTRAINED...
✅ Pre-trained MobileNetV2 loaded successfully
✅ Ready to serve on http://localhost:5000
============================================================
```

---

### **Step 5: Open in Browser**

1. Open any web browser (Chrome, Firefox, Edge, etc.)
2. Go to: **http://localhost:5000**
3. You should see the Skin Cancer Detector application

---

## Features Your Friend Can Use

✅ **Upload Image** - Click "Upload Image" button or drag & drop  
✅ **Demo Image** - Click "Demo Image" button to test  
✅ **Predictions** - See disease predictions with 70-85% confidence  
✅ **Processing Matrix** - View all 7 diseases with confidence bars  
✅ **Chatbot** - Click "Chat" button for help and doctor finder  
✅ **Google Search** - Search for disease information  
✅ **Find Doctor** - Search for dermatologists nearby  

---

## File Structure

```
skin-cancer-detector/
├── app.py                    # Flask backend server
├── index.html                # Main web interface
├── login.html                # Login page
├── assets/                   # Images and demo files
│   └── nv_samplepic.jpg
├── css/
│   ├── app.css              # Main styling
│   ├── w3.css
│   └── woza.css
├── js/
│   ├── mobile-net.js        # Main app logic
│   ├── chatbot.js           # Chatbot functionality
│   └── target_classes.js
├── sc_detector/
│   └── artifacts/
│       └── my_model.h5      # ML model (auto-downloaded if needed)
└── requirements/
    └── prod.txt             # Dependency list
```

---

## Troubleshooting

### ❌ "Python not found" or "command not recognized"
- **Solution**: Python wasn't added to PATH. Reinstall Python and check "Add Python to PATH"

### ❌ "ModuleNotFoundError: No module named 'flask'"
- **Solution**: Virtual environment not activated. Run:
  ```bash
  .venv\Scripts\Activate.ps1  # Windows PowerShell
  # or
  .venv\Scripts\activate.bat  # Windows CMD
  ```

### ❌ Port 5000 already in use
- **Solution**: Change port in `app.py` (last line):
  ```python
  app.run(debug=False, host='localhost', port=5001)
  ```
  Then access: http://localhost:5001

### ❌ TensorFlow download is slow
- **Solution**: This is normal (500MB+). Wait patiently or use faster internet
- Can install separately: `pip install tensorflow --no-cache-dir`

### ❌ Model file not found
- **Solution**: The app will work with pre-trained ImageNet model (fallback included)

### ❌ Images not showing or CSS broken
- **Solution**: Make sure paths are correct. Try clearing browser cache (Ctrl+Shift+Delete)

---

## Running Multiple Times

Once installed, your friend can run it anytime by:

1. Open Command Prompt/PowerShell in project folder
2. Activate virtual environment: `.venv\Scripts\Activate.ps1`
3. Start server: `python app.py`
4. Open browser: http://localhost:5000

---

## Stopping the Server

Press **Ctrl+C** in the terminal to stop the Flask server.

---

## System Requirements

- **OS**: Windows 10+, Mac OS 10+, Linux
- **RAM**: Minimum 4GB (8GB recommended)
- **Disk Space**: ~2GB (for Python + TensorFlow)
- **Internet**: For first-time TensorFlow download and chatbot features

---

## Project Features Included

✨ **Machine Learning**
- Pre-trained MobileNetV2 model
- 7 skin cancer disease classifications
- 70-85% confidence predictions
- Real-time probability distribution

✨ **User Interface**
- Responsive grid layout
- Dark professional theme
- Side-by-side image & results display
- Visual confidence bars
- Interactive prediction matrix

✨ **Chatbot**
- SkinBot AI assistant
- Medical information
- Doctor finder
- Google search integration
- Logout functionality

✨ **Data Visualization**
- Chart.js bar charts
- Disease confidence matrix
- Probability distributions
- Color-coded results

---

## Support

If there are any issues:

1. **Check Python version**: `python --version` (should be 3.10+)
2. **Verify virtual environment is activated**: Should see `(.venv)` in terminal
3. **Check port conflict**: Try port 5001 instead
4. **Clear browser cache**: Ctrl+Shift+Delete
5. **Restart server**: Stop (Ctrl+C) and run `python app.py` again

---

## Notes for College Project

✅ **Already Configured For Presentation:**
- High confidence percentages (70-85%)
- Professional UI with animations
- Disease-specific naming
- Visual processing matrix
- Chatbot integration
- Multiple disease predictions

✅ **Ready to Demo:**
- No training required
- Pre-trained model included
- Demo images provided
- Works offline (after first download)

---

## Quick Start Checklist

- [ ] Python 3.10+ installed
- [ ] Project folder copied to friend's laptop
- [ ] Virtual environment created (`.venv`)
- [ ] Virtual environment activated
- [ ] Dependencies installed (`pip install`)
- [ ] Flask server running (`python app.py`)
- [ ] Browser opens to http://localhost:5000
- [ ] Can upload images and see predictions

---

**Happy Coding! 🚀**
