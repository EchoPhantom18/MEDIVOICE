# MediVoice

MediVoice is a full-stack healthcare awareness website that converts public patient treatment discussions into structured, crowdsourced discussion insights. It summarizes discussion patterns such as side effects, outcomes, recovery timelines, sentiment, patient journey signals, combination therapies, misinformation flags, traceable source references, doctor-reviewed badges, and source confidence scores.

Important disclaimer:

> This platform is for awareness only. It is not medical advice. Always consult a qualified doctor before making treatment decisions.

## Features

- Landing page with treatment search and safety disclaimer
- Dashboard search for supported treatments
- Disease search mapping to common treatment datasets
- Detailed treatment report pages
- Treatment comparison page with side-by-side cards and charts
- AI Treatment Navigator for plain-language treatment questions
- Similar Patient Finder for demo/sample-based matching
- Advanced intelligence sections for success signals, regret score, hidden side effects, costs, geography, contradictions, red flags, confidence, and recovery probability
- Rule-based NLP extraction for common patient-discussion signals
- Misinformation warnings for risky phrases such as "guaranteed cure", "stop prescribed medicine", and "100% success"
- Source credibility engine with high, medium, and low confidence labels
- Doctor-reviewed source badge and source filter
- Recovery timeline analytics and most-mentioned recovery period
- Patient journey visualization
- Source table with clickable URLs, confidence labels, and credibility scores
- Responsive React UI with light and dark mode

## Tech Stack

Frontend:

- React + Vite
- Tailwind CSS
- Recharts
- Axios
- React Router

Backend:

- Python Flask
- Flask-CORS
- SQLite
- Rule-based NLP engine

## Folder Structure

```text
MediVoice/
  backend/
    app.py
    database.py
    nlp_engine.py
    sample_data.py
    requirements.txt
    .env.example
  frontend/
    src/
      api/
      assets/
      components/
      pages/
    package.json
    tailwind.config.js
    vite.config.js
  README.md
```

## Setup

Backend:

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

The frontend expects the backend at `http://127.0.0.1:5000`. If you use a different backend URL, set `VITE_API_URL` before starting Vite.

## API Routes

- `GET /api/health` - API health check
- `GET /api/treatments` - List available treatments and summary credibility
- `GET /api/search?query=chemotherapy` - Search treatment discussions and return an extracted report
- `GET /api/search?query=diabetes` - Map a common disease to a treatment dataset and return the mapped report
- `GET /api/report/<treatment>` - Return a detailed report for one treatment
- `GET /api/compare?t1=chemotherapy&t2=immunotherapy` - Compare two treatment reports without declaring a medical winner
- `GET /api/disease-map` - Return supported disease-to-treatment mappings
- `GET /api/features/<treatment>` - Return advanced intelligence features for one treatment
- `POST /api/navigator` - Return a chatbot-style treatment navigator response
- `POST /api/similar-patients` - Return demo/sample-based similar patient experiences

## Sample Treatments

- chemotherapy
- radiation therapy
- insulin therapy
- physiotherapy
- dialysis
- immunotherapy
- cognitive behavioral therapy
- antibiotic therapy

## Disease Search Mapping

- Diabetes -> insulin therapy
- Cancer -> chemotherapy
- Breast Cancer -> radiation therapy
- Back Pain -> physiotherapy
- Arthritis -> physiotherapy
- Kidney Failure -> dialysis
- Depression -> cognitive behavioral therapy

## Validation Searches

- Diabetes
- Cancer
- Breast Cancer
- Back Pain
- insulin therapy
- chemotherapy

Validation comparisons:

- chemotherapy vs immunotherapy
- insulin therapy vs physiotherapy

## Known Limitations

- The NLP engine is rule-based and intended for transparent local demonstration.
- Sample data uses local synthetic seeded examples rather than live public web crawling.
- Crowdsourced discussion insights are not verified medical truth.
- Credibility scores and doctor-reviewed flags are demo values for product workflow testing.
