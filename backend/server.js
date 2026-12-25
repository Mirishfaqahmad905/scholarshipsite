import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import connectDB, { getDbStatus } from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import scholarshipRoutes from './routes/scholarshipRoutes.js';
import internshipRoutes from './routes/internshipRoutes.js';
import fellowshipRoutes from './routes/fellowshipRoutes.js';
import seminarRoutes from './routes/seminarRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import adRoutes from './routes/adRoutes.js';
import userRoutes from './routes/userRoutes.js';
import settingRoutes from './routes/settingRoutes.js';
import subscriberRoutes from './routes/subscriberRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import seoRoutes from './routes/seoRoutes.js'; import { inMemoryStore } from './config/inMemoryStore.js';

import upload from './middleware/uploadMiddleware.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();

// Connect Database
connectDB();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true })); app.get('/api/poster/:file',(req,res)=>{const pid=String(req.params.file).replace(/\.svg$/,'');const s=inMemoryStore.scholarships.find(x=>x._id===pid)||inMemoryStore.scholarships[0];const esc=v=>String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');const palettes=[['#0f172a','#b45309'],['#052e16','#16a34a'],['#1e3a8a','#0ea5e9'],['#581c87','#db2777'],['#7f1d1d','#f59e0b'],['#134e4a','#14b8a6']];let h=0;for(const c of String(s.country))h+=c.charCodeAt(0);const[a,b]=palettes[h%palettes.length];const words=String(s.title).split(' ');const lines=[];let line='';for(const w of words){if((line+' '+w).trim().length>26){lines.push(line.trim());line=w;}else line+=' '+w;}if(line.trim())lines.push(line.trim());const title=lines.slice(0,3).map((l,i)=>`<text x='70' y='${250+i*72}' font-size='58' font-weight='800' fill='white' font-family='Arial'>${esc(l)}</text>`).join('');const dl=s.deadline?new Date(s.deadline).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='675'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='1200' height='675' fill='url(#g)'/><circle cx='1040' cy='90' r='220' fill='white' opacity='.12'/><circle cx='1120' cy='560' r='170' fill='white' opacity='.10'/><text x='70' y='105' font-size='34' font-weight='700' letter-spacing='4' fill='#fde68a' font-family='Arial'>${esc(String(s.country||'').toUpperCase())}</text><text x='70' y='165' font-size='30' fill='white' opacity='.9' font-family='Arial'>${esc(s.hostUniversity||s.university||'')}</text>${title}<rect x='70' y='500' width='470' height='64' rx='32' fill='white'/><text x='100' y='542' font-size='30' font-weight='800' fill='#111827' font-family='Arial'>${esc(s.degreeLevel||'')} - ${esc(s.fundingType||'Full')} Funding</text><text x='70' y='625' font-size='30' fill='white' font-family='Arial'>Deadline: ${esc(dl)}</text><text x='900' y='625' font-size='64'>🎓</text></svg>`;res.setHeader('Content-Type','image/svg+xml');res.setHeader('Cache-Control','public,max-age=86400');res.send(svg);});

// Serve static uploads and assets
const uploadDir = path.join(process.cwd(), 'uploads');
const backendUploadDir = path.join(process.cwd(), 'backend', 'uploads');
const backendAssetsDir = path.join(process.cwd(), 'backend', 'assets');

app.use('/uploads', express.static(uploadDir));
app.use('/uploads', express.static(backendUploadDir));
app.use('/backend/assets', express.static(backendAssetsDir));
app.use('/assets', express.static(backendAssetsDir));

// File Upload API endpoint (Returns Base64 Data URL for serverless/Vercel compatibility)
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const mimeType = req.file.mimetype || 'image/jpeg';
  const base64String = req.file.buffer.toString('base64');
  const base64Url = `data:${mimeType};base64,${base64String}`;

  return res.json({
    filePath: base64Url,
    url: base64Url,
    base64: base64Url,
    filename: req.file.originalname,
    mimetype: mimeType,
    size: req.file.size,
  });
});

// API Routes (Mounted at both /api/path and /path for maximum serverless gateway compatibility)
const apiRoutesMap = [
  ['/auth', authRoutes],
  ['/scholarships', scholarshipRoutes],
  ['/internships', internshipRoutes],
  ['/fellowships', fellowshipRoutes],
  ['/seminars', seminarRoutes],
  ['/blogs', blogRoutes],
  ['/ads', adRoutes],
  ['/users', userRoutes],
  ['/settings', settingRoutes],
  ['/subscribers', subscriberRoutes],
  ['/contact', contactRoutes],
  ['/seo', seoRoutes],
];

apiRoutesMap.forEach(([routePath, routeHandler]) => {
  app.use(`/api${routePath}`, routeHandler);
  app.use(routePath, routeHandler);
});

// Direct SEO Public Endpoints
app.get('/robots.txt', (req, res, next) => {
  req.url = '/robots.txt';
  return seoRoutes(req, res, next);
});

app.get('/sitemap.xml', (req, res, next) => {
  req.url = '/sitemap.xml';
  return seoRoutes(req, res, next);
});

// API Status & Health Check Endpoints
app.get('/api', async (req, res) => {
  const dbStatus = await getDbStatus();
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.json({
    message: 'Scholarship Portal API is active and running',
    status: 'ok',
    database: dbStatus,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', async (req, res) => {
  const dbStatus = await getDbStatus();
  const commitSha = process.env.GIT_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA || process.env.RENDER_GIT_COMMIT || process.env.RAILWAY_GIT_COMMIT_SHA || 'latest';
  const deployedAt = process.env.DEPLOYED_AT || new Date().toISOString();

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.json({
    status: 'ok',
    service: 'Scholarship Portal API',
    version: process.env.npm_package_version || '1.0.0',
    commitSha,
    deployedAt,
    uptime: Math.floor(process.uptime()),
    database: dbStatus,
  });
});

app.get('/api/version', (req, res) => {
  const commitSha = process.env.GIT_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA || process.env.RENDER_GIT_COMMIT || process.env.RAILWAY_GIT_COMMIT_SHA || 'latest';
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.json({
    version: process.env.npm_package_version || '1.0.0',
    commitSha,
    environment: process.env.NODE_ENV || 'production',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/db-status', async (req, res) => {
  const dbStatus = await getDbStatus();
  res.json(dbStatus);
});

if (process.env.RUN_STANDALONE === 'true') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Standalone backend server running on port ${PORT}`);
  });
}

export default app;

