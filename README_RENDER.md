# Render deployment notes

## Required environment variables

- `OPENAI_API_KEY`: Secret key used by the backend proxy to call OpenAI.
- `OPENAI_MODEL`: Optional. Defaults to `gpt-4o-mini`.
- `OPENAI_API_URL`: Optional. Defaults to `https://api.openai.com/v1/chat/completions`.
- `PORT`: Set automatically by Render.

## Render setup

1. Create a new **Web Service**.
2. Use `npm install` as the build command, if Render does not detect it automatically.
3. Use `npm start` as the start command.
4. Add the environment variables above in the Render dashboard.
5. Serve `vectoresR3.html` from the same service so `/api/openai/chat` is same-origin.

## Frontend behavior

The page now calls `/api/openai/chat` on the backend instead of sending requests directly to OpenAI from the browser.
