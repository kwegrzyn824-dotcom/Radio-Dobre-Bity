const playerAudio = document.getElementById('radioPlayer');
const btn = document.getElementById('playPauseBtn');

let playing = false;

// Play/Pause
btn.addEventListener('click', () => {
  if (!playing) {
    playerAudio.play().catch(e => console.log('Play error:', e));
    btn.textContent = "⏸️";
    playing = true;
  } else {
    playerAudio.pause();
    btn.textContent = "▶️";
    playing = false;
  }
});

// VU Meter
const canvas = document.getElementById('vuMeter');
const ctx = canvas.getContext('2d');

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const analyser = audioCtx.createAnalyser();
const source = audioCtx.createMediaElementSource(playerAudio);
source.connect(analyser);
analyser.connect(audioCtx.destination);
analyser.fftSize = 64;

const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);

function drawVU() {
  requestAnimationFrame(drawVU);
  analyser.getByteFrequencyData(dataArray);

  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const barWidth = canvas.width / bufferLength;
  let x = 0;

  for (let i = 0; i < bufferLength; i++) {
    const barHeight = dataArray[i] / 2;
    ctx.fillStyle = `rgb(${barHeight+100},50,255)`;
    ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
    x += barWidth + 1;
  }
}

drawVU();
