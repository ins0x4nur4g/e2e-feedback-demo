# e2e-feedback-demo

> Note: this demo was prepared with AI assistance (an Instinct agent), and its tests were run and verified passing before publication.

A tiny demo web app with deterministic end-to-end tests written with the
[e2e](https://e2e.com) testing framework. No AI model key is needed: the
tests use plain locators and assertions.

The app is a one-page feedback form (`app/index.html`) served by a small
static server (`server.mjs`). The tests in `tests/feedback.e2e.ts` check
that the form renders, that a valid submission shows a thank-you message,
and that an empty submission is rejected with a hint.

## Requirements

- Node.js 22.22.3+ (or 24.8+)

## Run

```sh
npm install
npm run test:e2e
```

`e2e.config.ts` points the web engine at `http://localhost:3000` and lets
the runner start and stop the demo server itself.

## How it works

- `e2e.config.ts` — one web target; `app.command` starts `server.mjs` and
  the runner waits for it to respond before running tests.
- `tests/feedback.e2e.ts` — three deterministic tests using the `screen`
  fixture (`getByLabel`, `getByRole`) and `expect` assertions.
