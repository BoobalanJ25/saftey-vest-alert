# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

---

## Safety Watch — Quick run (backend + frontend)

**Windows (PowerShell):** `.\run.ps1`  
**Windows (CMD):** `run.bat`

These scripts install deps if needed, start the API in a new window, then start the frontend.  
If the backend fails with `email-validator version >= 2.0 required`, run once in a normal terminal:

```sh
pip install -U "email-validator>=2.0"
```

Then run `.\run.ps1` or `run.bat` again.

- **App:** http://localhost:8080  
- **API:** http://localhost:8000  
- **Docs:** http://localhost:8000/docs  

---

## Safety Watch Backend (YOLOv8 + FastAPI)

### Run the backend

```sh
cd backend
python -m venv .venv
.venv\Scripts\activate   # Windows
# source .venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
# Place your trained YOLOv8 model as backend/models/best.pt (optional: runs in demo mode without it)
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Or from project root (with backend deps on PATH): `npm run api`.

### Frontend

- Set `VITE_API_URL=http://localhost:8000` if the API is on a different host, or leave unset to use `http://localhost:8000`.
- Run `npm run dev` (frontend on port 8080). Upload a CCTV video from the Dashboard; alerts and analytics update live.

### APIs

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/upload-video` | POST | Multipart video file → `{ "status": "processing_started" }` |
| `/api/alerts` | GET | `[{ "worker_id", "status", "missing", "timestamp" }]` |
| `/api/analytics` | GET | `{ "total_workers", "safe_count", "unsafe_count", "alerts_count", "violation_rate" }` |
| `/api/output-video` | GET | Annotated video (if available) |
