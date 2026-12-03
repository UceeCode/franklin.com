# Resume PDFs

Place your two resume files in this folder with these exact names:

- `Franklin_Nkwocha_Software_Engineer_Resume.pdf`
- `Franklin_Nkwocha_AI_Engineer_Resume.pdf`

The site links to them at `/resumes/<file name>`. The hero's "Download resume" button picks the file that matches the selected view (`?view=software` or `?view=ai`), and the Contact section links to both.

To rename them, update the `resume` paths in `src/data/portfolio.ts`.
