/**
 * Interactive Animated World Map Visualizer
 * Renders glowing trade routes connecting India to major global export hubs.
 */
export function initWorldMap(canvasId = 'worldMapCanvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 420;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const hub = { name: "SHARP EXPORT HUB (INDIA)", x: 70, y: 52 };
  const destinations = [
    { name: "Dubai, UAE", x: 64, y: 48, align: "left", ox: 8, oy: 4 },
    { name: "Riyadh, KSA", x: 61, y: 50, align: "right", ox: -8, oy: 12 },
    { name: "Rotterdam, NL", x: 49, y: 28, align: "left", ox: 8, oy: 4 },
    { name: "London, UK", x: 47, y: 28, align: "right", ox: -8, oy: -8 },
    { name: "New York, USA", x: 24, y: 33, align: "right", ox: -8, oy: 4 },
    { name: "Singapore", x: 78, y: 60, align: "left", ox: 8, oy: 4 },
    { name: "Sydney, AU", x: 90, y: 84, align: "left", ox: 8, oy: 4 }
  ];

  const particles = destinations.map(d => ({
    dest: d,
    progress: Math.random(),
    speed: 0.002 + Math.random() * 0.003
  }));

  let animationFrameId;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const W = canvas.width;
    const H = canvas.height;

    const hubX = (hub.x / 100) * W;
    const hubY = (hub.y / 100) * H;

    // Draw active routes (curved gradients)
    destinations.forEach(d => {
      const dx = (d.x / 100) * W;
      const dy = (d.y / 100) * H;
      const midX = (hubX + dx) / 2;
      const midY = (hubY + dy) / 2 - 40; // curved upward arc

      // Glowing route gradient
      ctx.beginPath();
      ctx.moveTo(hubX, hubY);
      ctx.quadraticCurveTo(midX, midY, dx, dy);
      
      const grad = ctx.createLinearGradient(hubX, hubY, dx, dy);
      grad.addColorStop(0, "rgba(212, 175, 55, 0.65)"); // Gold origin
      grad.addColorStop(0.5, "rgba(212, 175, 55, 0.35)");
      grad.addColorStop(1, "rgba(212, 175, 55, 0.1)");  // Fading
      
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Destination Node Pin
      ctx.beginPath();
      ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#D4AF37";
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#D4AF37";
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Legible Destination Label
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 11px 'Inter', sans-serif";
      ctx.textAlign = d.align;
      ctx.fillText(d.name, dx + d.ox, dy + d.oy);
    });

    // Draw active shipping particles
    particles.forEach(p => {
      p.progress += p.speed;
      if (p.progress > 1) p.progress = 0;

      const dx = (p.dest.x / 100) * W;
      const dy = (p.dest.y / 100) * H;
      const midX = (hubX + dx) / 2;
      const midY = (hubY + dy) / 2 - 40;
      const t = p.progress;

      // Quadratic bezier curve interpolation
      const px = Math.pow(1 - t, 2) * hubX + 2 * (1 - t) * t * midX + Math.pow(t, 2) * dx;
      const py = Math.pow(1 - t, 2) * hubY + 2 * (1 - t) * t * midY + Math.pow(t, 2) * dy;

      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "#D4AF37";
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    });

    // Pulsing Central India Hub (SHARP GLOBAL HUB)
    const time = Date.now() * 0.003;
    const pulseRadius = 8 + Math.sin(time) * 4;

    // Glowing outer halo
    ctx.beginPath();
    ctx.arc(hubX, hubY, pulseRadius + 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(212, 175, 55, 0.22)";
    ctx.fill();

    // Core Ring
    ctx.beginPath();
    ctx.arc(hubX, hubY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#022C22";
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fill();

    // Center point
    ctx.beginPath();
    ctx.arc(hubX, hubY, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#D4AF37";
    ctx.fill();

    // Central Hub label
    ctx.fillStyle = "#D4AF37";
    ctx.font = "bold 12px 'Playfair Display', serif";
    ctx.textAlign = "center";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 4;
    ctx.fillText(hub.name, hubX, hubY - 18);
    ctx.shadowBlur = 0;

    animationFrameId = requestAnimationFrame(draw);
  }

  draw();

  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resizeCanvas);
  };
}
