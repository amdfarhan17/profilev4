# Farhan A — Personal Website

Personal website built with React, Vite, Tailwind CSS, React Router, Lucide React, and an Express + Nodemailer contact backend.

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables for genuine contact form email delivery:
   ```bash
   cp .env.example .env
   ```
   Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO_EMAIL`.
   (Alternatively, for static deployments on Netlify, set `VITE_CONTACT_ENDPOINT` to a Formspree endpoint.)

3. Run both frontend and backend locally:
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Adding Your Real Assets

- **Profile Photograph**: Place your photograph at `public/images/farhan-profile.jpg`. The `ProfilePhoto` component will automatically display it on the Homepage hero and About Me page.
- **Project Screenshots & Links**: Add `screenshot`, `githubUrl`, and `liveUrl` paths in `src/data/projects.js`.
- **Certificate Images & Verification Links**: Add `image` and `verificationUrl` fields in `src/data/certifications.js`.
