import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router";

const GRAVITY = 2600; // pull strength, shorter strings swing faster
const DRAG = 1.5; // how quickly a swing dies down
const KICK = 0.03; // how hard the cursor pushes
const WIND = 1.2; // strength of the gentle breeze
const BEND = 8; // how much the string curves per unit of speed
const MAX_BEND = 16; // the most the string may curve, in pixels

function Hanginglink({ link }) {
  const [angle, setAngle] = useState(0);
  const [bend, setBend] = useState(0);
  const theta = useRef(0);
  const omega = useRef(0);
  const { pathname } = useLocation();

  const isInternal = Boolean(link.to);
  const isActive = isInternal && pathname === link.to;
  const Tag = isInternal ? Link : "a";

  let linkProps = { href: link.href };
  if (isInternal) {
    linkProps = { to: link.to };
  } else if (link.href.startsWith("http")) {
    linkProps = { href: link.href, target: "_blank", rel: "noreferrer" };
  }

  useEffect(() => {
    let frameId;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;

      const pull = -(GRAVITY / link.length) * Math.sin(theta.current);
      const slow = -DRAG * omega.current;
      const breeze = WIND * Math.sin((now / 1000) * 0.9 + link.length);

      omega.current += (pull + slow + breeze) * dt;
      theta.current += omega.current * dt;

      setAngle((theta.current * 180) / Math.PI);
      setBend(Math.max(-MAX_BEND, Math.min(MAX_BEND, omega.current * BEND)));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [link.length]);

  return (
    <Tag
      {...linkProps}
      aria-label={link.name}
      aria-current={isActive ? "page" : undefined}
      className="flex flex-col items-center text-4xl relative group origin-top"
      style={{ transform: `rotate(${angle}deg)` }}
      onMouseMove={(event) => {
        omega.current -= event.movementX * KICK;
      }}
    >
      <svg width="40" height={link.length} className="overflow-visible">
        <path
          d={`M 20 0 Q ${20 + bend} ${link.length / 2} 20 ${link.length}`}
          fill="none"
          stroke="#D9CAFF"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
      </svg>
      <span
        className={`rounded-full p-2 ${isActive ? "ring-2 ring-pink animate-pulse" : ""}`}
      >
        <link.icon
          style={{
            filter: `drop-shadow(0 0 4px ${link.color}) drop-shadow(0 0 10px ${link.color}) drop-shadow(0 0 18px ${link.color})`,
          }}
        />
      </span>
      <span
        className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs transition pointer-events-none ${
          isActive
            ? "opacity-100 text-pink"
            : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        }`}
      >
        {link.name}
      </span>
    </Tag>
  );
}

export default Hanginglink;