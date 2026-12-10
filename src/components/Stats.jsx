import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 3, prefix: "", suffix: "+", label: "years building full stack and XR products", color: "#FF72C6" },
  { value: 1.2, decimals: 1, prefix: "", suffix: "M+", label: "installs on Road Ready VR, a Meta Quest game I helped ship", color: "#783AFF" },
  { value: 45, prefix: "#", suffix: "", label: "Road Ready VR on VRDB's Most Popular VR Apps", color: "#4263FF" },
];

const prefersCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function CountUp({ value, decimals = 0, prefix = "", suffix = "", start }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (prefersCalm()) {
      setShown(value);
      return;
    }

    const duration = 1800;
    const begin = performance.now();
    let frame;

    const tick = (now) => {
      const t = Math.min((now - begin) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return (
    <>
      {prefix}
      {shown.toFixed(decimals)}
      {suffix}
    </>
  );
}

function Stats({ delay = 0 }) {
  const ref = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setStart(true);
      return;
    }

    let timer;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          timer = setTimeout(() => setStart(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  return (
    <dl
      ref={ref}
      className="rise stats m-0"
      style={{ animationDelay: `${delay / 1000}s` }}
    >
      {stats.map((item) => (
        <div key={item.label} className="stat" style={{ "--k": item.color }}>
          <dt className="stat-num">
            <CountUp {...item} start={start} />
          </dt>
          <dd className="stat-label m-0">{item.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export default Stats;
