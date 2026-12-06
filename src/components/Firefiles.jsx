const colors = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];

const flies = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  color: colors[i % 4],
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  delay: `-${i * 0.9}s, -${i * 0.37}s`,
  duration: `${9 + (i % 7)}s, ${2 + (i % 5) * 0.5}s`,
}));

function Fireflies() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {flies.map((fly) => (
        <span
          key={fly.id}
          className="firefly"
          style={{
            left: fly.left,
            top: fly.top,
            background: fly.color,
            boxShadow: `0 0 8px 3px ${fly.color}88`,
            animationDelay: fly.delay,
            animationDuration: fly.duration,
          }}
        />
      ))}
    </div>
  );
}

export default Fireflies;