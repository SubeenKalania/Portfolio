import Projects from "../components/Projects";
import Constellation from "../components/Constellation";
import Certificates from "../components/Certificates";

// Small glowing dots that drift around the heading.
const headerFlies = [
  { left: "46%", top: "12%", c: "#FF72C6", s: "5s", dx: "26px", dy: "-14px" },
  { left: "78%", top: "46%", c: "#4263FF", s: "7s", dx: "-30px", dy: "20px" },
  { left: "8%", top: "94%", c: "#D9CAFF", s: "6s", dx: "34px", dy: "-18px" },
  { left: "96%", top: "10%", c: "#783AFF", s: "8s", dx: "-22px", dy: "24px" },
];

function Work() {
  return (
    <div className="relative z-10 flex flex-col gap-14 px-10 pb-40 pt-10 lg:px-16">
      <header className="relative flex max-w-[860px] flex-col gap-4">
        {headerFlies.map((fly, i) => (
          <i
            key={i}
            className="hf"
            aria-hidden="true"
            style={{
              left: fly.left,
              top: fly.top,
              "--c": fly.c,
              "--s": fly.s,
              "--dx": fly.dx,
              "--dy": fly.dy,
            }}
          />
        ))}
        <h1 className="hh1">
          Things I have <span className="hmade">made.</span>
        </h1>
        <p className="hsub">
          I mix the power of code with creativity to build things that leave you in awe.
        </p>
      </header>

      <Projects />
      <Constellation />
      <Certificates />
    </div>
  );
}

export default Work;
