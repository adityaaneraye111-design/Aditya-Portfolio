# Aditya Aneraye – Portfolio Website

A personal portfolio built with React, TypeScript, Vite, Express, Tailwind CSS, and Resend for contact-form email delivery.

## Requirements

- Node.js 20 or newer (Node.js 22 LTS is recommended)
- npm

## Run locally

1. Open this project folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and add your Resend API key. Do not commit `.env` to GitHub.
4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:5000`.

On Windows PowerShell, if the `npm` PowerShell script is blocked, use `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
```

## Verify and build

```bash
npm run check
npm run build
npm start
```

The production server serves the Vite build and API from the same Express process. The host should provide a `PORT` environment variable.

## Deploy to Render

1. Push the project to a GitHub repository. Do not upload `.env`, `node_modules`, or `dist`.
2. In Render, create a **Web Service** and connect the repository.
3. Use these commands:
   - Build command: `npm install && npm run check && npm run build`
   - Start command: `npm start`
4. Add environment variables in Render:
   - `RESEND_API_KEY` – a newly generated Resend API key
   - `CONTACT_TO_EMAIL` – the inbox where portfolio enquiries should arrive
   - `RESEND_FROM_EMAIL` – a sender address on a domain verified in Resend
5. Deploy and test `/api/health`, the portfolio page, resume link, and contact form.

## Important notes

- The contact form requires a valid Resend API key and a sender domain verified in Resend for production delivery.
- Contact messages and analytics currently use in-memory storage. They are not retained after the server restarts. Add a persistent database before relying on long-term message or analytics history.
- Replace `client/public/resume.pdf` with your latest final resume before publishing if the existing PDF is outdated.
- Review the personal details, education result, certificates, and achievement figures before making the site public.
