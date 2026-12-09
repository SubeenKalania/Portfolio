function Polaroid({ title, text, meta, shot, color, index }) {
  return (
    <article
      className="polaroid"
      tabIndex={0}
      style={{
        "--c": color,
        "--drop": `${[70, 36, 76][index]}px`,
        "--delay": `-${index * 1.7}s`,
      }}
    >
      <span className="peg" aria-hidden="true" />
      <div className="fphoto">[{shot}]</div>
      <h3 className="m-0">{title}</h3>
      <p className="m-0 text-sm text-lavender">{text}</p>
      <span className="font-mono text-[11px]">{meta}</span>
    </article>
  );
}

export default Polaroid;
