import { useState, useRef, useEffect } from "react";

const colors = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];

function Trail() {
  const [sparks, setSparks] = useState([]);
  const count = useRef(0);
  const lastTime = useRef(0);

  useEffect(() => {
    const handleMove = (event) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const now = Date.now();
      if (now - lastTime.current < 45) return;
      lastTime.current = now;

      const id = count.current;
      count.current += 1;
      const spark = { id, x: event.clientX, y: event.clientY, color: colors[id % 4] };
      setSparks((current) => [...current, spark]);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div aria-hidden="true">
      {sparks.map((spark) => (
        <span
          key={spark.id}
          className="spark-trail"
          style={{
            left: spark.x,
            top: spark.y,
            background: spark.color,
            boxShadow: `0 0 10px 3px ${spark.color}`,
          }}
          onAnimationEnd={() =>
            setSparks((current) => current.filter((item) => item.id !== spark.id))
          }
        />
      ))}
    </div>
  );
}

export default Trail;