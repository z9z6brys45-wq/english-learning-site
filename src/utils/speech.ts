/**
 * Speech engine
 * Primary: ElevenLabs → Edge TTS (both via /api/tts)
 * Fallback: Google TTS → Browser SpeechSynthesis
 */

const audio = new Audio();
let aborted = false;

function splitText(text: string, maxLen = 400): string[] {
  if (text.length <= maxLen) return [text];
  const chunks: string[] = [];
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  let cur = '';
  for (const s of sentences) {
    if (cur.length + s.length > maxLen && cur.length > 0) {
      chunks.push(cur.trim()); cur = s;
    } else { cur += s; }
  }
  if (cur.trim()) chunks.push(cur.trim());
  return chunks.length > 0 ? chunks : [text];
}

// Try the API (ElevenLabs → Edge TTS)
async function playApi(text: string): Promise<boolean> {
  try {
    const url = `/api/tts?text=${encodeURIComponent(text)}`;
    audio.src = url;
    if (aborted) return false;
    await audio.play();
    await new Promise<void>(r => { audio.onended = () => r(); audio.onerror = () => r(); });
    return !audio.error;
  } catch {
    return false;
  }
}

// Google's free TTS — sounds decent
async function playGoogle(text: string): Promise<boolean> {
  try {
    audio.src = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=en&client=tw-ob`;
    if (aborted) return false;
    await audio.play();
    await new Promise<void>(r => { audio.onended = () => r(); audio.onerror = () => r(); });
    return !audio.error;
  } catch {
    return false;
  }
}

// Last resort: browser built-in
function playBrowser(text: string): Promise<void> {
  return new Promise(r => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.85;
    const voices = speechSynthesis.getVoices();
    const v = voices.find(x => x.name.includes('Google') && x.lang.startsWith('en'))
      || voices.find(x => x.name.includes('Samantha'))
      || voices.find(x => x.lang.startsWith('en-US'));
    if (v) u.voice = v;
    u.onend = () => r(); u.onerror = () => r();
    speechSynthesis.speak(u);
  });
}

export async function speak(text: string) {
  aborted = false;
  for (const chunk of splitText(text)) {
    if (aborted) break;
    if (await playApi(chunk)) continue;   // ElevenLabs / Edge (best)
    if (aborted) break;
    if (await playGoogle(chunk)) continue; // Google (decent)
    await playBrowser(chunk);              // Browser (last resort)
  }
}

export function stopSpeech() {
  aborted = true; audio.pause(); audio.currentTime = 0; audio.src = '';
  speechSynthesis.cancel();
}
