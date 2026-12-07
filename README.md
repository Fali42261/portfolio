# Developer Portfolio

A responsive, static developer portfolio built with Angular, TypeScript, and SCSS.

## Tech stack

- Angular 20
- TypeScript
- SCSS
- Static content in source/config files
- No backend API and no database

## Run locally

```bash
npm install
npm start
```

Open http://localhost:4200.

## Production build

```bash
npm run build:production
```

The production output is generated in `dist/portfolio/browser`.

## Update portfolio details

Edit `src/app/core/config/portfolio.config.ts` to update your name, role, experience, location, email, and social profile links.

Update the About, Skills, Experience, and Projects section content in `src/app/app.component.ts`.

Replace the resume at `src/assets/files/resume.pdf` when it is ready. Add a profile image under `src/assets/images/` if you decide to use one.

## Contact

The contact action currently uses a `mailto:` link. It opens the visitor's configured email application; it does not submit or store messages on a server.

## Deployment

This is a static Angular app and can be deployed to Vercel or another static hosting provider. No API, database, or server secrets are required.
