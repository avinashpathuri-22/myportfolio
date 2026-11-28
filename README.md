# Avinash Pathuri — Engineering Portfolio

A responsive portfolio for Avinash Pathuri — “From code to cloud, from ideas to impact.” It presents software engineering, AWS cloud, DevOps and quantum computing interests through seven selected projects, interactive architecture maps and a certification gallery.

## Technologies

- React 19 and Vite
- JavaScript with reusable React components
- CSS animations, responsive layouts, light and dark themes, and reduced-motion support
- Simple Icons technology logos with Lucide icons for services and concepts
- Scroll progress and active navigation, responsive architecture lab, skill filters, project tilt, and subtle pointer interactions

The hero uses the supplied personal photograph, displayed with a CSS crop that preserves the original image. The source photograph and two supplied certificate images are in `public/assets/`. Certificate previews show the complete, uncropped originals. Project and system illustrations are authored in CSS and HTML.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The optimized static site is written to `dist/`.

## Deploy to Vercel

1. Import this folder as a Vercel project or push it to a Git repository and import that repository.
2. Select **Vite** as the framework preset.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Deploy. No environment variables are required.

For a Vercel CLI deployment, from this directory run:

```bash
npm install
npm run build
npx vercel
```

## Portfolio behavior

- Project filters cover all seven selected projects.
- Selecting a project opens a detail dialog with its architecture flow, implementation notes and stack.
- The engineering lab has four selectable architectures and component-level descriptions.
- The identity card flips to education details and tilts with pointer movement.
- The certification section displays both original certificates with a full-size preview.
- Contact email opens a mail client or copies to clipboard; LinkedIn, phone and email links are direct.
- No GitHub profile or project repository links are presented because a verifiable profile URL was not present in the inspected source material.

Project language follows the supplied correction prompt and the specialized Cloud/DevOps and graduate resumes. The three removed projects are absent from the gallery and architecture lab. CloudOPT AI is marked ongoing and recommendations-only; local Floci testing is labeled as such; explored deployment work is distinguished from implemented configurations. The profile headline and pronouns appear in the About section.
