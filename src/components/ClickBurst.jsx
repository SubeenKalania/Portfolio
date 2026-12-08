import { useState, useEffect, useRef } from "react";

const sparkColors = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];

const sparks = Array.from({ length: 14 }, (item, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const radius = 50 + (i % 3) * 14;
  return {
    dx: Math.cos(angle) * radius,
    dy: Math.sin(angle) * radius,
    color: sparkColors[i % 4],
  };
});

function ClickBurst() {
  const [bursts, setBursts] = useState([]);
  const nextId = useRef(0);
  const timers = useRef([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pop = (x, y) => {
      const id = nextId.current++;
      setBursts((current) => [...current, { id, x, y }]);
      timers.current.push(
        setTimeout(() => {
          setBursts((current) => current.filter((burst) => burst.id !== id));
        }, 900)
      );
    };

    const handlePointer = (event) => {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest("button, a")) return;
      pop(event.clientX, event.clientY);
    };

    const handleKeyboardClick = (event) => {
      if (event.detail !== 0) return;
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest("button, a");
      if (!element) return;
      const box = element.getBoundingClientRect();
      pop(box.left + box.width / 2, box.top + box.height / 2);
    };

    document.addEventListener("pointerdown", handlePointer, true);
    document.addEventListener("click", handleKeyboardClick, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointer, true);
      document.removeEventListener("click", handleKeyboardClick, true);
      timers.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return bursts.map((burst) =>
    sparks.map((spark, i) => (
      <span
        key={`${burst.id}-${i}`}
        aria-hidden="true"
        className="burst-spark"
        style={{
          left: burst.x,
          top: burst.y,
          "--dx": `${spark.dx}px`,
          "--dy": `${spark.dy}px`,
          background: spark.color,
          boxShadow: `0 0 10px 3px ${spark.color}`,
        }}
      />
    ))
  );
}

export default ClickBurst;
