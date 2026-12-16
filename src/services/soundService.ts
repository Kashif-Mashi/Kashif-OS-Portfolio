import { useEffect, useState } from 'react';

const AUDIO_PREF_KEY = 'kashif_os_boot_audio_v1';

type Listener = (enabled: boolean) => void;

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean;
  private listeners = new Set<Listener>();
  private lastClickAt = 0;
  private lastKeyAt = 0;

  constructor() {
    this.enabled = this.readStoredPreference();
  }

  private readStoredPreference(): boolean {
    try {
      return localStorage.getItem(AUDIO_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    try {
      localStorage.setItem(AUDIO_PREF_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
    this.notify();

    if (next) {
      this.ensureContext();
      this.playTone(660, 0.08, 0.028, 'triangle', 0);
      this.playTone(880, 0.09, 0.024, 'triangle', 0.055);
    }
  }

  public toggle(): boolean {
    const next = !this.enabled;
    this.setEnabled(next);
    return next;
  }

  private playTone(
    freqStart: number,
    durationSec: number,
    gainPeak = 0.022,
    type: OscillatorType = 'triangle',
    delaySec = 0,
    freqEnd?: number
  ): void {
    if (!this.enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }

      const start = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, start);
      if (freqEnd !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + durationSec);
      }

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + durationSec + 0.02);
    } catch {
      // Ignore Web Audio blocks or unsupported environments
    }
  }

  public playBootTick(stepIndex: number): void {
    this.playTone(520 + stepIndex * 26, 0.045, 0.016, 'triangle');
  }

  public playBootReady(): void {
    this.playTone(523.25, 0.12, 0.024, 'sine', 0);
    this.playTone(659.25, 0.14, 0.024, 'sine', 0.085);
    this.playTone(783.99, 0.2, 0.026, 'sine', 0.17);
  }

  public playClick(): void {
    const now = performance.now();
    if (now - this.lastClickAt < 75) return;
    this.lastClickAt = now;
    this.playTone(780, 0.028, 0.014, 'triangle', 0, 520);
  }

  public playWindowOpen(): void {
    this.lastClickAt = performance.now();
    this.playTone(390, 0.055, 0.018, 'square', 0, 480);
    this.playTone(585, 0.075, 0.018, 'triangle', 0.045, 680);
  }

  public playWindowClose(): void {
    this.lastClickAt = performance.now();
    this.playTone(500, 0.055, 0.018, 'triangle', 0, 340);
    this.playTone(320, 0.075, 0.016, 'triangle', 0.045, 220);
  }

  public playWindowMinimize(): void {
    this.lastClickAt = performance.now();
    this.playTone(480, 0.08, 0.016, 'triangle', 0, 260);
  }

  public playWindowMaximize(isMaximizing: boolean): void {
    this.lastClickAt = performance.now();
    if (isMaximizing) {
      this.playTone(460, 0.06, 0.016, 'triangle', 0, 690);
    } else {
      this.playTone(640, 0.06, 0.016, 'triangle', 0, 440);
    }
  }

  public playWorkspaceSwitch(): void {
    this.lastClickAt = performance.now();
    this.playTone(540, 0.04, 0.015, 'triangle', 0);
    this.playTone(720, 0.05, 0.015, 'triangle', 0.035);
  }

  public playKeystroke(variant: 'char' | 'enter' | 'backspace' = 'char'): void {
    const now = performance.now();
    if (variant === 'char' && now - this.lastKeyAt < 22) return;
    this.lastKeyAt = now;

    if (variant === 'enter') {
      this.playTone(340, 0.05, 0.02, 'square', 0, 220);
      this.playTone(620, 0.045, 0.014, 'triangle', 0.025);
      return;
    }

    if (variant === 'backspace') {
      this.playTone(300, 0.03, 0.014, 'triangle', 0, 210);
      return;
    }

    // Subtle mechanical pitch jitter so fast typing feels natural
    const jitter = ((Math.random() - 0.5) * 90) | 0;
    this.playTone(880 + jitter, 0.022, 0.011, 'square', 0, 460);
  }
}

export const soundService = new RetroSoundEngine();

export function useSoundEnabled(): [boolean, () => void] {
  const [enabled, setEnabled] = useState<boolean>(() => soundService.isEnabled());

  useEffect(() => {
    return soundService.subscribe(setEnabled);
  }, []);

  const toggle = () => {
    soundService.toggle();
  };

  return [enabled, toggle];
}
