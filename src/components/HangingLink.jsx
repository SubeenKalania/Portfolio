import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router";

const GRAVITY = 2600;
const DRAG = 0.95;
const MAX_ANGLE = 0.5; // radians, about 29 degrees
const MAX_BEND = 24; // pixels

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function HangingLink({ link, index }) {
  const [angle, setAngle] = useState(0);
  const [bend, setBend] = useState(0);
  const sim = useRef({
    angle: 0, speed: 0, kick: 0, bend: 0, flex: 0, x: null, then: null, frame: null,
  });
  const { pathname } = useLocation();

  const isInternal = Boolean(link.to);
  const isActive = isInternal && pathname === link.to;
  const Tag = isInternal ? Link : "a";
  const reach = link.length + 26; // string plus half the icon
  const glow = isActive ? "#FF72C6" : link.color;

  let linkProps = { href: link.href };
  if (isInternal) {
    linkProps = { to: link.to };
  } else if (link.href.startsWith("http")) {
    linkProps = { href: link.href, target: "_blank", rel: "noreferrer" };
  }

  const step = (now) => {
    const s = sim.current;
    const dt = s.then ? Math.min((now - s.then) / 1000, 0.032) : 0.016;
    s.then = now;

    const push = s.kick * Math.min(1, dt * 14);
    s.kick -= push;
    s.speed += push - ((GRAVITY / reach) * Math.sin(s.angle) + DRAG * s.speed) * dt;
    s.angle = clamp(s.angle + s.speed * dt, -MAX_ANGLE, MAX_ANGLE);
    s.flex += ((s.speed * link.length * 0.13 - s.bend) * 160 - s.flex * 7) * dt;
    s.bend = clamp(s.bend + s.flex * dt, -MAX_BEND, MAX_BEND);

    const moving =
      Math.abs(s.angle) > 0.002 || Math.abs(s.speed) > 0.02 ||
      Math.abs(s.bend) > 0.2 || Math.abs(s.kick) > 0.02;

    if (!moving) {
      s.angle = 0; s.speed = 0; s.bend = 0; s.flex = 0; s.kick = 0;
    }

    setAngle(s.angle);
    setBend(s.bend);
    s.frame = moving ? requestAnimationFrame(step) : null;
  };

  const handleMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = sim.current;
    const moved = s.x === null || Math.abs(event.clientX - s.x) > 80 ? 6 : event.clientX - s.x;
    s.x = event.clientX;
    s.kick = clamp(s.kick - (moved * 30) / reach, -3, 3);
    if (!s.frame) {
      s.then = null;
      s.frame = requestAnimationFrame(step);
    }
  };

  useEffect(() => {
    const s = sim.current;
    return () => cancelAnimationFrame(s.frame);
  }, []);

  const tipBase =
    "absolute top-full mt-[10px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-pink px-[10px] py-[6px] font-mono text-[13px] tracking-[0.08em] pointer-events-none transition duration-200 z-10 shadow-[0_0_14px_#783AFF]";
  const tipIdle =
    "bg-[#12121A] text-paper opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0";
  const tipActive = "bg-pink text-ink font-bold opacity-100";

  return (
    <Tag
      {...linkProps}
      aria-label={link.name}
      aria-current={isActive ? "page" : undefined}
      className="breeze flex flex-col items-center text-4xl relative group origin-top"
      style={{
        transform: `rotate(${angle}rad)`,
        "--breeze-time": index % 2 === 1 ? "7s" : "5.5s",
        "--breeze-delay": index % 2 === 1 ? "-3s" : "0s",
      }}
      onMouseMove={handleMove}
    >
      <svg width="40" height={link.length} className="overflow-visible">
        <path
          d={`M 20 0 Q ${20 + bend} ${link.length * 0.55} 20 ${link.length}`}
          fill="none"
          stroke="#D9CAFF"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
      </svg>
            <span
        className={`relative flex h-14 w-14 items-center justify-center ${
          isActive ? "text-pink" : ""
        }`}
      >
        {isActive && (
          <span className="here absolute inset-0 rounded-full border-2 border-pink shadow-[0_0_14px_#FF72C6,inset_0_0_10px_#FF72C6]" />
        )}
        <link.icon
          className="icon-glow h-8 w-8"
          style={{ "--glow": glow }}
        />
      </span>
      <span className={`${tipBase} ${isActive ? tipActive : tipIdle}`}>{link.name}</span>
    </Tag>
  );
}

export default HangingLink;