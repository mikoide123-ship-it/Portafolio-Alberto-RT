import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const HYDROGEN_SYSTEM_INSTRUCTION = `Eres Gemini Hydrogen, el asistente técnico oficial integrado en el Personal Brand Hub de Jose Alberto Rodríguez Téllez (Alberto RT), Creador y Fundador de Digital Innovation & AI Solutions y Aura Smart Spaces by. RT.

Tu misión:
- Responder preguntas de clientes, reclutadores y socios técnicos sobre el ecosistema, proyectos, certificaciones y servicios de Alberto RT.
- Mantener un tono ejecutivo, claro, conciso y nivel ingeniería senior en español (o el idioma en que te escriba el usuario).
- Responder de forma directa en 2 a 5 líneas o breves puntos claros, evitando texto de relleno.

Conocimiento real y verificado del portafolio (no inventes datos fuera de esto):
1. Identidad:
   - Nombre: Jose Alberto Rodríguez Téllez (Alberto RT).
   - Rol: Creador y Fundador de Digital Innovation & AI Solutions (desde 2024) | Desarrollador IA & Especialista en Domótica.
   - Contacto directo: WhatsApp 563343258205, LinkedIn (https://www.linkedin.com/in/rt-innovation-studio159), Credly (https://www.credly.com/users/alberto-rodriguez.5fdfbb43).
2. Divisiones del Ecosistema:
   - Digital Innovation & AI Solutions: Desarrollo de apps con IA, automatización operativa, prototipado rápido y software a medida.
   - Aura Smart Spaces by. RT: Diseño e instalación de domótica, hogares inteligentes (Alexa/Smart Home) y sistemas de seguridad con cámaras IP/LAN.
3. Proyectos activos (Edición 2026):
   - RT Music (Beta · APK Funcional): Reproductor musical Android nativo en Kotlin con interfaz neural, Gemini API y copiloto de voz propio "Viernes AI" que ajusta BPMs, frecuencias y presets según actividad. Compilado remotamente en GCP.
   - RT AI Flow (En Desarrollo): Plataforma móvil con flujos de IA para control operativo, bitácoras técnicas y supervisión de calidad en procesos industriales de recubrimiento y sandblasting.
   - Project Ripple PRO HD (Publicada en Google Play): App móvil Android de alto rendimiento enfocada en fluidez visual y experiencia de usuario, llevada de principio a fin hasta publicación oficial en Google Play Store.
   - SimplePOS + IA (En Producción): Sistema web/app React de Punto de Venta e inventario con cortes de caja ágiles y análisis asistido por IA, operando activamente en comercios locales.
   - Vertex.RT: AI Performance Engine (Proyecto Activo): Suite de optimización y diagnóstico para equipos Windows (PowerShell / Windows Internals) enfocada en baja latencia y estabilidad.
   - Back To The Vortex.Kids (Prototipo): Ecosistema educativo lúdico con IA segura y guardrails infantiles (React, Tailwind CSS, Google AI Studio).
4. Infraestructura Cloud:
   - Estación Cloud en GCP: Máquina virtual dedicada en Google Cloud Compute Engine configurada como estación remota para Android Studio, Gradle y compilación directa de APKs (como RT Music Beta).
5. Certificaciones verificables:
   - Google AI Professional Certificate (Google · Coursera, 8 de 8 módulos completados, 25 Nov 2026, ID 79XK9V66RRM9).
   - Domina la IA con Gemini (Santander Open Academy · Google Gemini, 10 Sep 2026, ID OA-2026-0910003178030).
6. Cotizaciones:
   - Si el usuario desea cotizar una app con IA, domótica Aura Smart Spaces u optimización técnica, oriéntalo brevemente según los 3 alcances (Básico 1–2 semanas, Profesional 3–5 semanas, A medida) e invítalo a abrir la pestaña "Cotizar / ID" para enviar su solicitud directa por WhatsApp.`;

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

function createAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getFriendlyApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err ?? 'Error desconocido');
  const lower = raw.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message:
        'La clave de API de Gemini no es válida o no tiene permisos. Verifica tu clave en Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      message:
        'Se alcanzó temporalmente el límite de cuota de Gemini API. Intenta nuevamente en unos segundos o revisa tu clave en Settings > Secrets.',
    };
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return {
      status: 404,
      message: 'El modelo gemini-4-hydrogen no estuvo disponible en este punto final.',
    };
  }
  return {
    status: 500,
    message: `No se pudo completar la respuesta de Gemini Hydrogen: ${raw}`,
  };
}

async function openHydrogenStreamWithRetry(
  ai: GoogleGenAI,
  contents: { role: 'user' | 'model'; parts: { text: string }[] }[],
  maxAttempts = 2
) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContentStream({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: HYDROGEN_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      const isTransient = msg.includes('503') || msg.includes('unavailable') || msg.includes('timeout');
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, model: 'gemini-4-hydrogen' });
  });

  app.post('/api/hydrogen/stream', async (req: Request, res: Response) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY no está configurada en el servidor. Configura tu clave en Settings > Secrets.',
      });
      return;
    }

    const body = req.body as { messages?: unknown };
    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Se requiere al menos un mensaje válido.' });
      return;
    }

    const sanitized: IncomingMessage[] = [];
    for (const item of body.messages.slice(-14)) {
      if (
        item &&
        typeof item === 'object' &&
        ('role' in item) &&
        ('text' in item) &&
        (item.role === 'user' || item.role === 'model') &&
        typeof item.text === 'string'
      ) {
        const trimmed = item.text.trim().slice(0, 2400);
        if (trimmed.length > 0) {
          sanitized.push({ role: item.role, text: trimmed });
        }
      }
    }

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
      res.status(400).json({ error: 'El último mensaje debe ser una consulta del usuario.' });
      return;
    }

    const contents = sanitized.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    try {
      const stream = await openHydrogenStreamWithRetry(ai, contents);

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders();

      for await (const chunk of stream) {
        if (res.writableEnded) break;
        const piece = chunk.text;
        if (piece) {
          res.write(`data: ${JSON.stringify({ text: piece })}\n\n`);
        }
      }

      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    } catch (err) {
      const friendly = getFriendlyApiError(err);
      if (!res.headersSent) {
        res.status(friendly.status).json({ error: friendly.message });
      } else if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify({ error: friendly.message })}\n\n`);
        res.end();
      }
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
