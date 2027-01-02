import { buildApiHeaders, cleanTextField, readBoundedJson, resolveCorsOrigin } from '../_security';

interface Env {
    AI?: {
        run: (model: string, input: Record<string, unknown>) => Promise<unknown>;
    };
}

const TTS_MODEL = '@cf/deepgram/aura-2-en';

export const onRequestOptions: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, true), 'POST, OPTIONS');
    return new Response(null, { status: 204, headers });
};

/**
 * Edge Voice Synthesis endpoint using Cloudflare Workers AI Deepgram Aura-2.
 * Falls back cleanly with `{ fallback: true }` so the browser UI uses native Web Speech seamlessly
 * on plans or regions where Workers AI audio synthesis is unavailable.
 */
export const onRequestPost: PagesFunction<Env> = async (context) => {
    const headers = buildApiHeaders(resolveCorsOrigin(context.request, false), 'POST, OPTIONS');
    const parsed = await readBoundedJson(context.request, 4096);
    if (parsed.ok === false) {
        return new Response(JSON.stringify({ ok: false, fallback: true, error: parsed.error }), {
            status: parsed.status,
            headers,
        });
    }

    const rawText = cleanTextField(parsed.data.text, 500)
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/₹/g, 'Rupees ');

    if (!rawText) {
        return new Response(JSON.stringify({ ok: false, fallback: true, error: 'Non-empty text required.' }), {
            status: 400,
            headers,
        });
    }

    if (!context.env?.AI?.run) {
        return new Response(JSON.stringify({ ok: false, fallback: true, reason: 'ai-unbound' }), {
            status: 200,
            headers,
        });
    }

    try {
        const res = await Promise.race([
            context.env.AI.run(TTS_MODEL, { text: rawText }),
            new Promise<never>((_, rej) => setTimeout(() => rej(new Error('tts-timeout')), 6000)),
        ]);

        if (res instanceof ReadableStream || res instanceof Uint8Array || res instanceof ArrayBuffer) {
            return new Response(res as BodyInit, {
                status: 200,
                headers: {
                    'Content-Type': 'audio/mpeg',
                    'Cache-Control': 'public, max-age=3600',
                    'X-Content-Type-Options': 'nosniff',
                },
            });
        }
    } catch {
        // Fall through cleanly to client-side speech synthesis fallback
    }

    return new Response(JSON.stringify({ ok: false, fallback: true, reason: 'speech-synthesis-fallback' }), {
        status: 200,
        headers,
    });
};
