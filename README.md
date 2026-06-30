# PEPECITO web app

Interfaz React/Vite para que Felipe use el agente PEPECITO desde una web desplegada en Netlify.

## Desarrollo local

```bash
npm install
npm run dev
```

La llamada al agente pasa por `netlify/functions/chat.ts` para no exponer la clave de OpenAI en el navegador.

## Variables de entorno en Netlify

Configura estas variables en **Site configuration > Environment variables**:

```bash
OPENAI_API_KEY=sk-proj_xxx
AGENT_API_URL=https://api.chatgpt.com/v1/workspace_agents/agtch_6a3beb8cd4d08191b91c7038ec80c72e/trigger
ACCESS_CODE=clave_privada_para_felipe
```

El canal API activo pertenece al agente publicado `PEPECITO`.

## Build en Netlify

Netlify debe usar:

```bash
Build command: npm run build
Publish directory: dist
Functions directory: netlify/functions
```

Estos valores ya están definidos en `netlify.toml`.
