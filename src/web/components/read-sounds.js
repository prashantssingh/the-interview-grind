let audio;
let breath;

function tone(context, time, from, to, gain, duration) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.frequency.setValueAtTime(from, time);
  oscillator.frequency.exponentialRampToValueAtTime(to, time + duration);
  envelope.gain.setValueAtTime(0, time);
  envelope.gain.linearRampToValueAtTime(gain, time + .006);
  envelope.gain.exponentialRampToValueAtTime(.0001, time + duration);
  oscillator.connect(envelope).connect(context.destination);
  oscillator.start(time);
  oscillator.stop(time + duration);
}

function whoosh(context, time) {
  const duration = .27;
  if (!breath) {
    breath = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
    const samples = breath.getChannelData(0);
    for (let index = 0; index < samples.length; index++) samples[index] = 2 * Math.random() - 1;
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();
  source.buffer = breath;
  filter.type = 'bandpass';
  filter.Q.value = .75;
  filter.frequency.setValueAtTime(1350, time);
  filter.frequency.exponentialRampToValueAtTime(360, time + duration);
  envelope.gain.setValueAtTime(0, time);
  envelope.gain.linearRampToValueAtTime(.024, time + .045);
  envelope.gain.exponentialRampToValueAtTime(.0001, time + duration);
  source.connect(filter).connect(envelope).connect(context.destination);
  source.start(time);
}

export function unlockReadSounds() {
  const AudioContext = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContext) return;

  try {
    audio ??= new AudioContext();
    // Unlock during the click. Visual completion has its own timing.
    if (audio.state !== 'running') audio.resume().catch(() => {});
  } catch {
    return;
  }

  function play(sound) {
    if (audio.state === 'running' && !document.hidden) sound(audio, audio.currentTime);
  }

  return {
    pop: () => play((context, time) => tone(context, time, 365, 145, .048, .07)),
    whoosh: () => play(whoosh),
    chime: () => play((context, time) => {
      tone(context, time, 587, 587, .027, .15);
      tone(context, time + .038, 784, 784, .018, .19);
    }),
  };
}
