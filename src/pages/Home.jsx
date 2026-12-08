import { useState, useRef, useEffect } from "react";

const facts = [
  "I am Founder and Product Engineer at Nyvian.",
  "I am Creative Director at Fake Souls.",
  "I am based in Ottawa, Canada.",
  "My computer science bachelor finished at 9.5 CGPA.",
  "I was Vice President of the Utopia Computer Science Festival.",
  "I have worked as a technical writer.",
];

const spots = [[46, 12], [93, 34], [4, 66], [55, 76], [78, 9], [30, 84]];

const items = [
  {
    label: "Me",
    title: "Hi, I am Subeen.",
    text: "Founder and Product Engineer at Nyvian. Creative Director at Fake Souls. Based in Ottawa.",
    meta: "REACT / TAILWIND / UNITY / C# / XR",
    shape: [
      [[42, 28], [18, 28], [18, 50], [42, 50], [42, 72], [18, 72]],
      [[58, 28], [58, 72]],
      [[82, 28], [58, 52], [82, 72]],
    ],
  },
  {
    label: "FareTrack",
    title: "FareTrack",
    text: "A flight price tracker. [PROBLEM AND WHAT YOU BUILT]",
    meta: "[SCREENSHOT] [LIVE LINK] [CODE LINK]",
    shape: [
      [[50, 8], [55, 16], [55, 38], [92, 60], [92, 68], [55, 56], [55, 76], [66, 86], [66, 92], [50, 87], [34, 92], [34, 86], [45, 76], [45, 56], [8, 68], [8, 60], [45, 38], [45, 16], [50, 8]],
    ],
  },
  {
    label: "Road Ready VR",
    title: "Road Ready VR",
    text: "A Fake Souls title on Meta Quest. I work across UI and UX, interactive features and creative direction.",
    meta: "UNITY / C# / META QUEST [GAMEPLAY IMAGE] [STORE LINK]",
    shape: [
      [[8, 90], [40, 15]],
      [[92, 90], [60, 15]],
      [[50, 88], [50, 72]],
      [[50, 58], [50, 46]],
      [[50, 35], [50, 27]],
      [[8, 15], [92, 15]],
    ],
  },
  {
    label: "This portfolio",
    title: "This portfolio",
    text: "A site built in React and Tailwind, with fireflies to catch.",
    meta: "[SCREENSHOT] [LIVE LINK] [CODE LINK]",
    shape: [
      [[10, 18], [90, 18], [90, 80], [10, 80], [10, 18]],
      [[10, 32], [90, 32]],
      [[38, 46], [26, 56], [38, 66]],
      [[62, 46], [74, 56], [62, 66]],
    ],
  },
];

const dotColors = ["#783AFF", "#4263FF", "#FF72C6", "#D9CAFF"];

const centerOf = (rect) => ({
  x: rect.left + rect.width / 2,
  y: rect.top + rect.height / 2,
});

// Brick 2, first half: turn the lines of a shape into measured straight pieces.
function buildSegments(lines) {
  const segments = [];
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      const from = line[i - 1];
      const to = line[i];
      const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
      segments.push({ from, to, length });
    }
  }
  return segments;
}

// Brick 2, second half: spread `count` evenly spaced points along those segments.
function samplePoints(lines, count) {
  const segments = buildSegments(lines);

  let total = 0;
  for (const segment of segments) {
    total += segment.length;
  }

  const points = [];
  for (let k = 0; k < count; k++) {
    let distance = ((k + 0.5) / count) * total;
    let i = 0;
    while (i < segments.length - 1 && distance > segments[i].length) {
      distance -= segments[i].length;
      i++;
    }
    const segment = segments[i];
    const t = distance / segment.length;
    points.push([
      segment.from[0] + (segment.to[0] - segment.from[0]) * t,
      segment.from[1] + (segment.to[1] - segment.from[1]) * t,
    ]);
  }
  return points;
}

