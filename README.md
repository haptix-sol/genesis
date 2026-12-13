# Genesis Hair & Skin Clinical Suite

A responsive React workspace for clinic operations, patient continuity, billing, reporting, and staff learning.

## Run locally

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

Amplify uses `amplify.yml` and publishes the generated `dist` directory.

## Login

The current login is a frontend demonstration. Use **Open demo workspace**, or enter any valid email address and a password of at least six characters. Connect the form to AWS Cognito before using live patient data.

## AI Tutor

Without configuration, AI Tutor runs in curated local-learning mode. It includes guided material for hair and scalp assessment, acne, pigmentation, procedure consent, patient communication, and follow-up documentation.

For a server-side AI integration, set `VITE_AI_TUTOR_ENDPOINT` in the Amplify environment. The browser sends:

```json
{
  "prompt": "A de-identified learning question",
  "scope": "General dermatology and clinic staff education"
}
```

The endpoint should return:

```json
{
  "title": "Optional response title",
  "answer": "Required response text",
  "bullets": ["Optional", "structured points"],
  "checkpoint": "Optional learning check"
}
```

The endpoint must keep provider credentials server-side, enforce authentication and rate limits, validate input, and return an appropriate CORS policy. Never put an AI provider key in a `VITE_*` variable because those values are bundled into public browser code.

AI Tutor is for general staff education. It should not receive identifiable patient details or replace the treating clinician and current clinical guidance.
