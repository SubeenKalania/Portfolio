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

const thinking = [
  { title: "Say no", color: "#783AFF", lines: ["Good product judgment is as much about restraint as creativity."] },
  { title: "Ship and learn", color: "#4263FF", lines: ["Small teams can often outlearn bigger ones."] },
  { title: "Leave room", color: "#FF72C6", lines: ["Good architecture makes future changes less painful."] },
];

const credentials = [
  {
    title: "Certifications",
    color: "#783AFF",
    lines: [
      "Software Testing Foundations: Testing throughout the SDLC (LinkedIn, 2025)",
      "Google Certifications (Programming Hub, 2022)",
    ],
    note: "[ADD THE OTHER TWO]",
  },
  {
    title: "Skills",
    color: "#4263FF",
    lines: [
      "React, React Native, JavaScript, TypeScript, Node.js, Supabase, PostgreSQL, Unity, C#, XR, UI and UX",
    ],
  },
  {
    title: "Practice",
    color: "#FF72C6",
    href: "https://leetcode.com/u/2tuwIbxVUd/",
    lines: ["Problem solving on LeetCode."],
    note: "OPEN PROFILE",
  },
];

const contact = [
  { label: "Email me", href: "mailto:subeenkalania.work@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/subeen-kalania" },
  { label: "GitHub", href: "https://github.com/SubeenKalania" },
  { label: "LeetCode", href: "https://leetcode.com/u/2tuwIbxVUd/" },
];

const linkClass =
  "text-lavender hover:text-pink focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-pink";

function Card({ title, href, lines, note, color }) {
  return (
    <article className="card" style={{ "--k": color }}>
      <h3 className="m-0 break-words text-[clamp(19px,2vw,26px)] font-normal">
        {href ? (
          <a href={href} className={linkClass}>
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      {lines.map((line, i) => (
        <p key={i} className="m-0 leading-relaxed text-lavender">
          {line}
        </p>
      ))}
      {note && (
        <p className="m-0 font-mono text-[13px] leading-[1.7] tracking-[0.06em]">{note}</p>
      )}
    </article>
  );
}

function CardSection({ title, cards, min }) {
  return (
    <section className="rise relative flex flex-col gap-5" style={{ animationDelay: "0.6s" }}>
      <h2 className="sec-title">{title}</h2>
      <div
        className="grid gap-5"
        style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))` }}
      >
        {cards.map((card) => (
          <Card key={card.title} {...card} />
        ))}
      </div>
    </section>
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

      <CardSection title="How I think" cards={thinking} min={260} />
      <CardSection title="Certifications and skills" cards={credentials} min={320} />

      <section className="rise relative flex flex-col gap-5" style={{ animationDelay: "0.6s" }}>
        <h2 className="sec-title">Say hello</h2>
        <p className="m-0 flex flex-wrap gap-6 text-xl">
          {contact.map((item) => (
            <a key={item.label} href={item.href} className={linkClass}>
              {item.label}
            </a>
          ))}
        </p>
      </section>
    </main>
  );
}

export default Journey;
