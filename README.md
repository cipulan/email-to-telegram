# Email to Telegram

Cloudflare Email Worker that parses incoming emails using [postal-mime](https://github.com/nicoleahmed/postal-mime) and sends notifications to Telegram.

## What it does

When an email is received, the worker extracts:
- **Subject**
- **From** (sender name)
- **Email** (sender address)
- **Date**

And sends a formatted message to your Telegram chat via Bot API.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set Telegram secrets

```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
```

### 3. Deploy

```bash
npm run deploy
```

### 4. Configure Email Routing

Go to **Cloudflare Dashboard → Email Routing → Routes** and add a route pointing to the `email-to-telegram` worker.

## Local Testing

Parse a `.eml` file locally to verify extraction:

```bash
node test-parse.js path/to/email.eml
```

## Project Structure

```
├── src/
│   └── index.js       # Cloudflare Email Worker
├── test-parse.js      # Local .eml parsing test
├── wrangler.toml      # Cloudflare Worker config
└── package.json
```
