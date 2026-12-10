import { useEffect, useRef, useState } from "react";
import { stars, filters } from "../data/constellation";

const colors = ["#FF72C6", "#783AFF", "#4263FF"];
const camera = 3;

const prefersCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fibonacci sphere: spreads n points evenly over a ball.
const sphere = (i, total) => {
  const y = 1 - ((i + 0.5) / total) * 2;
  const ring = Math.sqrt(1 - y * y);
  const turn = i * 2.39996;
  return [Math.cos(turn) * ring, y, Math.sin(turn) * ring];
};

// Turn the ball by yaw (left/right) and pitch (up/down), then add perspective.
const project = (point, yaw, pitch) => {
  const x = point[0] * Math.cos(yaw) + point[2] * Math.sin(yaw);
  const depth = -point[0] * Math.sin(yaw) + point[2] * Math.cos(yaw);
  const y = point[1] * Math.cos(pitch) - depth * Math.sin(pitch);
  const z = point[1] * Math.sin(pitch) + depth * Math.cos(pitch);
  const size = camera / (camera - z);
  return { left: 50 + x * size * 32, top: 50 + y * size * 32, size, z };
};

const points = stars.map((item, i) => sphere(i, stars.length));
const dustPoints = Array.from({ length: 36 }, (item, i) =>
  sphere(i, 36).map((n) => n * 1.18)
);

