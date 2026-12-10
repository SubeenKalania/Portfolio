import { useEffect, useRef, useState } from "react";

const email = "subeenkalania.work@gmail.com";
const heading = ["Let's", "build", "something."];
const flyColors = ["#FF72C6", "#783AFF", "#4263FF", "#D9CAFF"];

const flies = Array.from({ length: 22 }, (item, i) => ({
  left: (i * 37 + 11) % 97,
  size: 3 + (i % 3) * 1.5,
  duration: 7 + (i % 6) * 1.3,
  delay: -((i * 1.7) % 9),
  drift: ((i % 5) - 2) * 26,
  color: flyColors[i % 4],
}));

const prefersCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Footer() {
  const ref = useRef(null);
  const [lit, setLit] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefersCalm() || !window.IntersectionObserver) {
      setLit(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const follow = (event) => {
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${event.clientX - box.left}px`);
    ref.current.style.setProperty("--my", `${event.clientY - box.top}px`);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      window.location.href = `mailto:${email}`;
    }
  };

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: prefersCalm() ? "auto" : "smooth" });
  };

  let letterIndex = 0;

  return (
    <footer className="ft-wrap px-10 pb-12 pt-10 lg:px-16">
      <div
        ref={ref}
        className={`ft${lit ? " lit" : ""}`}
        onPointerMove={follow}
      >
        <div className="ft-in">
          <div className="ft-spot" aria-hidden="true" />
          <div className="ft-orb ft-o1" aria-hidden="true" />
          <div className="ft-orb ft-o2" aria-hidden="true" />
          <div className="ft-orb ft-o3" aria-hidden="true" />

          <div className="ft-flies" aria-hidden="true">
            {flies.map((fly, i) => (
              <span
                key={i}
                className="ft-fly"
                style={{
                  left: `${fly.left}%`,
                  width: fly.size,
                  height: fly.size,
                  background: fly.color,
                  boxShadow: `0 0 12px 2px ${fly.color}`,
                  animationDuration: `${fly.duration}s`,
                  animationDelay: `${fly.delay}s`,
                  "--dx": `${fly.drift}px`,
                }}
              />
            ))}
          </div>

          <div className="ft-body">
            <h2 className="ft-title">
              {heading.map((word, w) => (
                <span key={word} className={`ft-word${w === 2 ? " ft-glow" : ""}`}>
                  {word.split("").map((letter) => {
                    const i = letterIndex++;
                    return (
                      <span key={i} className="ft-ltr" style={{ "--i": i }}>
                        {letter}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>

            <p className="ft-text">
              I am interested in ambitious teams: startups, indie studios and people
              building at the intersection of XR, AI and full stack engineering. Based
              in Ottawa, open to on site, hybrid and remote work.
            </p>

            <div className="ft-row">
              <a href={`mailto:${email}`} className="ft-btn ft-main">
                {email}
              </a>
              <a
                href="https://github.com/SubeenKalania"
                target="_blank"
                rel="noreferrer"
                className="ft-btn"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://www.linkedin.com/in/subeen-kalania"
                target="_blank"
                rel="noreferrer"
                className="ft-btn"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <button type="button" className="ft-btn" onClick={copyEmail}>
                {copied ? "Copied" : "Copy email"}
              </button>
              <span className="sr-only" role="status">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </div>
          </div>

          <div className="ft-giant" aria-hidden="true">
            SUBEEN KALANIA
          </div>

          <div className="ft-base">
            <span>© {new Date().getFullYear()} Subeen Kalania, Ottawa, Canada</span>
            <button type="button" className="ft-top" onClick={toTop}>
              Back to top <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
