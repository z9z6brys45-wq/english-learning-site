/**
 * TTS API — ElevenLabs (primary, ultra-realistic) → Edge TTS (fallback, also good)
 */

const ELEVENLABS_VOICE = '21m00Tcm4TlvDq8ikWAM'; // Rachel — clear American female
const ELEVENLABS_MODEL = 'eleven_flash_v2_5';

const EDGE_VOICE = 'en-US-JennyNeural';
const EDGE_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';

// ── ElevenLabs ──────────────────────────────────────────
async function elevenlabsTts(text: string): Promise<Response> {
  // @ts-ignore — process.env available in Vercel Edge runtime
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error('No API key');

  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': key,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: ELEVENLABS_MODEL,
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          speed: 0.95, // slightly slower for learners
        },
      }),
    },
  );

  if (!res.ok) throw new Error(`ElevenLabs: ${res.status}`);
  return res;
}

// ── Edge TTS (SSML enriched) ────────────────────────────

async function getEdgeToken(): Promise<string> {
  const r = await fetch('https://edge.microsoft.com/translate/auth');
  if (!r.ok) throw new Error('Token failed');
  return r.text();
}

function buildSsml(text: string): string {
  const t = text.trim();

  // Detect speaking style
  let style = 'friendly';
  if (/[!！]$/.test(t) || /\b(amazing|incredible|awesome|love|fantastic|gorgeous|stunning|perfect|favorite|best|insane|blew)\b/i.test(t)) { style = 'excited'; }
  else if (/[?？]$/.test(t) || /^(what|how|where|when|why|who|do |does |did |is |are |can |could |would |will |shall |have you|has )/i.test(t)) { style = 'cheerful'; }
  else if (/\b(sad|sorry|unfortunately|miss|wish|worried|scared)\b/i.test(t)) { style = 'empathetic'; }

  // Add natural pauses
  let processed = t
    .replace(/,\s*/g, '<break time="150ms"/>, ')
    .replace(/\s+(but|so|because|although|however|actually|honestly)\b/gi, '<break time="200ms"/> $1')
    .replace(/;\s*/g, ';<break time="200ms"/> ');

  // Emphasize key words
  const emph = ['really','very','absolutely','totally','completely','love','hate','amazing','incredible','terrible','never','always','definitely','exactly','gorgeous','stunning','beautiful','perfect','delicious'];
  for (const w of emph) {
    processed = processed.replace(new RegExp(`\\b(${w})\\b`, 'gi'), '<emphasis level="moderate">$1</emphasis>');
  }

  const settings: Record<string, string> = {
    excited:    'rate="+5%" pitch="+8%"', cheerful: 'rate="+3%" pitch="+5%"',
    empathetic: 'rate="-5%" pitch="-3%"', friendly: 'rate="+0%" pitch="+2%"',
  };

  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="en-US">
  <voice name="${EDGE_VOICE}">
    <mstts:express-as style="${style}" styledegree="1.3">
      <prosody ${settings[style] || settings.friendly}>
        ${escapeXml(processed)}
      </prosody>
    </mstts:express-as>
  </voice>
</speak>`;
}

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function edgeTts(text: string): Promise<Response> {
  const token = await getEdgeToken();
  const url = `https://speech.platform.bing.com/consumer/speech/synthesize/readaloud?voiceFormat=${encodeURIComponent(EDGE_FORMAT)}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': EDGE_FORMAT,
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
    body: buildSsml(text),
  });

  if (!res.ok) throw new Error(`Edge: ${res.status}`);
  return res;
}

// ── Handler ─────────────────────────────────────────────

export async function GET(req: Request) {
  const text = new URL(req.url).searchParams.get('text');
  if (!text || text.length > 500) {
    return new Response('Missing or too long text', { status: 400 });
  }

  const headers = {
    'Content-Type': 'audio/mpeg',
    'Cache-Control': 'public, max-age=86400',
    'Access-Control-Allow-Origin': '*',
  };

  // 1) Try ElevenLabs (sounds like a real person)
  try {
    const res = await elevenlabsTts(text);
    const buf = await res.arrayBuffer();
    return new Response(buf, { headers });
  } catch { /* fall through */ }

  // 2) Fall back to Edge Neural TTS (still very good)
  try {
    const res = await edgeTts(text);
    const buf = await res.arrayBuffer();
    return new Response(buf, { headers });
  } catch { /* fall through */ }

  return new Response('TTS unavailable', { status: 500 });
}

export const config = { runtime: 'edge' };
