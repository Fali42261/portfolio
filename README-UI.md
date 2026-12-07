# Portfolio UI

Angular-only static portfolio frontend. No API, database, or backend is required for this phase.

## Tech stack

- Angular 20
- TypeScript
- SCSS
- Static TypeScript configuration

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Install dependencies:

   npm install

4. Start the development server:

   npm start

5. Open the local URL printed by Angular CLI (normally http://localhost:4200).

## Production build

Run:

   npm run build:production

The generated static site is placed in Angular's configured output directory.

## Personalise before publishing

Update `src/app/core/config/portfolio.config.ts` with confirmed name, email, GitHub, and LinkedIn details. Add a real resume PDF under `src/assets/files/resume.pdf` only when it is ready. Replace the experience placeholder with verified employer names, dates, responsibilities, and outcomes.

## Current scope

- Responsive static portfolio UI
- About, skills, experience, projects, architecture, learning, and contact sections
- .NET API and cloud architecture showcase card
- No API calls or database connection in this phase

Backend integration can be considered after the UI is reviewed and finalised.

## Vercel deployment

- Import this repository into Vercel.
- Select the `dev-ui` branch for the UI-only deployment.
- Keep the project root as the repository root.
- Use `npm run build:production` as the build command.
