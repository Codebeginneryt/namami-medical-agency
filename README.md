# Namami Medical Agency

Next.js (JavaScript) website for **Namami Medical Agency**, Palwal — pharmaceutical distributor.

## Stack

- Next.js 14 (App Router) + Tailwind CSS
- Contact form API route (`/api/contact`) with Gmail SMTP (Nodemailer)
- Optimized WebP product images + SEO

## Develop

```bash
cp .env.example .env
# set GMAIL_USER + GMAIL_APP_PASSWORD
npm install
npm run dev
```

## Contact email flow

1. User submits the contact form  
2. Next.js `POST /api/contact` sends HTML email to the agency owner  
3. Same route sends a confirmation HTML email to the user  

### Gmail credentials (App Password)

1. Open the Google account that should send mail (e.g. `namamimedical2021@gmail.com`)  
2. Enable **2-Step Verification**  
3. Google Account → **Security** → **App passwords** → create one for **Mail**  
4. Put these in `.env` (local) and Vercel Environment Variables (production):

```env
GMAIL_USER=namamimedical2021@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
OWNER_EMAIL=namamimedical2021@gmail.com
MAIL_FROM_NAME=Namami Medical Agency
NEXT_PUBLIC_SITE_URL=https://namamimedicalagency.com
```

Never use your normal Gmail login password.

## Deploy (single Next.js app on Vercel)

1. Deploy this repo as one Vercel project  
2. Add the env vars above in the Vercel project settings  
3. Domain: `https://namamimedicalagency.com` — form posts to `/api/contact` on the same app  

No separate backend project is required.

## Adding products (code only)

1. Add optimized `.webp` under `public/products/<folder>/`  
2. Append an entry in `data/products.js`

## Business details

- GSTIN: `06DCEPG4025G2Z0`
- Phone / WhatsApp: `+91 870 843 8281`
- Email: `namamimedical2021@gmail.com`
