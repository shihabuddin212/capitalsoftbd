# Capital Soft BD — Full-Stack Web Platform & Admin CMS

Enterprise software engineering website, dedicated Node.js + SQLite backend, and full-control Admin Dashboard for **Capital Soft BD**.

---

## Technology Stack

### Frontend (`frontend/`)
- **Framework**: Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"`)
- **UI Library**: React `19.3.1` & TypeScript `^5`
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Icons & Typography**: `lucide-react` `^1.89.0`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`
- **SEO & Metadata**: Dynamic `sitemap.ts`, `robots.ts`, OpenGraph/Twitter cards, and JSON-LD Organization & Website schemas (`frontend/src/lib/seo.ts`)
- **Linting & Quality**: ESLint `^10` (`eslint-config-next` `16.5.1`)

### Backend & Database (`backend/`)
- **Runtime**: Node.js `>= 22.5.0` (built and verified on `v24.15.0`)
- **API Server**: Native `node:http` REST API service (`backend/src/server.mjs` on `127.0.0.1:4000`, zero external runtime npm dependencies)
- **Database**: Native `node:sqlite` (`DatabaseSync`) with `WAL` journal mode (`backend/data/capitalsoftbd.db`, auto-initialized and auto-seeded on startup)
- **Authentication & Security**: `node:crypto` salted `scryptSync` password hashing with `timingSafeEqual`, plus HMAC-SHA256 signed HTTP-only session cookies (`SameSite=Lax`, reverse-proxy `X-Forwarded-Proto` aware for both HTTP and HTTPS)
- **Process Management**: PM2 (`ecosystem.config.cjs` at root + per-app `ecosystem.config.cjs`)

---

## Folder Structure

- `frontend/` — Next.js 16 web platform, public pages (`/`, `/services`, `/industries`, `/products`, `/case-studies`, `/insights`, `/about`, `/technologies`, `/contact`), Next.js API layer (`/api/*`), and `/admin` dashboard UI (`PORT=3000`)
- `backend/` — Dedicated Node.js REST API & SQLite (`node:sqlite`) backend service (`PORT=4000`) + integration test suite (`backend/src/test-api.mjs`)
- `deploy/nginx-capitalsoftbd.conf` — Production Nginx reverse-proxy template for custom domain & SSL connectivity
- `ecosystem.config.cjs` — Root PM2 configuration to run both `capital-soft-bd-backend` and `capital-soft-bd-frontend`
- `Capital_Soft_BD_Logo_Transparrent.png` & `Capital_Soft_BD_Topbar_Icon_P.png` — Official brand logo and browser topbar icon assets

---

## Admin Control Center (`/admin`)

- **Login URL**: `/admin/login`
- **Dashboard URL**: `/admin`
- **Default Credentials** (override via `.env` `ADMIN_USERNAME` / `ADMIN_PASSWORD` or update in Site Settings):
  - **User ID**: `Admin`
  - **Password**: `@71green`
- **Capabilities**:
  - **Overview**: Live KPI cards, recent client inquiries, SQLite DB size, and Node.js runtime telemetry
  - **Inquiries**: Review project leads submitted from `/contact`, update status (`New`, `In Review`, `Contacted`, `Archived`), add internal notes, or delete
  - **Content CRUD (Add, Edit, Update, Post/Publish, Remove)**:
    - Services & Specialized Services
    - Products (`Fintech`, `Healthcare`, `LMS`, `AI Solution`, `Cyber Security`)
    - Industries
    - Case Studies
    - Insights / Blog Posts (`Published` / `Draft`)
    - Testimonials
  - **Site Settings**: Update brand info, announcement text, emails (`capitalsoftbd@gmail.com`, `sales@capitalsoftbd.tech`), WhatsApp (`01634923784`), social platform URLs (LinkedIn, Twitter, YouTube, Facebook), and change the Admin password

---

## Key API Endpoints

- `GET /api/health` — Backend, frontend, and SQLite health + table counts
- `GET /api/content` — Public catalog API (settings, services, products, industries, case studies, insights, testimonials)
- `POST /api/contact` — Validates and saves client project inquiries into SQLite
- `POST /api/newsletter` — Saves newsletter subscriber emails
- `POST /api/auth/login` / `POST /api/auth/logout` / `GET /api/auth/session` — Admin session authentication (supports JSON and HTML form POST)
- `/api/admin/*` — Protected CRUD routes (`overview`, `inquiries`, `services`, `specialized-services`, `industries`, `products`, `case-studies`, `insights`, `testimonials`, `settings`)

---

## Local Development (Node.js 24+)

Terminal 1 (Backend API on port 4000):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend + Admin UI on port 3000):
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` (or your LAN IP via `allowedDevOrigins` in `frontend/next.config.ts`). Admin Dashboard: `http://localhost:3000/admin`.

Run verification checks:
```bash
cd backend && npm test
cd ../frontend && npm run lint && npm run build
```

---

## Live Ubuntu VPS + Domain Deployment

1. **Install Node.js 24+ and PM2**:
```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs nginx certbot python3-certbot-nginx
sudo npm install -g pm2
```

2. **Clone Repository & Build**:
```bash
git clone https://github.com/shihabuddin212/capitalsoftbd.git
cd capitalsoftbd/frontend
cp .env.example .env
npm ci
npm run build
cd ..
```

3. **Start Backend & Frontend with PM2**:
```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

4. **Configure Domain & SSL with Nginx**:
Copy `deploy/nginx-capitalsoftbd.conf` to `/etc/nginx/sites-available/capitalsoftbd`, enable it, and issue SSL:
```bash
sudo cp deploy/nginx-capitalsoftbd.conf /etc/nginx/sites-available/capitalsoftbd
sudo ln -s /etc/nginx/sites-available/capitalsoftbd /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d capitalsoftbd.com -d www.capitalsoftbd.com
```
