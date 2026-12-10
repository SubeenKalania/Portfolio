import { useMemo, useState } from "react";
import { projects, intro } from "../data/projects";
import { dotPoints } from "../lib/dotPoints";

const dotColors = ["#783AFF", "#4263FF", "#FF72C6", "#D9CAFF"];

// The glowing dots that circle the prompt before anything is picked.
const orbs = [
  { r: 110, s: 14, dl: 0, c: "#FF72C6" },
  { r: 150, s: 19, dl: -4, c: "#4263FF" },
  { r: 90, s: 11, dl: -7, c: "#D9CAFF" },
  { r: 180, s: 24, dl: -10, c: "#783AFF" },
  { r: 130, s: 16, dl: -12, c: "#FF72C6" },
  { r: 200, s: 28, dl: -3, c: "#4263FF" },
  { r: 70, s: 9, dl: -5, c: "#D9CAFF" },
];

// Each dot gets a landing spot (left, top) and a start spot outside the
// shape area (--sx, --sy). Eight start zones: sides and corners.
function makeDots(shape, pick) {
  return dotPoints(shape, 150).map((point, i) => {
    const color = dotColors[(i + pick) % 4];
    const r1 = ((i * 47 + 13) % 100) / 100;
    const r2 = ((i * 29 + 31) % 100) / 100;
    const zone = (i * 5) % 8;
    const sx = [-120 - r1 * 100, -120 - r1 * 100, -50 + r1 * 200, 130 + r1 * 60, 130 + r1 * 50, 130 + r1 * 50, -50 + r1 * 200, -120 - r1 * 100][zone];
    const sy = [-50 + r2 * 200, -120 - r2 * 80, -120 - r2 * 100, -120 - r2 * 80, -50 + r2 * 200, 120 + r2 * 100, 120 + r2 * 100, 120 + r2 * 100][zone];
    return {
      left: `${point[0].toFixed(2)}%`,
      top: `${point[1].toFixed(2)}%`,
      background: color,
      boxShadow: `0 0 10px 2px ${color}`,
      "--sx": `${sx.toFixed(1)}%`,
      "--sy": `${sy.toFixed(1)}%`,
      "--wx": `${((i * 37) % 9 - 4) * 14}px`,
      "--wy": `${((i * 23) % 7 - 3) * 16}px`,
      "--d": `${((i * 53) % 40) * 25}ms`,
      "--t": `${(1.4 + ((i * 17) % 9) * 0.1).toFixed(1)}s`,
      "--tw": `${(2.2 + (i % 7) * 0.4).toFixed(1)}s`,
    };
  });
}

function Projects() {
  const [pick, setPick] = useState(-1);
  const [plays, setPlays] = useState(0);

  const has = pick >= 0;
  const current = has ? projects[pick] : intro;
  const parity = plays % 2;

  const dots = useMemo(
    () => (has ? makeDots(current.shape, pick) : []),
    [has, current, pick]
  );

  const choose = (i) => {
    setPick(i);
    setPlays((count) => count + 1);
  };

  return (
    <section className="relative flex flex-wrap items-center justify-between gap-10">
      <div className="flex max-w-[640px] flex-[1_1_380px] flex-col gap-6">
        <h2 className="m-0 text-[34px] font-normal text-pink [text-shadow:0_0_20px_#783AFF]">
          Top projects
        </h2>

        <div className="flex flex-wrap gap-3">
          {projects.map((project, i) => (
            <button
              key={project.label}
              type="button"
              className="ptab"
              aria-pressed={i === pick}
              onClick={() => choose(i)}
            >
              {project.label}
            </button>
          ))}
        </div>

        <div className="pglow" aria-live="polite">
          <h3 className="m-0 text-[30px] font-light">{current.title}</h3>
          <p className="m-0 text-[17px] leading-relaxed text-lavender">{current.text}</p>
          {current.meta && (
            <span className="font-mono text-[13px] tracking-[0.06em]">{current.meta}</span>
          )}
          {current.links && (
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {current.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[13px] text-pink underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        role="img"
        aria-label={
          has
            ? `Glowing dots forming a shape for ${current.title}`
            : "Select a project to see the magic"
        }
        className="relative aspect-square min-w-[280px] max-w-[560px] flex-[1_1_420px]"
      >
        {dots.map((style, i) => (
          <span key={i} className={`pdot pf${parity}`} style={style} />
        ))}

        {!has && (
          <div className="pempty">
            {orbs.map((orb, i) => (
              <i
                key={i}
                className="po"
                style={{
                  "--r": `${orb.r}px`,
                  "--s": `${orb.s}s`,
                  "--dl": `${orb.dl}s`,
                  "--c": orb.c,
                }}
              />
            ))}
            <p>Select a project to see the magic.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
