// Turns lines into evenly spaced points along them.
// lines: array of lines, each line is an array of [x, y] points.
// count: how many points to return.
export function dotPoints(lines, count) {
  const segments = [];
  lines.forEach((line) => {
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1];
      const b = line[i];
      segments.push({ a, b, length: Math.hypot(b[0] - a[0], b[1] - a[1]) });
    }
  });

  let total = 0;
  segments.forEach((segment) => {
    total += segment.length;
  });

  const points = [];
  for (let k = 0; k < count; k++) {
    let distance = ((k + 0.5) / count) * total;
    let i = 0;
    while (i < segments.length - 1 && distance > segments[i].length) {
      distance -= segments[i].length;
      i++;
    }
    const segment = segments[i];
    const t = distance / segment.length;
    points.push([
      segment.a[0] + (segment.b[0] - segment.a[0]) * t,
      segment.a[1] + (segment.b[1] - segment.a[1]) * t,
    ]);
  }
  return points;
}
