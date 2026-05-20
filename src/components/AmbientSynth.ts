/**
 * A highly immersive cinematic analog synth drone generator using Web Audio API.
 * Emulates a luxury blade-runner style sci-fi synthesizer pad.
 */
class CinematicAmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private filter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  public isActive = false;

  private init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    
    // Low pass filter with nice warm resonance
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 180; // warm cutoff
    this.filter.Q.value = 6;            // cinematic resonance

    // LFO to slowly sweep the filter cutoff (breathing atmosphere)
    this.lfo = this.ctx.createOscillator();
    this.lfo.type = "sine";
    this.lfo.frequency.value = 0.08; // extremely slow sweep (12 seconds per cycle)

    this.lfoGain = this.ctx.createGain();
    this.lfoGain.gain.value = 90; // depth of sweep in Hz

    // Master Gain for smooth fades
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);

    // Patch connections
    this.lfo.connect(this.lfoGain);
    if (this.filter) {
      this.lfoGain.connect(this.filter.frequency);
    }
    
    this.masterGain.connect(this.ctx.destination);

    // Start LFO
    this.lfo.start();
  }

  public start() {
    try {
      this.init();
      if (!this.ctx || !this.filter || !this.masterGain) return;

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      // Stop any existing oscillators
      this.stopOscillators();

      const baseFrequencies = [55, 110, 165, 220]; // Deep resonant A chords (A1, A2, E3, A3)
      const now = this.ctx.currentTime;

      baseFrequencies.forEach((freq, index) => {
        if (!this.ctx || !this.filter) return;

        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();

        // Warm sawtooth and triangle sound mix
        osc.type = index % 2 === 0 ? "sawtooth" : "triangle";
        // Slightly detune to create a lush, thick chorus sweep
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((index - 1.5) * 8, now); // detuning in cents

        // Slow individual slow volume sweep
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(index === 0 ? 0.35 : 0.15, now + 4);

        osc.connect(oscGain);
        oscGain.connect(this.filter);
        this.oscillators.push(osc);
        osc.start(now);
      });

      // Connect filter to master output
      this.filter.connect(this.masterGain);

      // Fade in master volume
      this.masterGain.gain.setValueAtTime(0, now);
      this.masterGain.gain.linearRampToValueAtTime(0.8, now + 3);

      this.isActive = true;
    } catch (e) {
      console.warn("Audio Synthesizer initialization failed: ", e);
    }
  }

  public stop() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Smooth fade out prior to stopping
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0, now + 1.5);

    setTimeout(() => {
      this.stopOscillators();
      this.isActive = false;
    }, 1600);
  }

  private stopOscillators() {
    this.oscillators.forEach(osc => {
      try {
        osc.stop();
      } catch (e) {}
    });
    this.oscillators = [];
  }
}

export const ambientSynth = new CinematicAmbientSynth();
export default ambientSynth;
