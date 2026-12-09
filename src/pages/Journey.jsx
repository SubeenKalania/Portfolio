import { useState, useRef, useEffect } from "react";

const stops = [
  {
    when: "HELLO",
    title: "Walk with me.",
    lines: [
      "Indie game development taught me to move fast, wear many hats and figure things out.",
      "Here is the path that got me here.",
    ],
  },
  {
    when: "SEP 2020 TO MAR 2023",
    title: "University of Mumbai",
    lines: [
      "I studied Computer Science and finished my bachelor with a 9.5 CGPA.",
      "I managed 109 volunteers for entrepreneurial events with over 200 participants.",
      "As Vice President of the Utopia festival, I led 56 members to run two virtual gaming events.",
    ],
  },
  {
    when: "NOV 2021 TO MAY 2022",
    title: "FIYA Industries",
    lines: ["I wrote technical articles on software and engineering, to deadline."],
  },
  {
    when: "JAN 2023 TO PRESENT",
    title: "Fake Souls",
    lines: [
      "I joined the indie XR studio, working across engineering and creative direction.",
      "I build UI and UX systems, gameplay flows, menus and interactions.",
    ],
  },
  {
    when: "MILESTONE",
    title: "Road Ready VR",
    lines: [
      "The studio announced more than 1M lifetime installs on Meta Quest. [CONFIRM FIGURE]",
      "It reached number 45 on VRDB's Most Popular VR Apps chart at the time of my post.",
    ],
  },
  {
    when: "FROM MAY 2024",
    title: "Algonquin College",
    lines: [
      "I took up Computer Programming: Java, SQL, operating systems and web programming. [CONFIRM STATUS]",
    ],
  },
  {
    when: "DEC 2025 TO PRESENT",
    title: "Nasiha Narratives",
    lines: ["I create reflections on the challenges faced by youth, through an Islamic perspective."],
  },
  {
    when: "[CONFIRM START DATE]",
    title: "Nyvian",
    lines: [
      "As Founder and Product Engineer, I work on system design, architecture and frontend with React and TypeScript.",
    ],
  },
  {
    when: "[SCHOOL AND DATES]",
    title: "Master's in Computer Science",
    lines: ["[YOUR WORDS ABOUT YOUR MASTER'S]"],
  },
  {
    when: "NOW",
    title: "Where the path goes",
    lines: [
      "I am growing as a full stack engineer, aiming for the meeting point of AI and XR.",
      "If you are building something ambitious, say hi.",
    ],
  },
];

const colors = ["#FF72C6", "#783AFF", "#4263FF"];

const wavePath = {
  left: "M50 0 C50 20 8 25 8 50 C8 75 50 80 50 100",
  right: "M50 0 C50 20 92 25 92 50 C92 75 50 80 50 100",
};

const prefersCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Stop({ stop, side, color }) {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (prefersCalm() || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -22% 0px" }
    );

    setArmed(true);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={`stop ${side}${armed ? " armed" : ""}${seen ? " seen" : ""}`}
      style={{ "--c": color }}
    >
      <div className="wave" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="halo" d={wavePath[side]} />
          <path className="line" d={wavePath[side]} />
        </svg>
        <span className="node" style={{ left: side === "left" ? "8%" : "92%" }} />
      </div>

      <div className="talk">
        <span className="say when" style={{ transitionDelay: "0.15s" }}>
          {stop.when}
        </span>
        <h2 className="say" style={{ transitionDelay: "0.3s" }}>
          {stop.title}
        </h2>
        {stop.lines.map((line, j) => (
          <p key={j} className="say" style={{ transitionDelay: `${0.45 + j * 0.55}s` }}>
            {line}
          </p>
        ))}
      </div>
    </li>
  );
}

function Journey() {
  return (
    <main className="relative z-10 flex flex-col gap-14 px-10 pb-16 pt-6 lg:px-16">
      <header className="flex max-w-[860px] flex-col gap-4">
        <h1
          className="rise m-0 text-[clamp(30px,3.8vw,50px)] font-light leading-[1.2] tracking-[-0.01em]"
          style={{ animationDelay: "0.35s" }}
        >
          My <span className="text-pink">journey.</span>
        </h1>
        <p
          className="rise m-0 text-xl leading-relaxed text-lavender"
          style={{ animationDelay: "0.55s" }}
        >
          Scroll down the trail and I will tell you how I got here.
        </p>
      </header>

      <ol className="trail" aria-label="My path so far">
        {stops.map((stop, i) => (
          <Stop
            key={stop.title}
            stop={stop}
            side={i % 2 === 0 ? "left" : "right"}
            color={colors[i % 3]}
          />
        ))}
      </ol>
    </main>
  );
}

export default Journey;