function Home() {
  const [caught, setCaught] = useState([]);
  const [flyers, setFlyers] = useState([]);
  const [pick, setPick] = useState(0);
  const [scatter, setScatter] = useState(false);
  const jarRef = useRef(null);
  const scatterTimer = useRef(null);

  const current = items[pick];
  const dots = samplePoints(current.shape, 150);

  useEffect(() => {
    return () => clearTimeout(scatterTimer.current);
  }, []);

  const handlePick = (i) => {
    clearTimeout(scatterTimer.current);
    setPick(i);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setScatter(true);
    scatterTimer.current = setTimeout(() => setScatter(false), 450);
  };

  const isGone = (i) =>
    caught.includes(i) || flyers.some((flyer) => flyer.id === i);

  const land = (i) => {
    setCaught((current) => (current.includes(i) ? current : [...current, i]));
    setFlyers((current) => current.filter((flyer) => flyer.id !== i));
  };

  const handleCatch = (i, event) => {
    const from = event.currentTarget.getBoundingClientRect();
    const to = jarRef.current.getBoundingClientRect();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      land(i);
      return;
    }

    setFlyers((current) => [...current, { id: i, ...centerOf(from) }]);
    setTimeout(() => {
      setFlyers((current) =>
        current.map((flyer) =>
          flyer.id === i ? { id: i, ...centerOf(to) } : flyer
        )
      );
    }, 40);
    setTimeout(() => land(i), 1180);
  };

  const handleReset = () => {
    setCaught([]);
    setFlyers([]);
  };

  const fact = caught.length
    ? facts[caught[caught.length - 1]]
    : "Catch a firefly to learn something about me.";

  return (
    <>
      <section className="relative z-10 flex flex-wrap items-center justify-between gap-10 px-10 py-6 lg:px-16">
        <div className="flex max-w-[640px] flex-[1_1_380px] flex-col gap-7">
        <h1 className="m-0 text-4xl font-light leading-tight">
          Full stack developer building{" "}
          <span className="text-pink [text-shadow:0_0_24px_#783AFF]">
            web apps and AI systems.
          </span>
        </h1>

        <div className="flex flex-wrap gap-3">
          {items.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={i === pick}
              onClick={() => handlePick(i)}
              className={`min-h-11 cursor-pointer rounded-lg border border-pink px-[18px] text-[15px] font-medium ${
                i === pick
                  ? "bg-pink text-ink shadow-[0_0_22px_#FF72C6]"
                  : "bg-transparent text-paper"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          aria-live="polite"
          className="glow flex min-h-[150px] flex-col gap-2.5 rounded-[10px] border border-violet p-6"
        >
          <h2 className="m-0 text-3xl font-light">{current.title}</h2>
          <p className="m-0 text-[17px] leading-relaxed text-lavender">{current.text}</p>
          <p className="m-0 font-mono text-[13px] leading-relaxed">{current.meta}</p>
        </div>
        </div>

        <div
          role="img"
          aria-label="Glowing dots forming a shape for the selected item"
          className="relative aspect-square w-full min-w-[280px] max-w-[620px] flex-[1_1_420px]"
        >
          {dots.map((point, i) => {
            const color = dotColors[(i + pick) % 4];
            const x = scatter ? (i * 47 + 13) % 100 : point[0];
            const y = scatter ? (i * 29 + 31) % 100 : point[1];
            return (
              <span
                key={i}
                className="dot"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  background: color,
                  boxShadow: `0 0 10px 2px ${color}`,
                  animationDelay: `-${(i % 17) * 0.21}s`,
                }}
              />
            );
          })}
        </div>
      </section>

      <div className="pointer-events-none fixed inset-0 z-10">
        {spots.map((spot, i) =>
          isGone(i) ? null : (
            <button
              key={i}
              type="button"
              aria-label="Catch a firefly"
              className="catchable pointer-events-auto"
              style={{ left: `${spot[0]}%`, top: `${spot[1]}%`, animationDelay: `-${i * 2}s` }}
              onClick={(event) => handleCatch(i, event)}
            />
          )
        )}
      </div>

      {flyers.map((flyer) => (
        <span
          key={flyer.id}
          aria-hidden="true"
          className="flyer"
          style={{ left: flyer.x, top: flyer.y }}
        />
      ))}

      <div className="fixed bottom-4 right-4 z-20 flex max-w-[240px] flex-col items-end gap-2">
        <p
          aria-live="polite"
          className="m-0 rounded-[10px] border border-blue bg-[#12121A] px-3 py-2.5 text-sm leading-normal text-lavender shadow-[0_0_18px_rgba(66,99,255,0.5)]"
        >
          {fact}
        </p>

        <div className="flex flex-col items-center">
          <div
            className={`flex flex-col items-center ${
              caught.length ? `jar-wobble-${caught.length % 2}` : ""
            }`}
          >
            <div className="h-[13px] w-[46px] rounded border-2 border-lavender bg-violet" />
            <div
              ref={jarRef}
              className="relative h-[84px] w-[72px] rounded-t-[13px] rounded-b-[18px] border-2 border-lavender bg-blue/15 shadow-[0_0_26px_rgba(120,58,255,0.7),inset_0_0_24px_rgba(255,114,198,0.25)]"
            >
              {caught.map((id, n) => (
                <span
                  key={id}
                  className="jar-fly"
                  style={{
                    left: `${10 + (n % 3) * 19}px`,
                    top: `${54 - Math.floor(n / 3) * 24 - (n % 2) * 6}px`,
                    animationDelay: `-${n * 0.4}s`,
                  }}
                />
              ))}
            </div>
          </div>
          <span className="mt-1.5 font-mono text-[13px]">{caught.length} / 6</span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-11 rounded-lg border border-lavender bg-ink px-3.5 text-paper"
        >
          Empty jar
        </button>
      </div>
    </>
  );
}

export default Home;