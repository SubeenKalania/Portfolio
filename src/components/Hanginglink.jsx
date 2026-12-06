import { useState, useRef, useEffect } from "react";

const GRAVITY = 2600; // pull strength, shorter strings swing faster
const DRAG = 1.5; // how quickly the swing dies down
const KICK = 0.03; // how hard the cursor pushes

function HangingLink({ link }) {
  const [angle, setAngle] = useState(0); // degrees, shown on screen
  const theta = useRef(0); // true angle in radians
  const omega = useRef(0); // speed in radians per second

  useEffect(() => {
    let frameId;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;

      const pull = -(GRAVITY / link.length) * Math.sin(theta.current);
      const slow = -DRAG * omega.current;

      omega.current += (pull + slow) * dt;
      theta.current += omega.current * dt;

      if (Math.abs(theta.current) < 0.0005 && Math.abs(omega.current) < 0.0005) {
        theta.current = 0;
        omega.current = 0;
      }

      setAngle((theta.current * 180) / Math.PI);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [link.length]);

  return (
    <a
      className="flex flex-col items-center text-4xl relative group origin-top"
      style={{ transform: `rotate(${angle}deg)` }}
      href={link.href}
      aria-label={link.name}
      onMouseMove={(event) => {
        omega.current += event.movementX * KICK;
      }}
    >
      <span style={{ height: link.length }} className="w-px bg-lavender/60"></span>
      <link.icon
        style={{
          filter: `drop-shadow(0 0 4px ${link.color}) drop-shadow(0 0 10px ${link.color}) drop-shadow(0 0 18px ${link.color})`,
        }}
      />
      <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition pointer-events-none">
        {link.name}
      </span>
    </a>
  );
}

export default HangingLink;