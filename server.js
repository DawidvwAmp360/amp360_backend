import express from 'express';
import cors from 'cors';
import multer from 'multer';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());

app.get('/', (_, res) => res.json({ ok: true, service: 'Amp360 API' }));

// AI placeholder: returns fake takeoff
app.post('/api/ai/plan', upload.single('file'), (req, res) => {
  // In production, parse PDF/images/videos here and extract quantities
  const demo = {
    areas: [{ name: 'Main Floor', sqm: 120 }, { name: 'Roof IBR', sqm: 95 }],
    materials: [
      { item: 'Tiles 600x600', qty: 120, unit: 'm²' },
      { item: 'IBR Charcoal', qty: 95, unit: 'm²' },
    ],
    labourHours: 240,
    tools: ['Mixer', 'Tile Cutter', 'Ladders'],
    timelineDays: 20
  };
  res.json({ ok: true, takeoff: demo, fileReceived: !!req.file });
});

// PDF placeholder
app.post('/api/pdf/quote', (req, res) => {
  // Would render a PDF from BoQ JSON. For now, echo.
  res.json({ ok: true, note: 'PDF generation placeholder', data: req.body });
});

// Accounting snapshots
app.get('/api/reports/cashflow', (_, res) => {
  res.json({ ok: true, months: ['Oct','Nov','Dec'], inflows: [420000, 380000, 510000], outflows: [310000, 295000, 330000] });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Amp360 API running on', PORT));
