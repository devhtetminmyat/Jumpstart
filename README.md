# 🚀 Jumpstart — Multi-Vendor Ecommerce

A production-structured multi-vendor ecommerce app with AI-powered product listings using YOLOv8 object detection.

---

## 📁 Project Structure

```
jumpstart/
├── backend/          ← Django + DRF + JWT
│   ├── jumpstart_backend/
│   │   ├── settings.py
│   │   └── urls.py
│   ├── vendors/      ← Auth: signup, login, JWT
│   ├── products/     ← Product CRUD
│   ├── manage.py
│   ├── seed.py       ← Creates demo account
│   └── requirements.txt
│
├── frontend/         ← React + Vite + Tailwind
│   ├── src/
│   │   ├── pages/    ← Home, Stores, Dashboard, AddProduct, MyProducts
│   │   ├── components/ ← Navbar, Sidebar, ProtectedRoute
│   │   ├── context/  ← AuthContext (JWT state)
│   │   └── services/ ← Axios API client
│   └── package.json
│
└── ai-service/       ← FastAPI + YOLOv8
    ├── main.py
    └── requirements.txt
```

---

## ⚙️ Setup Instructions (macOS)

### 1. Backend (Django)

```bash
cd jumpstart/backend

# Create virtual environment
python3.11 -m venv venv
source venv/bin/activate
pip install --upgrade pip

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations vendors products
python manage.py migrate

# Create demo account (htetminmyat@gmail.com / 123456789)
python seed.py

# Start server
python manage.py runserver
# Runs on http://localhost:8000
```

### 2. AI Microservice (FastAPI + YOLOv8)

```bash
cd jumpstart/ai-service

# Create virtual environment
python3.11 -m venv venv
source venv/bin/activate
pip install --upgrade pip

# Install dependencies
pip install -r requirements.txt
pip uninstall torch torchvision torchaudio -y
pip install torch==2.2.2 torchvision==0.17.2 torchaudio==2.2.2


# Start service (YOLOv8 model downloads automatically on first run)
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
# Runs on http://localhost:8001
```

> **Note:** First run downloads `yolov8n.pt` (~6MB) automatically from ultralytics.

### 3. Frontend (React + Vite)

```bash
cd jumpstart/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
# Runs on http://localhost:5173
```

---

## 🏃 Running All Three Services

Open **3 terminal tabs**:

| Terminal | Command | URL |
|----------|---------|-----|
| 1 | `cd backend && source venv/bin/activate && python manage.py runserver` | http://localhost:8000 |
| 2 | `cd ai-service && source venv/bin/activate && uvicorn main:app --port 8001 --reload` | http://localhost:8001 |
| 3 | `cd frontend && npm run dev` | http://localhost:5173 |

---

## 🔑 Demo Login

```
Email:    htetminmyat@gmail.com
Password: 123456789
```

---

## 🤖 How the AI Works

```
Upload Image
    ↓
FastAPI receives image
    ↓
YOLOv8 detects objects in image
    ↓
Detected class → lookup product template
    ↓
Return { name, description } JSON
    ↓
Frontend auto-fills form fields
    ↓
Vendor edits if needed → saves
```

YOLOv8 can detect 80 COCO classes including:
- Electronics: phone, laptop, keyboard, mouse, TV
- Kitchen: bottle, cup, bowl, fork, knife, spoon
- Food: banana, apple, orange, pizza, cake, donut
- Furniture: chair, couch, bed, potted plant
- Sports: sports ball, tennis racket, skateboard
- Vehicles: bicycle, car, truck, motorcycle
- And many more...

---

## 🔌 API Reference

### Auth
```
POST /api/vendors/signup/    { name, email, password, store_name }
POST /api/vendors/login/     { email, password }
GET  /api/vendors/profile/   [JWT required]
```

### Products
```
GET    /api/products/         [JWT] - List vendor's products
POST   /api/products/         [JWT] - Create product (multipart)
DELETE /api/products/:id/     [JWT] - Delete product
```

### AI Service
```
POST /generate-product/       { image: file } → { name, description, detected_objects }
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS + React Router |
| Backend | Django 4.2 + DRF + SimpleJWT |
| AI Service | FastAPI + YOLOv8 (ultralytics) |
| Database | SQLite |
| Auth | JWT tokens via `Authorization: Bearer <token>` |
