/**
 * Web Speech API wrapper for pronunciation playback in French
 * Configured specifically for a clear, crisp, young (~20s) male voice with energetic pitch.
 */

export function getYoungMaleFrenchVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const frVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('fr'));
  if (!frVoices.length) return null;

  // Preferred young male voice names across browsers & operating systems
  const preferredMaleNames = [
    'thomas',
    'nicolas',
    'paul',
    'henri',
    'mathieu',
    'hugo',
    'gilles',
    'homme',
    'male',
    'google français',
    'français'
  ];

  const femaleKeywords = [
    'female',
    'femme',
    'woman',
    'virginie',
    'hortense',
    'celine',
    'amalie',
    'julie',
    'lea',
    'audrey',
    'denise'
  ];

  // Try to find a male French voice
  const maleVoice = frVoices.find((v) => {
    const nameLower = v.name.toLowerCase();
    const isPreferred = preferredMaleNames.some((m) => nameLower.includes(m));
    const isFemale = femaleKeywords.some((f) => nameLower.includes(f));
    return isPreferred && !isFemale;
  });

  if (maleVoice) return maleVoice;

  // Next, try any French voice that isn't explicitly female
  const nonFemaleVoice = frVoices.find((v) => {
    const nameLower = v.name.toLowerCase();
    return !femaleKeywords.some((f) => nameLower.includes(f));
  });

  return nonFemaleVoice || frVoices[0];
}

export function speakText(
  text: string,
  options: {
    lang?: string;
    rate?: number;
    pitch?: number;
    onEnd?: () => void;
    onError?: () => void;
  } = {}
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis is not supported in this browser environment.');
    return;
  }

  try {
    window.speechSynthesis.cancel(); // Stop active speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = options.lang || 'fr-FR';

    // Young 20s male voice tuning: pitch ~1.1 for sharp, clear, crisp tone
    utterance.rate = options.rate ?? 0.98;
    utterance.pitch = options.pitch ?? 1.1;

    const voice = getYoungMaleFrenchVoice();
    if (voice) {
      utterance.voice = voice;
    }

    if (options.onEnd) utterance.onend = options.onEnd;
    if (options.onError) utterance.onerror = options.onError;

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error('Error speaking text:', err);
  }
}

