import { useEffect, useRef, useState } from "react";
import { certificates } from "../data/certificates";

function Certificates() {
  const [cert, setCert] = useState(-1);
  const [plays, setPlays] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [lift, setLift] = useState({});
  const [liftPrev, setLiftPrev] = useState({});

  const viewerRef = useRef(null);
  const leaveTimer = useRef(null);

  useEffect(() => {
    return () => clearTimeout(leaveTimer.current);
  }, []);

  const has = cert >= 0;
  const current = has ? certificates[cert] : null;
  const leaving = prev >= 0 ? certificates[prev] : null;

  const openCert = (i, event) => {
    // Where the clicked tab is, and where the viewer is, so the
    // certificate can lift out of the tab and hop to the right.
    const tab = event.currentTarget.getBoundingClientRect();
    const view = viewerRef.current.getBoundingClientRect();
    const height = (view.width - 34) / 1.414 + 66;
    const centerX = view.left + view.width / 2;
    const centerY = view.top + height / 2;

    const nextLift = {
      "--sx": `${Math.round(tab.left + tab.width / 2 - centerX)}px`,
      "--y0": `${Math.round(tab.bottom + 150 - centerY)}px`,
      "--y1": `${Math.round(tab.top - 126 - centerY)}px`,
    };

    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setPrev(-1), 1120);

    setPrev(cert);
    setLiftPrev(lift);
    setLift(nextLift);
    setCert(cert === i ? -1 : i);
    setPlays((count) => count + 1);
  };

  return (
    <section className="relative flex flex-col gap-5">
      <h2 className="m-0 text-[34px] font-normal text-pink [text-shadow:0_0_20px_#783AFF]">
        Certifications
      </h2>
      <p className="m-0 text-[17px] text-lavender">
        Click a tab on the folder to see a certification.
      </p>

      <div
        className={`cabinet${has ? "" : " idle"}`}
        style={{ "--c": has ? current.color : "#783AFF" }}
      >
        <div className="folder">
          <div className="ftabs">
            {certificates.map((item, i) => (
              <button
                key={item.label}
                type="button"
                className="ftab"
                aria-pressed={i === cert}
                style={{
                  "--k": item.color,
                  zIndex: i === cert ? 50 : certificates.length - i,
                }}
                onClick={(event) => openCert(i, event)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="fbody">
            <span className="fstamp">Certifications</span>
            <span className="font-mono text-[13px] tracking-[0.06em]">
              {certificates.length} FILES
            </span>
            <p className="fnote">{has ? current.desc : "Click a tab to open a file."}</p>
          </div>
        </div>

        <div className="viewer" ref={viewerRef} aria-live="polite">
          {!has && (
            <div className="vempty">
              <p>Pick a tab on the folder to open a certification.</p>
            </div>
          )}

          {leaving && (
            <article
              className="cdoc leave"
              aria-hidden="true"
              style={{ "--c": leaving.color, ...liftPrev }}
            >
              <div className="cpaper">
                <div className="cscan">
                  <img src={leaving.img} alt="" />
                </div>
                <div className="cfoot">
                  <span className="font-mono text-[11px] tracking-[0.06em]">{leaving.title}</span>
                  <span className="font-mono text-[11px] tracking-[0.06em]">{leaving.year}</span>
                </div>
              </div>
            </article>
          )}

          {has && (
            <article key={plays} className={`cdoc d${plays % 2}`} style={lift}>
              <div className="cpaper">
                <div className="cscan">
                  <img src={current.img} alt={current.title} />
                </div>
                <div className="cfoot">
                  <span className="font-mono text-[11px] tracking-[0.06em]">{current.title}</span>
                  <span className="font-mono text-[11px] tracking-[0.06em]">{current.year}</span>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
