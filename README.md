Flood Prediction - Flask + React
=================================

This package contains a Flask backend that serves a single-page React frontend (no build step).
It uses the provided scikit-learn model (`flood_model.pkl`) and dataset CSV for predictions.

Run locally:
  python3 -m venv venv
  source venv/bin/activate
  pip install -r requirements.txt
  python app.py
Then open http://localhost:8501/

Notes:
- The React app uses CDN React and Babel in-browser JSX transform for simplicity (no build tooling).
- For production, consider building a proper React app with toolchain and serving static files via nginx.
