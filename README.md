# Dario Dantoni — Online CV

A responsive, modern personal CV and portfolio built with React + Vite.

## Run locally

Requirements: Node.js 18+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository. Vercel should detect Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy. You will receive a public URL.

You can also deploy the project with the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## QR code

After deployment, open the QR Code section near the bottom of the website, paste the permanent public URL (including `https://`), and click **Create QR**. Download the PNG and add it to your printed CV or business card.

## Personalisation before publishing

- Confirm the phone number and email address are intended for public display.
- Review all role dates and achievement figures.
- Add a professional headshot if desired (the current design uses a typographic monogram).
- Replace the generic GitHub profile links on individual project cards with direct repository links when ready.
- Add a PDF CV link if you want visitors to download a résumé.

## Content notes

The forecasting accuracy improvement is labelled as a prototype, not a production deployment. Personal project cards link to profile-level GitHub/Tableau pages where a direct project URL was not available in the supplied CV.