function Constellation() {
  const [filter, setFilter] = useState("All");
  const [list, setList] = useState(false);
  const [open, setOpen] = useState(0);
  const [card, setCard] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rolls, setRolls] = useState(0);
  const [, setTick] = useState(0);

  const live = useRef({
    yaw: 0.4,
    pitch: -0.25,
    steer: null,
    held: null,
    moved: false,
    onStar: false,
    before: 0,
  });
  const flags = useRef({ paused: false, card: false, list: false });
  flags.current = { paused, card, list };

  useEffect(() => {
    if (prefersCalm()) return;
    let frame;

    const spin = (now) => {
      const s = live.current;
      const f = flags.current;
      const dt = s.before ? Math.min((now - s.before) / 1000, 0.05) : 0;
      s.before = now;

      if (!f.paused && !s.held && !s.onStar && !f.card && !f.list) {
        if (s.steer) {
          const pull = (n) => (Math.abs(n) < 0.12 ? 0 : n - Math.sign(n) * 0.12);
          s.yaw += pull(s.steer.x) * 4 * dt;
          s.pitch = Math.max(-1.3, Math.min(1.3, s.pitch + pull(s.steer.y) * 2.5 * dt));
        } else {
          s.yaw += dt * 0.18;
        }
        setTick((n) => n + 1);
      }
      frame = requestAnimationFrame(spin);
    };

    frame = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(frame);
  }, []);

  const s = live.current;
  const spots = points.map((point) => project(point, s.yaw, s.pitch));

  let web = "";
  points.forEach((a, i) => {
    points
      .map((b, j) => ({ j, gap: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) }))
      .filter((n) => n.j !== i)
      .sort((m, n) => m.gap - n.gap)
      .slice(0, 2)
      .forEach((n) => {
        web += `M${spots[i].left.toFixed(2)} ${spots[i].top.toFixed(2)}L${spots[n.j].left.toFixed(2)} ${spots[n.j].top.toFixed(2)}`;
      });
  });

  const faceStar = (point) => {
    s.yaw = Math.atan2(-point[0], point[2]);
    s.pitch = Math.max(-1.3, Math.min(1.3, Math.atan2(point[1], Math.hypot(point[0], point[2]))));
    s.steer = null;
  };

  const pickStar = (i) => {
    if (s.moved) return;
    faceStar(points[i]);
    setRolls((n) => n + 1);
    setOpen(i);
    setCard(true);
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse") {
      s.moved = false;
      return;
    }
    s.held = { x: event.clientX, y: event.clientY };
    s.moved = false;
  };

  const onPointerMove = (event) => {
    if (event.pointerType === "mouse") {
      if (prefersCalm()) return;
      const box = event.currentTarget.getBoundingClientRect();
      s.steer = {
        x: (event.clientX - box.left) / box.width - 0.5,
        y: (event.clientY - box.top) / box.height - 0.5,
      };
      return;
    }
    if (!s.held) return;
    const dx = event.clientX - s.held.x;
    const dy = event.clientY - s.held.y;
    if (Math.abs(dx) + Math.abs(dy) < 3) return;
    s.moved = true;
    s.yaw += dx * 0.008;
    s.pitch = Math.max(-1.3, Math.min(1.3, s.pitch + dy * 0.008));
    s.held = { x: event.clientX, y: event.clientY };
    setTick((n) => n + 1);
  };

  const onPointerUp = () => {
    s.held = null;
    setTimeout(() => {
      s.moved = false;
    }, 0);
  };

  const onPointerLeave = () => {
    s.steer = null;
    s.held = null;
    s.onStar = false;
  };

  const matches = (item) =>
    filter === "All" ||
    item.kind === filter ||
    (filter === "XR" && item.name.endsWith("VR"));

  const current = stars[open];
  const rows = stars.filter(matches);

  return (
    <section className="relative flex flex-col gap-5">
      <h2 className="m-0 text-[34px] font-normal text-pink [text-shadow:0_0_20px_#783AFF]">
        The constellation
      </h2>
      <p className="m-0 text-[17px] text-lavender">
        Move your cursor to turn the sky, or swipe on a phone. Click a star to bring it forward.
      </p>

      <div className="flex flex-wrap gap-[10px]">
        {filters.map((label) => (
          <button
            key={label}
            type="button"
            className="cn-chip"
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          className="cn-chip"
          aria-pressed={list}
          onClick={() => setList((value) => !value)}
        >
          List view
        </button>
      </div>

      {!list && (
        <>
          <div
            className="cn-sky"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerLeave}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d={web} />
            </svg>

            {dustPoints.map((point, i) => {
              const p = project(point, s.yaw, s.pitch);
              return (
                <span
                  key={i}
                  className="cn-dust"
                  aria-hidden="true"
                  style={{
                    left: `${p.left.toFixed(2)}%`,
                    top: `${p.top.toFixed(2)}%`,
                    opacity: (0.08 + (p.z + 1.2) * 0.2).toFixed(2),
                  }}
                />
              );
            })}

            {stars.map((item, i) => {
              const p = spots[i];
              const near = (p.z + 1) / 2;
              const match = matches(item);
              return (
                <button
                  key={item.name}
                  type="button"
                  className={`cn-star${match ? (filter === "All" ? "" : " lit") : " dim"}${open === i && card ? " open" : ""}`}
                  aria-label={item.name}
                  style={{
                    left: `${p.left.toFixed(2)}%`,
                    top: `${p.top.toFixed(2)}%`,
                    transform: `scale(${p.size.toFixed(3)})`,
                    opacity: ((0.35 + near * 0.65) * (match ? 1 : 0.2)).toFixed(2),
                    zIndex: Math.round(near * 100),
                    "--c": colors[i % 3],
                  }}
                  onClick={() => pickStar(i)}
                  onMouseEnter={() => {
                    s.onStar = true;
                  }}
                  onMouseLeave={() => {
                    s.onStar = false;
                  }}
                >
                  <i />
                  <b>{item.name}</b>
                </button>
              );
            })}

            {card && (
              <div
                key={rolls}
                className={`cn-front cn-roll${rolls % 2}`}
                role="dialog"
                aria-label={current.name}
                onPointerMove={(event) => {
                  event.stopPropagation();
                  s.steer = null;
                }}
              >
                <h3 className="m-0 [overflow-wrap:anywhere]">{current.name}</h3>
                <p className="m-0 leading-relaxed text-lavender">{current.text}</p>
                {current.href && (
                  <a href={current.href} target="_blank" rel="noreferrer">
                    Open repository
                  </a>
                )}
                <button
                  type="button"
                  className="cn-chip"
                  onClick={() => {
                    s.onStar = false;
                    setCard(false);
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="cn-chip self-center"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? "Resume spin" : "Pause spin"}
          </button>
        </>
      )}

      {list && (
        <ul className="m-0 flex list-none flex-col p-0">
          {rows.map((row) => (
            <li
              key={row.name}
              className="flex flex-wrap justify-between gap-x-5 gap-y-2 border-b border-violet px-1 py-[14px]"
            >
              <strong>{row.name}</strong>
              <span className="text-lavender">{row.text}</span>
              {row.href && (
                <a href={row.href} target="_blank" rel="noreferrer">
                  Open repository
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Constellation;
