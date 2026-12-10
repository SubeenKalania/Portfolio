import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import SkillsWheel from "../components/SkillsWheel";
import Polaroid from "../components/Polaroid";
import Stats from "../components/Stats";
import seekerImg from "../assets/games/seeker-vr.jpg";
import roadReadyImg from "../assets/games/road-ready-vr.jpg";
import stillAliveImg from "../assets/games/still-alive-vr.jpg";

const facts = [
  "I am Full Stack Engineer at Nyvian.",
  "I am Creative Director at Fake Souls.",
  "I am based in Ottawa, Canada.",
  "My computer science bachelor finished at 9.5 CGPA.",
  "I was Vice President of the Utopia Computer Science Festival.",
  "I have worked as a technical writer.",
];

// Kept to the right edge so the catchable fireflies never sit on the headline text.
const spots = [[90, 16], [95, 30], [88, 44], [96, 58], [91, 72], [86, 84]];

const tileColors = ["#783AFF", "#4263FF", "#FF72C6", "#D9CAFF"];
const sparkColors = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];

const burstSparks = Array.from({ length: 14 }, (item, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const radius = 50 + (i % 3) * 14;
  return {
    dx: Math.cos(angle) * radius,
    dy: Math.sin(angle) * radius,
    color: sparkColors[i % 4],
  };
});

const headline = [
  { word: "Hi," },
  { word: "I’m" },
  { word: "Subeen," },
  { word: "a" },
  { word: "creative", highlight: true },
  { word: "software", highlight: true },
  { word: "engineer", highlight: true },
  { word: "building" },
  { word: "intelligent" },
  { word: "products" },
  { word: "and" },
  { word: "immersive", highlight: true },
  { word: "experiences.", highlight: true },
];

const shipped = [
  {
    title: "Seeker VR",
    text: "A whimsical VR fitness game where you dodge, punch, move and collect in a magical endless runner.",
    meta: "META QUEST / VR FITNESS",
    link: "https://www.meta.com/en-gb/experiences/seeker-vr/9573347289433152/",
    image: seekerImg,
    color: "#4263FF",
  },
  {
    title: "Road Ready VR",
    text: "A VR driving simulator for beginner and anxious drivers. I work across UI and UX, interactive features and creative direction.",
    meta: "META QUEST / VERSION 2.5",
    link: "https://vr.meta.me/s/1Q2hxxseqsEP2EE",
    image: roadReadyImg,
    color: "#FF72C6",
  },
  {
    title: "Still Alive VR",
    text: "A VR arcade zombie shooter with four modes and three maps. You are a lone survivor rescuing captives and holding out.",
    meta: "META QUEST 2 / 3 / PRO",
    link: "https://www.meta.com/experiences/still-alive/7058912284199331/",
    image: stillAliveImg,
    color: "#783AFF",
  },
];

const centerOf = (rect) => ({
  x: rect.left + rect.width / 2,
  y: rect.top + rect.height / 2,
});

const prefersCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Home() {
  const [caught, setCaught] = useState([]);
  const [flyers, setFlyers] = useState([]);
  const [leaving, setLeaving] = useState(false);
  const [burst, setBurst] = useState(null);

  const jarRef = useRef(null);
  const layerRef = useRef(null);
  const caughtRef = useRef([]);
  const jarTimer = useRef(null);
  const timers = useRef([]);

  caughtRef.current = caught;

  const wait = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    return () => {
      clearTimeout(jarTimer.current);
      timers.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const isGone = (i) =>
    caught.includes(i) || flyers.some((flyer) => flyer.id === i && !flyer.ret);

  const scatter = (ids) => {
    const jar = centerOf(jarRef.current.getBoundingClientRect());
    const layer = layerRef.current.getBoundingClientRect();

    setBurst({ id: Date.now(), x: jar.x, y: jar.y });
    setCaught([]);
    setFlyers(ids.map((id) => ({ id, x: jar.x, y: jar.y, ms: 0.01, ret: false })));

    wait(() => {
      setFlyers((current) =>
        current.map((flyer) => {
          const n = ids.indexOf(flyer.id);
          if (n < 0) return flyer;
          const angle = (n / ids.length) * Math.PI * 2 - Math.PI / 2;
          return {
            ...flyer,
            x: jar.x + Math.cos(angle) * 110,
            y: jar.y + Math.sin(angle) * 110 - 40,
            ms: 0.5,
          };
        })
      );
    }, 60);

    wait(() => {
      setFlyers((current) =>
        current.map((flyer) =>
          ids.includes(flyer.id)
            ? {
                ...flyer,
                x: layer.left + (spots[flyer.id][0] / 100) * layer.width + 22,
                y: layer.top + (spots[flyer.id][1] / 100) * layer.height + 22,
                ms: 1.2,
              }
            : flyer
        )
      );
    }, 650);

    wait(() => {
      setFlyers((current) =>
        current.map((flyer) =>
          ids.includes(flyer.id) ? { ...flyer, ret: true, ms: 0.9 } : flyer
        )
      );
    }, 1800);

    wait(() => setBurst(null), 900);
    wait(() => {
      setFlyers((current) => current.filter((flyer) => !ids.includes(flyer.id)));
    }, 2800);
  };

  const release = () => {
    const ids = caughtRef.current;
    if (!ids.length) return;

    if (prefersCalm()) {
      setCaught([]);
      setFlyers([]);
      return;
    }

    setLeaving(true);
    wait(() => {
      setLeaving(false);
      scatter(ids);
    }, 450);
  };

  const land = (i) => {
    setCaught((current) => (current.includes(i) ? current : [...current, i]));
    setFlyers((current) => current.filter((flyer) => flyer.id !== i));
    clearTimeout(jarTimer.current);
    jarTimer.current = setTimeout(release, 10000);
  };

  const handleCatch = (i, event) => {
    const from = event.currentTarget.getBoundingClientRect();
    const to = jarRef.current.getBoundingClientRect();

    if (prefersCalm()) {
      land(i);
      return;
    }

    setFlyers((current) => [...current, { id: i, ...centerOf(from) }]);
    wait(() => {
      setFlyers((current) =>
        current.map((flyer) =>
          flyer.id === i ? { id: i, ...centerOf(to) } : flyer
        )
      );
    }, 40);
    wait(() => land(i), 1180);
  };

  const fact = caught.length ? facts[caught[caught.length - 1]] : null;

  return (
    <>
      <section className="hgrid px-10 pb-72 pt-10 lg:px-16">
        <p className="rise badge" style={{ animationDelay: "0.4s" }}>
          <span className="badge-dot" aria-hidden="true" />
          Open to work · Ottawa, ON · on site / hybrid / remote
        </p>

        <h1 className="head m-0 text-[clamp(26px,3.5vw,46px)] font-light leading-[1.1] tracking-[-0.02em]">
          {headline.map((item, i) => (
            <span
              key={i}
              className={`slam mr-[0.28em] ${item.highlight ? "hl" : ""}`}
              style={{ animationDelay: `${0.9 + i * 0.08}s` }}
            >
              {item.word}
            </span>
          ))}
        </h1>

        <p className="rise tech" style={{ animationDelay: "1.9s" }}>
          Unity · C# · React · TypeScript · Node.js
        </p>

        <p
          className="rise pos m-0 text-[clamp(14px,1.25vw,17px)] leading-relaxed text-lavender"
          style={{ animationDelay: "2.1s" }}
        >
          Ottawa based Full Stack Engineer at <b className="co">Nyvian</b> and
          Creative Director at <b className="co2">Fake Souls</b>. I build full stack
          and XR products, from interactive systems and UI/UX to AI features, and I
          ship them under real production deadlines.
        </p>

        <Stats delay={2300} />

        <SkillsWheel />

        <div className="rise cta-row flex flex-wrap gap-4" style={{ animationDelay: "2.4s" }}>
          <Link to="/work" className="cta cta1">
            See my work
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-14 px-10 pb-40 lg:px-16">
        <h2 className="m-0 text-[34px] font-normal text-pink">Shipped work</h2>
        <div className="relative grid grid-cols-1 items-start gap-y-10 md:grid-cols-3">
          <svg
            className="rope hidden md:block"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 30C80 30 90 70 166.7 70C300 70 360 36 500 36C650 36 700 76 833.3 76C920 76 940 30 1000 30" />
          </svg>
          {shipped.map((item, i) => (
            <Polaroid
              key={item.title}
              title={item.title}
              text={item.text}
              meta={item.meta}
              link={item.link}
              image={item.image}
              color={item.color}
              index={i}
            />
          ))}
        </div>
      </section>

      <div ref={layerRef} className="pointer-events-none fixed inset-0 z-30">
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
          style={{
            left: flyer.x,
            top: flyer.y,
            opacity: flyer.ret ? 0 : 1,
            transitionDuration: flyer.ms ? `${flyer.ms}s` : undefined,
          }}
        />
      ))}

      {burst &&
        burstSparks.map((spark, i) => (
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
        ))}

      <div className="fixed bottom-4 right-4 z-20 flex max-w-[240px] flex-col items-end gap-2">
        <div aria-live="polite" className="flex flex-col items-end">
          {fact ? (
            <p
              key={caught.length}
              className={`tile${leaving ? " out" : ""}`}
              style={{ "--k": tileColors[caught.length % 4] }}
            >
              {fact}
            </p>
          ) : (
            <p className="prompt m-0 text-right font-mono text-[13px] leading-normal text-lavender">
              Catch a firefly to learn something about me.
            </p>
          )}
        </div>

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
      </div>
    </>
  );
}

export default Home;
