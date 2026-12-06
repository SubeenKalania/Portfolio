import { useEffect, useRef } from "react";

const colors = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];
const reach = 240;

const flies = Array.from({ length: 28 }, (_, i) => {
  const depth = ((i * 53 + 17) % 100) / 100;
  return {
    left: (i * 37 + 11) % 100,
    top: (i * 61 + 7) % 100,
    color: colors[i % 4],
    depth,
    size: 3 + depth * 8,
    blur: depth > 0.75 ? (depth - 0.75) * 8 : 0,
    bright: 0.7 + depth * 0.6,
  };
});

const filterFor = (fly, boost) =>
  `brightness(${fly.bright + boost}) blur(${fly.blur}px)`;

function Fireflies() {
  const dots = useRef([]);
  const lantern = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let idle;

    const reset = () => {
      dots.current.forEach((dot, i) => {
        dot.style.marginLeft = "0px";
        dot.style.marginTop = "0px";
        dot.style.scale = "1";
        dot.style.transform = "translate(0px, 0px)";
        dot.style.filter = filterFor(flies[i], 0);
        dot.classList.remove("lit");
      });
      lantern.current.style.opacity = "0";
    };

    const handleMove = (event) => {
      lantern.current.style.left = `${event.clientX}px`;
      lantern.current.style.top = `${event.clientY}px`;
      lantern.current.style.opacity = "1";

      const sideways = event.clientX / window.innerWidth - 0.5;
      const upDown = event.clientY / window.innerHeight - 0.5;

      dots.current.forEach((dot, i) => {
        const fly = flies[i];
        const homeX = (fly.left / 100) * window.innerWidth;
        const homeY = (fly.top / 100) * window.innerHeight;
        const dx = event.clientX - homeX;
        const dy = event.clientY - homeY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const near = distance < reach ? 1 - distance / reach : 0;

        dot.style.marginLeft = `${dx * near * 0.5}px`;
        dot.style.marginTop = `${dy * near * 0.5}px`;
        dot.style.scale = `${1 + near * 1.6}`;
        dot.style.transform = `translate(${-sideways * fly.depth * 80}px, ${-upDown * fly.depth * 80}px)`;
        dot.style.filter = filterFor(fly, near * 1.5);
        dot.classList.toggle("lit", near > 0.15);
      });

      clearTimeout(idle);
      idle = setTimeout(reset, 1800);
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      clearTimeout(idle);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {flies.map((fly, i) => (
        <span
          key={i}
          ref={(el) => (dots.current[i] = el)}
          className="firefly"
          style={{
            left: `${fly.left}%`,
            top: `${fly.top}%`,
            width: `${fly.size}px`,
            height: `${fly.size}px`,
            zIndex: Math.round(fly.depth * 10),
            "--amp": 0.5 + fly.depth * 1.5,
            background: fly.color,
            boxShadow: `0 0 ${4 + fly.depth * 10}px ${1 + fly.depth * 3}px ${fly.color}88`,
            filter: filterFor(fly, 0),
            animationDelay: `-${i * 0.9}s, -${i * 0.37}s`,
            animationDuration: `${22 - fly.depth * 14}s, ${2 + (i % 5) * 0.5}s`,
          }}
        />
      ))}
      <div ref={lantern} className="lantern" />
    </div>
  );
}

export default Fireflies;