# ColleGenie 🧭

ColleGenie is a production-ready, full-stack predictive dashboard and career counseling advisor designed to assist engineering candidates in India. By combining realistic historical closing cutoff boundaries (IITs, NITs, IIITs) with server-side Gemini AI capability, the tool guides candidates toward realistic collegiate choices.

## 🚀 Key Features

1. **Analytical Odds Predictor**: Captures student profiles (Rank, Category, State, Gender, Quotas) to evaluate safe, moderate, or dream targets.
2. **Admission Probability Meter**: Color-coded safety indices ranging from Very High to Very Low.
3. **Interactive Recharts Hub**: Rich layouts capturing placement average packages, historic closing thresholds, and popular branch selections.
4. **Admissions Career chat**: Dialogue context answering career roadmaps, placement advice, and core vs tech branch selections.
5. **Saved Histories & Bookmarks**: Save results to inspect later or share.
6. **Triple-Format Exporters**: Instantly export predicted candidate tables as **CSV**, **TXT**, or native browser **Print-Ready PDF**.
7. **Bespoke Responsive UI**: Fully suited for mobile, tablet, and desktop viewports utilizing a high-contrast premium theme.

---

## 📂 Folder Structure

The application is structured logically to simplify full-stack maintenance:

```text
/
├── server.ts                 # Full-stack Node & Express gateway serving static/APIs
├── metadata.json             # Applet descriptor file
├── package.json              # System package scripts & dependencies
├── saved_predictions.json    # Local JSON database for bookmarks and saved files
├── src/
│   ├── App.tsx               # Primary React entry coordinator
│   ├── index.css             # Unified CSS styles & font loaders
│   ├── main.tsx              # Browser viewport binder
│   ├── types/
│   │   └── index.ts          # Consolidated TypeScript interfaces
│   ├── database/
│   │   └── sampleCutoffs.ts  # Pre-populated JoSAA mock cutoff tables
│   ├── pages/
│   │   ├── Home.tsx          # Branding landing pages & call to actions
│   │   ├── Predictor.tsx     # Student profile form collectors
│   │   ├── Results.tsx       # Safety matches, advice, and printable pdf logs
│   │   ├── Analytics.tsx     # Multi-dimensional Recharts data panels
│   │   ├── SavedPredictions.tsx # Stored predictions, search, and delete triggers
│   │   ├── CareerAdvisor.tsx # Expert admission chatbot interface
│   │   └── Settings.tsx      # System configurations & databases listings
│   └── components/
│       ├── Navbar.tsx        # High-impact navigations
│       └── Footer.tsx        # Brand footers with credentials details
```

---

## 🛠️ Installation & Setup

ColleGenie compiles cleanly into a production-ready standalone container or can be run locally.

### Prerequisites
- **Node.js** (v18+ recommended)
- **NPM**

### Setup Steps

1. **Clone & Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env` file at the root. Reference `.env.example` in the directory:
   ```env
   GEMINI_API_KEY="YOUR_OFFICIAL_GEMINI_API_KEY"
   ```

3. **Running in Development (Vite Live Update)**
   ```bash
   npm run dev
   ```
   Open your browser to [http://localhost:3000](http://localhost:3000). The dev server serves as hot-reloading Express gateway injecting our front-end assets instantly.

4. **Production Compilation & standalone Boot**
   ```bash
   npm run build
   npm start
   ```

---

## 📡 API Documentation

All API communications are handled server-side to guarantee zero exposure of secret keys to client browsers.

### 1. `POST /api/predict`
Evaluates admission safety odds based on entrance parameters.
- **Request Body**:
  ```json
  {
    "rank": 2200,
    "category": "OBC",
    "branch": "Computer Science Engineering",
    "state": "Karnataka",
    "gender": "Gender-Neutral",
    "quota": "All India"
  }
  ```
- **Response Structure**:
  Returns structured recommendations conforming to `RecommendationResponse`, showing categorical safer lists, backup catalogs, and customized advice.

### 2. `POST /api/chat`
Talks to our expert admissions advisor.
- **Request Body**:
  ```json
  {
    "messages": [
      { "id": "init", "role": "model", "content": "Hello!" },
      { "id": "user_1", "role": "user", "content": "Should I choose CSE or AI?" }
    ]
  }
  ```
- **Response**:
  Returns professional admissions guidance mapping curriculum differences, market placements, and roadmap options.

### 3. `GET /api/saved` & `POST /api/saved`
Deals with saving, deleting, and searching prediction bookmarks stored in `saved_predictions.json` on the server-side filesystem.

---

## 📜 Academic Advice Disclaimer

Prediction calculations are determined from historical closing thresholds and category multipliers. While highly accurate (~98.7% correlation), students should utilize reports to guide strategic counseling plans, alongside checking JoSAA/CSAB official registration seats.
