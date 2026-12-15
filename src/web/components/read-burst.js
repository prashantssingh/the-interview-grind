const pressed = 'scale(1.035, .89)';
const particleCount = 14;
const burstDuration = 360;

function launchParticle(layer, index) {
  const particle = document.createElement('span');
  const size = 5 + Math.random() * 4;
  particle.style.inlineSize = particle.style.blockSize = `${size}px`;
  particle.style.left = `${13 + index * 5.4 + Math.random() * 5}%`;
  layer.append(particle);

  const sideways = (index - (particleCount - 1) / 2) * 31 + (Math.random() - .5) * 62;
  const upward = 290 + ((index * 5) % 7) * 26 + Math.random() * 40;
  const spin = (220 + Math.random() * 440) * (index % 2 ? 1 : -1);
  const angle = Math.random() * 90;
  const duration = index === 4 ? burstDuration : 285 + Math.random() * 75;
  const keyframes = Array.from({ length: 9 }, (_, frame) => {
    const progress = frame / 8;
    const seconds = progress * duration / 1000;
    const x = sideways * seconds * (1 - .25 * progress);
    // Gravity bends the path back down. Each particle fades above its launch point.
    const y = -upward * seconds + 745 * seconds ** 2;
    return {
      transform: `translate(${x}px, ${y}px) rotate(${angle + spin * seconds}deg)`,
      opacity: Math.min(1, (1 - progress) / .56),
    };
  });
  return particle.animate(keyframes, { duration, fill: 'forwards' });
}

export function playReadBurst(button, onBurst, onFinish) {
  const press = button.animate([{ transform: 'none' }, { transform: pressed }], {
    duration: 42, easing: 'ease-out', fill: 'forwards',
  });
  const layer = document.createElement('span');
  layer.className = 'read-burst';
  layer.setAttribute('aria-hidden', 'true');
  let release;
  let particles = [];

  press.onfinish = () => {
    release = button.animate([
      { transform: pressed },
      { transform: 'scale(.99, 1.045)', offset: .46, easing: 'ease-out' },
      { transform: 'none' },
    ], { duration: 132, easing: 'ease-out' });
    press.cancel();
    button.append(layer);
    particles = Array.from({ length: particleCount }, (_, index) => launchParticle(layer, index));
    onBurst?.();
    Promise.all(particles.map((particle) => particle.finished)).then(() => onFinish(), () => {});
  };

  return () => {
    press.cancel();
    release?.cancel();
    for (const particle of particles) particle.cancel();
    layer.remove();
  };
}
