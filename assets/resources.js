(() => {
  const goldenCanvas = document.getElementById('golden-preview');
  if (goldenCanvas) {
    const ctx = goldenCanvas.getContext('2d');
    const {width: w, height: h} = goldenCanvas;
    ctx.fillStyle = '#0b132b';
    ctx.fillRect(0, 0, w, h);
    const angle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < 1024; i++) {
      const radius = Math.sqrt(i / 1023) * (h * .45);
      const theta = angle * i;
      ctx.fillStyle = 'hsl(' + (195 + i / 1023 * 130) + ' 90% 72%)';
      ctx.beginPath();
      ctx.arc(w / 2 + radius * Math.cos(theta), h / 2 + radius * Math.sin(theta), 1.8, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  const pattern = document.getElementById('pattern-preview');
  const input = document.getElementById('pattern-divisor');
  if (!pattern || !input) return;
  const ctx = pattern.getContext('2d');
  const draw = () => {
    const divisor = Number(input.value);
    document.getElementById('pattern-value').value = divisor;
    const cell = 14;
    ctx.fillStyle = '#0b132b';
    ctx.fillRect(0, 0, pattern.width, pattern.height);
    for (let row = 0; row < Math.ceil(pattern.height / cell); row++) {
      for (let col = 0; col < Math.ceil(pattern.width / cell); col++) {
        const value = (row * col) % divisor;
        ctx.fillStyle = value === 0 ? '#172448' : 'hsl(' + (190 + value / divisor * 150) + ' 80% 66%)';
        ctx.fillRect(col * cell, row * cell, cell - 2, cell - 2);
      }
    }
  };
  input.addEventListener('input', draw);
  draw();
})();
