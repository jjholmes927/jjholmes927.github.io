// Waveform timeline: bars from 2018 to now, played up to the open track.
(() => {
  const wave = document.getElementById('wave');
  if (!wave) return;

  const start = 2018.5;
  const end = 2026.95;
  const count = 96;
  const bars = Array.from({ length: count }, (_, i) => {
    const bar = document.createElement('span');
    const height = 20 + Math.abs(Math.sin(i * 1.7) * 55 + Math.sin(i * 0.43) * 25);
    bar.style.height = `${Math.min(100, height)}%`;
    wave.appendChild(bar);
    return bar;
  });

  const playTo = (year) => {
    const position = (year - start) / (end - start);
    bars.forEach((bar, i) => {
      bar.classList.toggle('played', i / (count - 1) <= position);
    });
  };

  const tracks = document.querySelectorAll('.tracks .track');
  tracks.forEach((track) => {
    track.addEventListener('toggle', () => {
      if (track.open) playTo(Number(track.dataset.year));
    });
  });

  playTo(end);
})();
