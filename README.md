This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

[Deploy with DollarDeploy](https://showheaders.com/headers.php)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on DollarDeploy

Fork this repo as public template and deploy in minutes to your own VPS with DollarDeploy. Start with a template: https://dollardeploy.com/r/nextjs-boilerplate

## Cron jobs

`app/api/cron/route.ts` is ready for [DollarDeploy cron jobs](https://docs.dollardeploy.com/cron/).
Create an HTTP cron job with path `/api/cron`, then redeploy once so the app picks up the
generated `CRON_SECRET`. Requests without `Authorization: Bearer $CRON_SECRET` get a 401.

```bash
curl https://your-app.example.com/api/cron -H "Authorization: Bearer $CRON_SECRET"
```

## Email

`app/api/mail/route.ts` sends the landing page's form over SMTP with nodemailer. Set these
env vars to enable it (the form stays disabled until the first three are set):

| Var             | Default       |                                       |
| --------------- | ------------- | ------------------------------------- |
| `SMTP_HOST`     | —             | required                              |
| `SMTP_USER`     | —             | required                              |
| `SMTP_PASSWORD` | —             | required                              |
| `SMTP_PORT`     | `587`         | `465` uses implicit TLS               |
| `SMTP_FROM`     | `SMTP_USER`   | sender address                        |
| `SMTP_TO`       | `SMTP_USER`   | recipient; the visitor is Reply-To    |
