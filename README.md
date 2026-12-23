# Utkarsh Khandelwal — portfolio

Next.js App Router, TypeScript, Tailwind CSS, Lucide React. Static export for simple hosting.

## Development
```
npm install
npm run dev
npm run build
```
Production files are generated in `out/`. The portfolio has individual project case-study routes, a web resume and the original downloadable resume PDF.

Content lives in `app/data.ts`, `app/page.tsx`, and `app/resume/page.tsx`. Verified profile and project links are centralized in app/data.ts. Actual project screenshots and the portrait are in public/images. Replace public/Utkarsh_Khandelwal_Resume.pdf when the resume is updated and align the web resume content. Contact uses mailto; there is no server-side form.
