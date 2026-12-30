export const BRIDGE_GROUP = {
  id: 'bridge',
  label: 'Bridge & Extension',
  pages: [
    {
      slug: 'browser-extension',
      title: 'Browser Extension (ChatGPT, Gemini, Claude)',
      summary: 'Connect your local .cos project brain to free web AIs — no API key needed.',
      blocks: [
        {
          t: 'p',
          v: 'The **ContextOS Bridge** Chrome/Edge extension plugs your local `.cos` index straight into **ChatGPT**, **Gemini**, and **Claude Web**. It supports two secure modes: **Direct (Native Messaging)** with no background server or token, and the optional **HTTP Bridge** (`cos bridge`).',
        },
        {
          t: 'callout',
          title: 'Direct Download (Pre-Store)',
          v: 'Download **[cos-bridge.zip](https://github.com/pratapP3453S/cos-extensions/releases/latest/download/cos-bridge.zip)** directly from GitHub Releases. Its `manifest.json` includes a fixed public key so every install shares the exact same Extension ID: `kppjoaojpibckkigimhkiilgamedggce`.',
        },
        { t: 'h2', v: 'Install the extension (1 minute)' },
        {
          t: 'list',
          v: [
            'Download and unzip **`/cos-bridge.zip`** into a permanent folder (e.g. `~/cos-bridge`).',
            'Open `chrome://extensions` (or `edge://extensions`), turn on **Developer mode**, click **Load unpacked**, and select that folder.',
            'Click the **ContextOS Bridge** icon in your browser toolbar.',
          ],
        },
        { t: 'h2', v: 'Option A — Direct mode (recommended, zero server)' },
        {
          t: 'list',
          v: [
            'Run **`cos bridge install-native`** once (registers Chrome & Edge for the fixed Extension ID automatically).',
            'In the extension popup, pick **Direct (Native)** and enter your project folder path (the one containing `.cos`).',
            'Done — no `cos bridge` terminal, no HTTP port, and no Bearer token needed.',
          ],
        },
        { t: 'h2', v: 'Option B — HTTP Bridge mode (optional)' },
        {
          t: 'list',
          v: [
            'Run **`cos bridge`** inside your repo and copy the printed **Bearer token**.',
            'In the extension popup, pick **HTTP Bridge**, paste the token, and click **Add & Activate**.',
            'Great for custom scripts, non-Chrome browsers, and viewing the live OpenAPI explorer at **`http://127.0.0.1:4817/docs`**.',
          ],
        },
        { t: 'h2', v: 'Daily use & multi-project switcher' },
        {
          t: 'list',
          v: [
            'Save multiple projects in the popup — only **one project is active at a time** (click **Use** to switch or **Turn Off** to pause).',
            'Type your prompt on ChatGPT, Gemini, or Claude Web, click the floating **ContextOS logo** (or press **`Alt+Shift+C`**), then press **Send**.',
          ],
        },
        { t: 'h2', v: 'Security' },
        {
          t: 'list',
          v: [
            '**Direct mode:** Uses Chrome/Edge Native Messaging over `stdio` — no open port and only the fixed extension ID can connect.',
            '**HTTP mode:** Binds strictly to `127.0.0.1`, requires a 256-bit Bearer token (`.cos/bridge.token`, added to `.gitignore` by `cos init`), enforces strict CORS, and blocks DNS rebinding.',
          ],
        },
      ],
    },
    {
      slug: 'bridge-api',
      title: 'Bridge API (OpenAPI 3.1)',
      summary: 'Swagger-style endpoint reference for cos bridge and custom integrations.',
      blocks: [
        {
          t: 'p',
          v: 'When using the optional HTTP gateway (`cos bridge`), it serves an offline interactive Swagger-style explorer at **`http://127.0.0.1:4817/docs`** and the OpenAPI 3.1 spec at **`http://127.0.0.1:4817/openapi.json`** (mirrored at **[/openapi.json](/openapi.json)**).',
        },
        {
          t: 'table',
          head: ['Method', 'Endpoint', 'Auth', 'Purpose'],
          rows: [
            ['`GET`', '`/health`', 'None', 'Minimal liveness check (`ok`, `version`, `project`, `branch`, `head_sha`)'],
            ['`GET`', '`/docs`', 'None', 'Offline interactive Swagger-style endpoint explorer'],
            ['`GET`', '`/openapi.json`', 'None', 'OpenAPI 3.1 JSON specification'],
            ['`GET`', '`/v1/status`', 'Bearer', 'File, symbol, edge, ADR, rejected-lesson, and commit-intent counts'],
            ['`POST`', '`/v1/context`', 'Bearer', 'Project Briefing + `[AVOID]` lessons + contract-first trimmed context (`map` or `code`)'],
            ['`POST`', '`/v1/blast-radius`', 'Bearer', 'Upstream callers and affected files via BFS (file or symbol target)'],
            ['`POST`', '`/v1/why`', 'Bearer', 'Recent commits, ADRs, intents, and rejected lessons for a file'],
            ['`POST`', '`/v1/search`', 'Bearer', 'Search symbols (FTS5 + prefix) and memory notes'],
            ['`POST`', '`/v1/verify`', 'Bearer', 'In-memory diff verification (syntax, imports, typecheck, doc links)'],
          ],
        },
        { t: 'h2', v: 'Example: POST /v1/context' },
        {
          t: 'code',
          lang: 'bash',
          v: 'curl -X POST http://127.0.0.1:4817/v1/context \\\n  -H "Authorization: Bearer <TOKEN>" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"query": "fix JWT validation", "budget": 4000, "include_code": false}\'',
        },
      ],
    },
  ],
};
