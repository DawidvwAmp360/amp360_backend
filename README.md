# Amp360 Backend (Render / Node)

Express service for:
- AI Takeoff endpoint: `POST /api/ai/plan` (file upload)
- PDF generation placeholder: `POST /api/pdf/quote`
- Cashflow report: `GET /api/reports/cashflow`

## Local Dev
```bash
npm install
npm run dev
# runs on http://localhost:4000
```

## Deploy to Render
1. Create a **Web Service**
2. Runtime: Node 18+
3. Build command: `npm install`
4. Start command: `npm start`
5. After deploy, note your URL (e.g. https://amp360-api.onrender.com)
6. Set `NEXT_PUBLIC_API_BASE` in the frontend to this URL.

## CORS
CORS is open by default here; tighten for production.
