# 🚀 Shoaib Sultan — Personal Portfolio Monorepo

Welcome to the full-stack, world-class personal portfolio for **Shoaib Sultan**, CS student specializing in Artificial Intelligence, Computer Vision, and Deep Learning.

Built as a high-end personal brand showcase, this application runs a **React + Vite** frontend and a high-performance **FastAPI** backend for SMTP notifications.

---

## 🛠️ Architecture

The codebase is organized as a high-quality monorepo:

```
portfolio-pro/
├── frontend/             # 🌐 React + Vite (Tailwind, Framer Motion)
├── backend/              # ⚙️ FastAPI (SMTP mail dispatching)
├── docker-compose.yml    # 🔥 Full orchestration
└── README.md
```

---

## ⚡ Setup & Launch Options

### Option 1: Docker Compose (Recommended)

Run the entire system in one command (automatically maps Nginx reverse proxies, CORS and local ports):

1. **Configure Environment**: Update `backend/.env` with your SMTP details (see below).
2. **Start Containers**:
   ```bash
   docker-compose up --build -d
   ```
3. **Open Services**:
   - **Frontend**: http://localhost (Exposed on Nginx standard port 80)
   - **Backend API**: http://localhost:8000/health
   - **Interactive API Documentation (Swagger)**: http://localhost:8000/docs

---

### Option 2: Local Development (Separate Services)

#### 1. Backend Service
Ensure Python 3.10+ is installed:
```bash
cd backend
python -m venv venv
venv\Scripts\activate       # Windows
source venv/bin/activate     # macOS/Linux

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### 2. Frontend Service
Ensure Node 18+ is installed:
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173** to view the application with automatic HMR (Hot Module Replacement) and proxy mapping.

---

## 📧 SMTP Email Setup (Gmail)

To enable the contact form to dispatch real-time emails to your inbox, set your details in `backend/.env`:

1. Visit your **Google Account** settings.
2. Search and click **2-Step Verification** (ensure it is active).
3. Search and click **App Passwords** at the bottom.
4. Name the password `Portfolio` and click **Create**.
5. Copy the generated 16-character code and set it in `backend/.env` under `SMTP_PASSWORD`:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=shoaibsultan221166@gmail.com
   SMTP_PASSWORD=xxxx xxxx xxxx xxxx
   TO_EMAIL=shoaibsultan221166@gmail.com
   ```

---

## ✨ Features

- **Double Animation Layer**: Staggered page entry triggers (Framer Motion) + Interactive custom-calculated background neural network dots.
- **Dark & Light Themes**: Highly stylized glassmorphic modes with persistence across reloads.
- **Bento Grid Showcase**: Multi-slot interactive project grids displaying running AI systems with accuracy indicators and scanning vision nodes.
- **Fully Asynchronous Mail pipeline**: Multi-thread Python email queuing utilizing `aiosmtplib` and semantic HTML emails.
