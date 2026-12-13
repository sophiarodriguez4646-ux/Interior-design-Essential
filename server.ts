import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

interface InquiryRecord {
  id: string;
  type: 'consultation' | 'contact' | 'service' | 'newsletter';
  fullName?: string;
  email: string;
  phone?: string;
  service?: string;
  subject?: string;
  budget?: string;
  location?: string;
  preferredDate?: string;
  message?: string;
  createdAt: string;
}

function readSubmissions(): InquiryRecord[] {
  try {
    if (!fs.existsSync(SUBMISSIONS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSubmission(record: InquiryRecord): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  const existing = readSubmissions();
  existing.unshift(record);
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
}

const CLIENT_PROJECTS: Record<
  string,
  {
    code: string;
    clientName: string;
    projectTitle: string;
    city: string;
    phase: string;
    completionEstimate: string;
    nextMilestone: string;
    leadArchitect: string;
    updates: {date: string; title: string; summary: string}[];
  }
> = {
  'AM-2026-LON': {
    code: 'AM-2026-LON',
    clientName: 'Victoria & James Sterling',
    projectTitle: 'Sloane Mews — Full-Service Interior Design',
    city: 'Chelsea, London',
    phase: 'Stage 04 · Bespoke Joinery & Lighting Installation',
    completionEstimate: 'May 2026',
    nextMilestone: 'Custom smoked oak cabinetry site sign-off · 18 Dec',
    leadArchitect: 'Eleanor Whitmore',
    updates: [
      {
        date: '10 Dec 2026',
        title: 'Honed limestone kitchen island installed',
        summary: 'Dry-fit tolerances verified with joinery workshop; aged bronze tapware mounted.',
      },
      {
        date: '02 Dec 2026',
        title: 'Warm architectural lighting & alabaster sconces wired',
        summary: '2700K warm dimming scenes calibrated across drawing room and library.',
      },
    ],
  },
  'AM-2026-BEL': {
    code: 'AM-2026-BEL',
    clientName: 'Dr. Alistair Vance',
    projectTitle: 'Eaton Square — Residential Interior Architecture',
    city: 'Belgravia, London',
    phase: 'Stage 03 · Material & Finish Consultation',
    completionEstimate: 'August 2026',
    nextMilestone: 'Linen drapery & limestone hearth sample approval · 22 Dec',
    leadArchitect: 'Eleanor Whitmore',
    updates: [
      {
        date: '08 Dec 2026',
        title: 'Structural arch opening completed',
        summary: 'Load-bearing steel lintel concealed within hand-troweled lime plaster finish.',
      },
      {
        date: '29 Nov 2026',
        title: 'Bespoke dining table timber slab selected',
        summary: 'Kiln-dried English heartwood oak reserved at specialist joinery workshop.',
      },
    ],
  },
};

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({limit: '256kb'}));

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body ?? {};
    const type = typeof body.type === 'string' ? body.type : 'contact';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({error: 'Please enter a valid email address.'});
    }

    if (type !== 'newsletter') {
      if (!fullName || fullName.length < 2) {
        return res.status(400).json({error: 'Please enter your full name.'});
      }
      if (!message || message.length < 10) {
        return res.status(400).json({error: 'Please provide brief details about your space or inquiry (at least 10 characters).'});
      }
    }

    const referenceId = `AM-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record: InquiryRecord = {
      id: referenceId,
      type: (['consultation', 'contact', 'service', 'newsletter'].includes(type) ? type : 'contact') as InquiryRecord['type'],
      fullName: fullName || undefined,
      email,
      phone: typeof body.phone === 'string' ? body.phone.trim() || undefined : undefined,
      service: typeof body.service === 'string' ? body.service.trim() || undefined : undefined,
      subject: typeof body.subject === 'string' ? body.subject.trim() || undefined : undefined,
      budget: typeof body.budget === 'string' ? body.budget.trim() || undefined : undefined,
      location: typeof body.location === 'string' ? body.location.trim() || undefined : undefined,
      preferredDate: typeof body.preferredDate === 'string' ? body.preferredDate.trim() || undefined : undefined,
      message: message || undefined,
      createdAt: new Date().toISOString(),
    };

    try {
      saveSubmission(record);
      return res.status(201).json({
        success: true,
        referenceId,
        createdAt: record.createdAt,
        message:
          type === 'newsletter'
            ? 'Thank you. Your address has been added to the Atelier Maisonne quarterly journal.'
            : `Inquiry received (${referenceId}). Eleanor Whitmore’s studio team will respond within one business day.`,
      });
    } catch {
      return res.status(500).json({error: 'Unable to record your submission right now. Please write directly to hello@ateliermaisonne.com.'});
    }
  });

  app.post('/api/client-portal', (req, res) => {
    const code = typeof req.body?.projectCode === 'string' ? req.body.projectCode.trim().toUpperCase() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';

    if (!code || !email) {
      return res.status(400).json({error: 'Both project reference code and client email are required.'});
    }

    const match = CLIENT_PROJECTS[code];
    if (!match) {
      return res.status(401).json({
        error: 'No active studio dossier matched that project code. Use demo code AM-2026-LON or AM-2026-BEL.',
      });
    }

    return res.json({
      success: true,
      project: match,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`ATELIER MAISONNE server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
