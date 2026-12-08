import { useState, useRef, useEffect } from "react";

const rideData = [
  {
    label: "FRONTEND",
    color: "#FF72C6",
    items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Unity UI"],
  },
  {
    label: "BACKEND",
    color: "#783AFF",
    items: ["Node.js", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB", "SQL"],
  },
  {
    label: "AI / APIS",
    color: "#4263FF",
    items: ["OpenAI API", "Hugging Face API", "Prompt Engineering", "AI workflow integration"],
  },
  {
    label: "LANGUAGES",
    color: "#D9CAFF",
    items: ["Python", "TypeScript", "C#", "JavaScript", "Java", "C++"],
  },
  {
    label: "GAME / XR",
    color: "#FF72C6",
    items: ["Unity (2D/3D)", "OpenXR", "WebXR", "Addressables", "Level Design"],
  },
  {
    label: "TOOLS",
    color: "#783AFF",
    items: ["Git", "GitHub", "VS Code", "Visual Studio", "Figma"],
  },
  {
    label: "PLATFORMS",
    color: "#4263FF",
    items: ["Windows", "Linux (Ubuntu)", "Android", "Meta Quest"],
  },
];

const bulbColors = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];

const bulbs = Array.from({ length: 28 }, (item, i) => {
  const angle = (i * 2 * Math.PI) / 28;
  return {
    cx: 50 + 46 * Math.sin(angle),
    cy: 50 - 46 * Math.cos(angle),
    color: bulbColors[i % 4],
    delay: -(i * 0.17),
  };
});

const spokes = Array.from({ length: 7 }, (item, i) => (i * 360) / 7);

function SkillsWheel() {
  const [ride, setRide] = useState(0);
  const [rideN, setRideN] = useState(0);
  const tiltTimer = useRef(null);

  const current = rideData[ride];
  const parity = rideN % 2;
  const first = rideN === 0;

  function handlePick(index) {
    setRide(index);
    setRideN((n) => n + 1);
  }

  function handleTilt(e) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 16).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
    clearTimeout(tiltTimer.current);
    tiltTimer.current = setTimeout(() => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    }, 1200);
  }

  useEffect(() => {
    return () => clearTimeout(tiltTimer.current);
  }, []);

  return (
    <div className="rise ferris" onMouseMove={handleTilt} style={{ animationDelay: "1.8s" }}>
      <div className="fw">
        <svg
          className="stand"
          aria-hidden="true"
          viewBox="0 0 100 100"
          fill="none"
          stroke="#783AFF"
          strokeWidth=".8"
          strokeLinecap="round"
        >
          <path d="M50 50 L24 99 M50 50 L76 99 M14 99 L86 99" />
        </svg>

        <div className={first ? "wheel" : `wheel wb${parity}`}>
          <svg className="rim" aria-hidden="true" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="#FF72C6" strokeWidth=".9" />
            <circle cx="50" cy="50" r="40" stroke="#783AFF" strokeWidth=".4" />
            <g stroke="#783AFF" strokeWidth=".35">
              {spokes.map((deg) => (
                <line
                  key={deg}
                  x1="4"
                  y1="50"
                  x2="96"
                  y2="50"
                  transform={`rotate(${deg} 50 50)`}
                />
              ))}
            </g>
            {bulbs.map((bulb, i) => (
              <circle
                key={i}
                className="bulb"
                cx={bulb.cx}
                cy={bulb.cy}
                r="1.1"
                fill={bulb.color}
                style={{ animationDelay: `${bulb.delay}s` }}
              />
            ))}
          </svg>

          {current.items.map((skill, i) => (
            <div
              key={skill}
              className="pod"
              style={{
                "--a": `${(i * 360) / current.items.length}deg`,
                "--i": i,
                "--k": current.color,
              }}
            >
              <div className="hang">
                <div className={`car ci${parity}${first ? " first" : ""}`}>{skill}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="hub" aria-hidden="true">
          {current.label}
        </div>
      </div>

      <div className="read">
        <p className="hint">Pick a category and the wheel changes.</p>
        <div className="cats">
          {rideData.map((category, i) => (
            <button
              key={category.label}
              type="button"
              className="cat"
              aria-current={i === ride}
              onClick={() => handlePick(i)}
              style={{ "--k": category.color }}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkillsWheel;
