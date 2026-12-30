# TryAtLabs

All TryAtLabs websites in one place.

| Folder | Website | What it is |
| --- | --- | --- |
| `apps/main` | https://tryatlabs.com | Main website |
| `apps/pdf` | https://pdf.tryatlabs.com | PDF tools |
| `apps/image` | https://image.tryatlabs.com | Image tools |
| `apps/text` | https://text.tryatlabs.com | Text tools |
| `apps/dev` | https://dev.tryatlabs.com | Developer tools |
| `apps/calc` | https://calc.tryatlabs.com | Money calculators |
| `apps/learn` | https://learn.tryatlabs.com | Learning Universe |
| `apps/friendshipday` | https://friendshipday.tryatlabs.com | AR friendship band |
| `clients/a1-sofa-centre` | https://a1-sofa-centre.tryatlabs.com | Client website (plain HTML, no build) |

`apps/tools` is an early, unused version of the tools site.

## Run a site on your computer

```bash
npm install --include=dev
npm run dev -w apps/calc
```

Replace `calc` with any folder name inside `apps`.

## Build and upload

```bash
npm run build -w apps/calc
```

Upload everything inside `apps/calc/dist`, including the hidden `.htaccess` file if there is one, to that website's folder in Hostinger. For a client website, upload the files in its folder as they are.
