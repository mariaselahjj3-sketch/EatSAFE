const MUTE_KEY = 'eatsafe_muted'

// Female voice name hints (checked case-insensitively)
const FEMALE_HINTS = [
  'female', 'woman', 'samantha', 'victoria', 'karen', 'moira', 'fiona',
  'google uk english female', 'microsoft zira', 'tessa', 'veena',
  'allison', 'ava', 'susan', 'kathy',
]

// Male voice name hints
const MALE_HINTS = [
  'male', 'man', 'daniel', 'david', 'alex', 'tom', 'fred',
  'google uk english male', 'microsoft david', 'jorge', 'diego',
  'albert', 'junior', 'bruce',
]

function pickVoice(hints: string[]): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null
  for (const hint of hints) {
    const match = voices.find(v => v.name.toLowerCase().includes(hint))
    if (match) return match
  }
  return voices[0] ?? null
}

function speak(
  text: string,
  hints: string[],
  pitch: number,
  rate: number,
  onEnd?: () => void,
): void {
  if (!isSupported() || isMuted()) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.pitch = pitch
  utterance.rate = rate
  utterance.volume = 1
  const voice = pickVoice(hints)
  if (voice) utterance.voice = voice
  if (onEnd) utterance.onend = onEnd
  window.speechSynthesis.speak(utterance)
}

export function speakAsFairy(text: string, onEnd?: () => void): void {
  speak(text, FEMALE_HINTS, 1.4, 0.95, onEnd)
}

export function speakAsPixie(text: string, onEnd?: () => void): void {
  speak(text, MALE_HINTS, 0.6, 0.85, onEnd)
}

export function stop(): void {
  if (isSupported()) window.speechSynthesis.cancel()
}

export function isMuted(): boolean {
  return localStorage.getItem(MUTE_KEY) === 'true'
}

export function setMuted(muted: boolean): void {
  localStorage.setItem(MUTE_KEY, String(muted))
  if (muted) stop()
}

export function isSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/** Call once early so the browser loads the voice list asynchronously. */
export function initVoices(): void {
  if (!isSupported()) return
  // Trigger voice loading; browsers fire onvoiceschanged when ready
  window.speechSynthesis.getVoices()
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices() // ensure list is populated
  }
}
