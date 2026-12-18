// Seeded Voronoi cells for an illustrative cut through the foam. At higher
// porosity each pore fills more of its cell. Zoom keeps the same field center.
function drawSection(canvas, sample, zoom) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  let seed = Math.floor(1000 * sample.diameter) + 312;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const base = ctx.createLinearGradient(0, 0, size * 0.8, size);
  base.addColorStop(0, '#102a35');
  base.addColorStop(0.35, sample.porosity > 0.6 ? '#a29f91' : '#409c9a');
  base.addColorStop(0.8, sample.porosity > 0.6 ? '#696760' : '#145967');
  base.addColorStop(1, '#09212a');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  function bisect(points, dx, dy) {
    const result = [];
    const distance = ([x, y]) => dx * x + dy * y - (dx * dx + dy * dy) / 2;
    let prev = points.at(-1);
    for (const p of points) {
      const a = distance(prev), b = distance(p);
      if ((a > 0) !== (b > 0)) {
        const t = a / (a - b);
        result.push(prev.map((v, i) => v + t * (p[i] - v)));
      }
      if (b <= 0) result.push(p);
      prev = p;
    }
    return result;
  }

  function pore(points, x, y, pitch) {
    ctx.save();
    ctx.translate(x, y);
    const radius = Math.sqrt(sample.porosity) * (0.96 + random() * 0.04);
    ctx.scale(pitch * radius, pitch * radius);
    const edge = new Path2D();
    const last = points.at(-1);
    edge.moveTo((last[0] + points[0][0]) / 2, (last[1] + points[0][1]) / 2);
    points.forEach(([x, y], i) => {
      const [nx, ny] = points[(i + 1) % points.length];
      edge.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
    });
    edge.closePath();
    const inner = ctx.createRadialGradient(-0.08, -0.19, 0, 0, 0, 0.7);
    inner.addColorStop(0, '#0c171f');
    inner.addColorStop(0.57, '#24313a');
    inner.addColorStop(0.85, '#657480');
    inner.addColorStop(1, '#bac2bb');
    ctx.fillStyle = inner;
    ctx.fill(edge);
    const glint = ctx.createLinearGradient(-0.3, -0.3, 0.21, 0.52);
    ['#fff0c3', '#906e49', '#1c3341', '#546a7a', '#ffe3ac'].forEach((color, index) =>
      glint.addColorStop(index / 4, color));
    ctx.strokeStyle = glint;
    ctx.lineWidth = 0.036;
    ctx.stroke(edge);
    ctx.restore();
  }

  if (sample.porosity) {
    // 8 mm field width at the first magnification. Jitter positions before
    // clipping each cell against its neighbors in normalized grid units.
    const spacing = sample.diameter / Math.sqrt(sample.porosity);
    const pitch = size * spacing * zoom / 8;
    const n = Math.ceil(4 / spacing) + 3;
    const grid = Array.from({ length: 2 * n + 1 }, (_, row) =>
      Array.from({ length: 2 * n + 1 }, (_, col) =>
        [col - n + random() * 0.94 - 0.47, row - n + random() * 0.94 - 0.47]));
    for (let i = 2; i < grid.length - 2; i++) {
      for (let j = 2; j < grid.length - 2; j++) {
        const [x, y] = grid[i][j];
        let shape = [[-2, -2], [2, -2], [2, 2], [-2, 2]];
        for (let a = i - 2; a <= i + 2; a++) {
          for (let b = j - 2; b <= j + 2; b++) {
            const [u, v] = grid[a][b];
            shape = bisect(shape, u - x, v - y);
          }
        }
        pore(shape, size / 2 + x * pitch, size / 2 + y * pitch, pitch);
      }
    }
  }

  const surface = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < surface.data.length; i += 4) {
    const grain = (random() - 0.49) * 22 + (random() > 0.998 ? 100 : 0);
    for (let c = 0; c < 3; c++) surface.data[i + c] += grain;
  }
  ctx.putImageData(surface, 0, 0);
  const edge = ctx.createRadialGradient(size / 2, size / 2, size * 0.26, size / 2, size / 2, size / 2);
  edge.addColorStop(0, 'transparent');
  edge.addColorStop(1, '#050d1ae0');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, size, size);
}
