# KrishiHaat

**A harvest pre-order marketplace connecting buyers with farmer groups across Bangladesh.**

[Live site](https://krishihaatbd.vercel.app) · [Client repository](https://github.com/amitpauldev/krishiHaat-client) · [Server repository](https://github.com/amitpauldev/krishiHaat-server)

KrishiHaat helps buyers compare harvest dates, farm locations, and prices before reserving produce by the kilogram. Farmer groups can publish upcoming harvests and use pre-orders to see how much produce buyers want before harvest day.

## Demo accounts

[Sign in to KrishiHaat](https://krishihaatbd.vercel.app/login) to explore each role.

| Role | Email | Password | What to explore |
| --- | --- | --- | --- |
| Admin | `admin@gmail.com` | `Admin1234` | Users, crops, batches, and transactions |
| Operator | `operator@gmail.com` | `Operator1234` | Harvest listings, orders, and revenue |
| User | `user@gmail.com` | `User1234` | Pre-orders, payment history, and spending |

> **Shared demo access** — Anyone with these credentials can use the corresponding account, including its admin permissions. Keep these accounts isolated from production data and payments. Avoid entering personal information or changing shared passwords.

## Key features

- **Harvest discovery** — Browse seasonal crops and open batches. Compare farms, districts, harvest dates, prices in taka, minimum orders, and available quantities.
- **Pre-orders and payments** — Choose a quantity, review delivery charges, and proceed to SSLCommerz checkout. Buyers can revisit orders and payment records from their dashboard.
- **Farmer tools** — Register as a farmer group, publish batches, update availability and dispatch status, and review orders by batch.
- **Administration** — Manage user accounts and the crop catalog, oversee harvest batches, and review transaction activity.
- **Marketplace statistics** — See participating farms, open batches, available kilograms, and districts represented by harvests with stock.
- **Harvest Assistant** — Signed-in users can ask in English or Bangla for real harvest batches based on crop, quantity, district and budget. Recommendations include server-calculated totals and batch links. Configure Gemini on the backend and set `NEXT_PUBLIC_SERVER_URL` on the client.

## Explore the application

| Page | Path |
| --- | --- |
| Marketplace | [Home](https://krishihaatbd.vercel.app/) · [Harvest batches](https://krishihaatbd.vercel.app/batches) |
| Registration | [Buyer](https://krishihaatbd.vercel.app/register) · [Farmer group](https://krishihaatbd.vercel.app/register?accountType=operator) |
| Harvest Assistant | [Harvest Assistant](https://krishihaatbd.vercel.app/ai-assistant) |
| Account | [Role-based dashboard](https://krishihaatbd.vercel.app/dashboard) |

## Architecture and npm packages

This repository contains the Next.js client and its Better Auth endpoints. The [Express server](https://github.com/amitpauldev/krishiHaat-server) handles marketplace data, orders, and payments. Both applications use MongoDB.

| Area | Main packages |
| --- | --- |
| Application | `next` 16, `react` 19, `react-dom`, `typescript` |
| Styling and components | `tailwindcss` 4, `@tailwindcss/turbopack`, `shadcn`, `@base-ui/react`, `class-variance-authority`, `cn` |
| Icons, motion, and notifications | `lucide-react`, `framer-motion`, `tw-animate-css`, `sonner` |
| Dashboard charts | `recharts` |
| Authentication and storage | `better-auth`, `@better-auth/mongo-adapter`, `mongodb` |
| Image processing and uploads | `browser-image-compression`, `node-appwrite` |
| Server API and authorization | `express`, `mongoose`, `mongodb`, `jose`, `cors`, `dotenv` |
| Development | `eslint`, `eslint-config-next`, `babel-plugin-react-compiler`, `nodemon` |

See [package.json](./package.json) and the [client lockfile](./package-lock.json) for the complete client dependency list and resolved versions.

## Run locally

Use Git, Node.js 22.13 or newer, npm, and a MongoDB deployment. Use a separate development database environment. The hosted demo accounts are not automatically created in a fresh database.

### 1. Clone both repositories

```bash
git clone https://github.com/amitpauldev/krishiHaat-client.git client
git clone https://github.com/amitpauldev/krishiHaat-server.git server
```

### 2. Configure the API

In your first terminal, run the following from the directory containing both repositories.

```bash
cd server
npm ci
cp example.env .env
```

Set these values in `server/.env`, replacing the MongoDB placeholder with your connection string.

```dotenv
PORT=5000
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:5000
MONGODB_URI=<mongodb-connection-string>
DB_NAME=krishi_haat
SSLCOMMERZ_IS_SANDBOX=true
```

For checkout testing, set `SSLCOMMERZ_STORE_ID` and `SSLCOMMERZ_STORE_PASSWORD` using a sandbox store. Start the API with `npm run dev` and leave it running.

### 3. Configure the client

Open a second terminal in the directory containing both repositories.

```bash
cd client
npm ci
cp .example.env .env
```

Update `client/.env` with the following local settings. Use the same MongoDB deployment as the API. The authentication module selects the `krishi_haat` database directly.

```dotenv
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=<unique-random-secret>
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_CLIENT_URL=http://localhost:3000
NEXT_PUBLIC_SERVER_URL=http://localhost:5000
MONGODB_URI=<mongodb-connection-string>
```

Generate a local authentication secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and paste the output into `BETTER_AUTH_SECRET`.

Complete the remaining settings in [the client environment template](./.example.env) for these integrations.

| Integration | Environment variables |
| --- | --- |
| Google sign-in | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| Appwrite image storage | `NEXT_PUBLIC_APPWRITE_ENDPOINT`, `NEXT_PUBLIC_APPWRITE_PROJECT_ID`, `NEXT_PUBLIC_APPWRITE_BUCKET_ID`, `APPWRITE_API_KEY` |

Keep both `.env` files out of version control. Only use `NEXT_PUBLIC_` for values that can be visible in the browser.

### 4. Start the client

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). To try the marketplace with your own data, create a farmer group account and a buyer account. A fresh database also needs an active crop before an operator can publish a batch.

## Client commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript without emitting files |
| `node --test test/harvest-assistant.test.mjs` | Run Harvest Assistant request tests (Node 22.18+) |
| `npm run build` | Build the production application |
| `npm run start` | Serve the production build |

## Verify the Harvest Assistant

With a configured backend running, sign in as a buyer and open `/ai-assistant`. Ask for a real open batch with a quantity at or above its minimum and a budget that includes delivery. Confirm the total and batch detail link, then try a low-budget or unavailable crop question. Sign out and confirm the assistant asks you to sign in. The request tests mock the API and do not require a Gemini key.

## Author

[Amit Paul](https://github.com/amitpauldev)
