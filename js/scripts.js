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

  // Papaya player: loads YouTube only on click, at a gentle volume.
  const play = document.getElementById('play');
  const player = document.getElementById('player');
  const videoId = 'k0ynTKJZirg'; // Brasilian Skies, official Universal Music upload

  play.addEventListener('click', () => {
    const on = play.getAttribute('aria-pressed') !== 'true';
    play.setAttribute('aria-pressed', String(on));
    play.querySelector('.play-icon').textContent = on ? '■' : '▶';
    play.querySelector('.play-label').textContent = on ? 'Stop the papaya song' : 'Play the papaya song';
    wave.classList.toggle('playing', on);
    player.hidden = !on;
    player.innerHTML = '';
    if (!on) return;

    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1`;
    frame.title = 'Brasilian Skies by Masayoshi Takanaka';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.addEventListener('load', () => {
      const setVolume = () => frame.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'setVolume', args: [35] }), '*');
      [0, 500, 1500].forEach((delay) => setTimeout(setVolume, delay));
    });
    player.appendChild(frame);
  });
})();
