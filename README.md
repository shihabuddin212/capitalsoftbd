# Capital Soft BD — Full-Stack Web Platform & Admin CMS

Enterprise software engineering website, dedicated Node.js + SQLite backend, and full-control Admin Dashboard for **Capital Soft BD**.

## Folder Structure

- `frontend/` — Next.js 16 + TypeScript + Tailwind CSS web platform & `/admin` dashboard UI (`PORT=3000`)
- `backend/` — Dedicated Node.js REST API & SQLite (`node:sqlite`) backend service (`PORT=4000`, `backend/data/capitalsoftbd.db`)
- `deploy/nginx-capitalsoftbd.conf` — Production Nginx reverse-proxy template for domain & SSL connectivity
- `ecosystem.config.cjs` — Root PM2 configuration to run both `capital-soft-bd-backend` and `capital-soft-bd-frontend`
- `Capital_Soft_BD_Logo_Transparrent.png` & `Capital_Soft_BD_Topbar_Icon_P.png` — Brand assets

## Features

- **Dedicated Backend + SQLite Database (`backend/`)**: Built-in persistent SQLite database (`backend/data/capitalsoftbd.db`) auto-initialized and auto-seeded on first boot—zero external DB server needed on a VPS.
- **Admin Control Center (`/admin`)**:
  - Login at `/admin/login`
  - Full Add, Edit, Update, Post/Publish, and Remove controls for **Services**, **Specialized Services**, **Products**, **Industries**, **Case Studies**, **Insights / Blog Posts**, **Testimonials**, **Client Inquiries**, and **Site Settings** (emails, WhatsApp, social links, password update).
- **VPS & Domain Ready**:
  - Same-origin `/api/*` routing behind port `3000` eliminates CORS issues when behind Nginx/Cloudflare.
  - Reverse-proxy `X-Forwarded-Proto` aware session cookies work seamlessly over both HTTP (local/IP) and HTTPS (production domain).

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

Open `http://localhost:3000` (Admin Dashboard at `http://localhost:3000/admin`).

## Ubuntu VPS + Domain Deployment

```bash
cd frontend
npm ci
npm run build
cd ..
pm2 start ecosystem.config.cjs
pm2 save
```

Configure Nginx using `deploy/nginx-capitalsoftbd.conf` and issue an SSL certificate with Certbot:

```bash
sudo certbot --nginx -d capitalsoftbd.com -d www.capitalsoftbd.com
```
