import { useState, useRef } from "react";

const facts = [
  "I am Founder and Product Engineer at Nyvian.",
  "I am Creative Director at Fake Souls.",
  "I am based in Ottawa, Canada.",
  "My computer science bachelor finished at 9.5 CGPA.",
  "I was Vice President of the Utopia Computer Science Festival.",
  "I have worked as a technical writer.",
];

const spots = [[46, 12], [93, 34], [4, 66], [55, 76], [78, 9], [30, 84]];

const centerOf = (rect) => ({
  x: rect.left + rect.width / 2,
  y: rect.top + rect.height / 2,
});

function Home() {
  const [caught, setCaught] = useState([]);
  const [flyers, setFlyers] = useState([]);
  const jarRef = useRef(null);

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
      <h1 className="p-6 text-4xl font-light">
        Full stack developer building web apps and AI systems.
      </h1>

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