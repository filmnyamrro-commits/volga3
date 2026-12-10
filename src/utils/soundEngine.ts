class SoundEngine {
  private ctx: AudioContext | null = null;
  public soundEnabled = true;
  public catVoiceEnabled = true;
  public speechVoiceEnabled = false;

  private getCtx(): AudioContext | null {
    if (!this.soundEnabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(620, 0.075, 'sine', 0.11, 0, 880);
  }

  playChatPop() {
    this.playTone(740, 0.06, 'sine', 0.075, 0, 980);
    this.playTone(980, 0.08, 'sine', 0.065, 0.045, 1180);
  }

  playDiceTick(step = 0) {
    const base = 320 + (step % 4) * 55;
    this.playTone(base, 0.045, 'triangle', 0.09, 0, base * 0.72);
  }

  playDiceLand() {
    this.playTone(440, 0.09, 'triangle', 0.14, 0, 660);
    this.playTone(660, 0.12, 'sine', 0.12, 0.06, 880);
  }

  playStepHop(stepIdx = 0) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77];
    const freq = scale[stepIdx % scale.length];
    this.playTone(freq, 0.09, 'sine', 0.11, 0, freq * 1.18);
  }

  playBoost() {
    this.playTone(400, 0.12, 'triangle', 0.12, 0, 720);
    this.playTone(540, 0.14, 'triangle', 0.12, 0.08, 980);
    this.playTone(760, 0.18, 'sine', 0.13, 0.16, 1240);
  }

  playSpill() {
    this.playTone(540, 0.14, 'sine', 0.13, 0, 320);
    this.playTone(360, 0.2, 'triangle', 0.12, 0.11, 180);
  }

  playCorrect() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.16, 'triangle', 0.13, idx * 0.075);
    });
  }

  playWrong() {
    this.playTone(330, 0.16, 'sawtooth', 0.07, 0, 260);
    this.playTone(250, 0.24, 'triangle', 0.1, 0.14, 175);
  }

  playMystery() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.15, 'sine', 0.11, idx * 0.06);
    });
  }

  playSkinUnlock() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.22, 'triangle', 0.13, idx * 0.08);
    });
  }

  playSecretUnlock() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98, 2093.0];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.26, 'triangle', 0.13, idx * 0.07);
      this.playTone(n * 0.5, 0.24, 'sine', 0.07, idx * 0.07);
    });
  }

  playJailAlarm() {
    this.playTone(680, 0.14, 'triangle', 0.13, 0, 520);
    this.playTone(520, 0.14, 'triangle', 0.13, 0.15, 680);
    this.playTone(680, 0.14, 'triangle', 0.13, 0.3, 420);
    this.playTone(190, 0.2, 'sine', 0.14, 0.44, 140);
  }

  playJailBreak() {
    const notes = [440, 554.37, 659.25, 880, 1174.66];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.15, 'triangle', 0.12, idx * 0.065);
    });
  }

  playCardDraw() {
    const notes = [523.25, 659.25, 987.77];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.11, 'sine', 0.11, idx * 0.055, n * 1.12);
    });
  }

  playCardSabotage() {
    this.playTone(620, 0.11, 'sawtooth', 0.08, 0, 380);
    this.playTone(460, 0.16, 'triangle', 0.12, 0.09, 210);
  }

  playCardSwap() {
    this.playTone(440, 0.1, 'sine', 0.11, 0, 740);
    this.playTone(740, 0.1, 'sine', 0.11, 0.09, 480);
    this.playTone(587.33, 0.14, 'triangle', 0.12, 0.18, 987.77);
  }

  playVictory() {
    const melody = [
      { f: 523.25, t: 0, d: 0.14 },
      { f: 659.25, t: 0.13, d: 0.14 },
      { f: 783.99, t: 0.26, d: 0.14 },
      { f: 1046.5, t: 0.4, d: 0.28 },
      { f: 783.99, t: 0.65, d: 0.13 },
      { f: 1046.5, t: 0.78, d: 0.42 },
    ];
    melody.forEach((m) => {
      this.playTone(m.f, m.d, 'triangle', 0.14, m.t);
      this.playTone(m.f * 0.5, m.d, 'sine', 0.08, m.t);
    });
  }

  playCatMeow(mood: 'happy' | 'oops' | 'curious' = 'curious', line?: string) {
    if (!this.soundEnabled) return;
    if (this.catVoiceEnabled) {
      const ctx = this.getCtx();
      if (ctx) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1150, now);
        filter.Q.setValueAtTime(2.2, now);

        if (mood === 'happy') {
          osc.frequency.setValueAtTime(580, now);
          osc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
          osc.frequency.exponentialRampToValueAtTime(740, now + 0.26);
        } else if (mood === 'oops') {
          osc.frequency.setValueAtTime(640, now);
          osc.frequency.exponentialRampToValueAtTime(360, now + 0.28);
        } else {
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(790, now + 0.11);
          osc.frequency.exponentialRampToValueAtTime(590, now + 0.24);
        }

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.3);
      }
    }

    if (this.speechVoiceEnabled && line && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(line);
        utter.rate = 1.1;
        utter.pitch = 1.35;
        utter.volume = 0.7;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore speech synthesis failures on restricted browsers
      }
    }
  }
}

export const soundEngine = new SoundEngine();
