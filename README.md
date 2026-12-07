# G Sainath Reddy · AI/ML Engineering Portfolio

Case studies in applied engineering, retrieval-augmented generation, and machine learning. Each case study describes my contribution and the engineering decisions behind the work.

[Live portfolio](https://sainath7.netlify.app/) · [Résumé](https://sainath7.netlify.app/Sainath_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/sainath-reddy-g-3263b324b/)

## Projects

| Project | Focus |
| --- | --- |
| [Doc2U](https://sainath7.netlify.app/projects/doc2u) | Team leadership and a teleconsultation platform’s appointment-booking workflow |
| [DocuMind Enterprise](https://sainath7.netlify.app/projects/documind-enterprise) | Tenant-scoped hybrid retrieval, reranking, and streamed answers with citations |
| [DermProto-EDL](https://sainath7.netlify.app/projects/dermproto-edl) | Few-shot image classification and uncertainty estimation |
| [RareDx](https://sainath7.netlify.app/projects/rag-clinical-decision-support) | Rare-disease reference retrieval and ranking in a research prototype |
| [Real-time Face Detection](https://sainath7.netlify.app/projects/real-time-face-detection) | An archived 2022 webcam and computer-vision prototype |

## Local development

Use Node.js 24 and npm. The site uses Next.js App Router, React, and Tailwind CSS. Nodemailer delivers contact messages through Gmail from a server-side route.

```sh
git clone https://github.com/Sainath-777/My-Portfolio.git
cd My-Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Portfolio copy and project data live in [`src/i18n/content.json`](src/i18n/content.json). Project covers are under [`public/projects`](public/projects), and the résumé is served from [`public/Sainath_Resume.pdf`](public/Sainath_Resume.pdf).

```sh
npm test
npm run build
npm start
```

## Deployment

Netlify deploys the Next.js app from the repository root using [`netlify.toml`](netlify.toml). Its Next.js adapter serves the pages and runs the contact API, while the production build supplies the canonical URLs and sitemap for `sainath7.netlify.app`.

To enable email delivery locally, copy [`.env.example`](.env.example) to `.env.local` and set `GMAIL_APP_PASSWORD` to a Google App Password for the sender account. `GMAIL_SMTP_USER` defaults to the portfolio email address. On Netlify, add the same variables under **Environment variables** with access to **Functions**, then redeploy. Keep app passwords in the local environment file or the hosting provider’s secret settings.
