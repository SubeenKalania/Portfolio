function Polaroid({ title, text, meta, link, image, color, index }) {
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
      <div className="fphoto">
        <img src={image} alt={`${title} cover art`} loading="lazy" />
      </div>
      <h3 className="m-0">{title}</h3>
      <p className="m-0 text-sm text-lavender">{text}</p>
      <span className="font-mono text-[11px]">{meta}</span>
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="font-mono text-[12px] text-pink underline-offset-4 hover:underline"
      >
        View on Meta
      </a>
    </article>
  );
}

export default Polaroid;
