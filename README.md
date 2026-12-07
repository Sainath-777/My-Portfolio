# G Sainath Reddy · AI/ML Engineering Portfolio

This portfolio documents my work in applied engineering, retrieval-augmented generation (RAG), and machine learning. The case studies describe my contribution, the system design, and the trade-offs I can discuss in an interview. Research prototypes and archival work are labeled on the site.

[Live portfolio](https://sainath7.netlify.app/) · [Résumé](https://sainath7.netlify.app/Sainath_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/sainath-reddy-g-3263b324b/)

## Projects

| Project | Focus |
| --- | --- |
| [Doc2U](https://sainath7.netlify.app/projects/doc2u) | Team leadership and a teleconsultation platform’s appointment-booking workflow |
| [DocuMind Enterprise](https://sainath7.netlify.app/projects/documind-enterprise) | Tenant-scoped hybrid retrieval, reranking, and streamed answers with citations |
| [DermProto-EDL](https://sainath7.netlify.app/projects/dermproto-edl) | Few-shot image classification and uncertainty estimation |
| [RareDx](https://sainath7.netlify.app/projects/rag-clinical-decision-support) | Rare-disease reference retrieval and ranking in a research prototype |
| [Real-time Face Detection](https://sainath7.netlify.app/projects/real-time-face-detection) | An archived 2022 webcam and computer-vision prototype |

## How the site is organized

- The homepage introduces my work and highlights three case studies. The [project index](https://sainath7.netlify.app/projects) adds category filters and search across all five projects.
- Each [case study](src/app/projects) has its own route, title, and metadata. Case-study text, categories, and image descriptions share the same content file.
- The [Contact page](https://sainath7.netlify.app/contact) submits to a Next.js route that validates the message and sends it through Gmail. The sender’s address is used for replies.

## Local development

Use Node.js 24 and npm. The site uses Next.js App Router, React, and Tailwind CSS. Nodemailer delivers contact messages through Gmail from a server-side route.

```sh
git clone https://github.com/Sainath-777/My-Portfolio.git
cd My-Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/).

| To change | Where to edit |
| --- | --- |
| About, education, experience, or a project entry | [`src/i18n/content.json`](src/i18n/content.json) |
| Project covers and supporting figures | [`public/projects`](public/projects) |
| Résumé PDF | [`public/Sainath_Resume.pdf`](public/Sainath_Resume.pdf) |
| Project card layout and common styles | [`ProjectCard.jsx`](src/components/ProjectCard.jsx) and [`globals.css`](src/app/globals.css) |
| Contact delivery or validation | [Contact API route](src/app/api/contact/route.js) and [shared validation](src/lib/validation.js) |

## Verification

```sh
npm run lint
npm test
npm run build
npm start
```

The test suite covers contact validation, rate limits, and handling delivery failures. It uses a simulated mail transport. Before a release, also open a case study directly on mobile and desktop to check its layout and navigation.

## Deployment

The public site is [sainath7.netlify.app](https://sainath7.netlify.app/). Netlify builds the repository root from `main` using [`netlify.toml`](netlify.toml). The Next.js adapter publishes the pages and runs the server-side contact route. The production build provides the sitemap and canonical URLs for the Netlify domain.

### Contact email setup

| Variable | Purpose |
| --- | --- |
| `GMAIL_APP_PASSWORD` | The sender’s Google App Password, required for delivery |
| `GMAIL_SMTP_USER` | The Gmail account that owns the app password. Defaults to the portfolio contact address |

For local delivery, copy [`.env.example`](.env.example) to `.env.local`, enter the credentials there, and restart the development server. For live delivery, add the variables in Netlify under **Project configuration → Environment variables**, include the **Production** deploy context and **Functions** scope when scope selection is available, and redeploy. Mark the app password as a secret in Netlify.

If the live form says “Email delivery is unavailable,” check that the app password is available to the deployed function. A value in the local `.env.local` file only applies to the local preview. After redeploying, submit a test from the live Contact page and check the receiving inbox. [Netlify’s function environment guide](https://docs.netlify.com/build/functions/environment-variables/)
