function Letters({
  text,
  baseDelay = 0,
  className = "",
}: {
  text: string;
  baseDelay?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      {text.split("").map((c, i) => (
        <span
          key={i}
          className="letter"
          style={{ animationDelay: `${baseDelay + i * 0.05}s` }}
          aria-hidden={c === " "}
        >
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-end px-6 md:px-12 pb-20 pt-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] glow-pan"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(212,200,168,0.35), transparent 55%)",
        }}
      />

      <div className="max-w-[1400px] mx-auto w-full relative">
        <p className="marker rise">Portfolio · 2026</p>

        <h1 className="mt-8 font-sans font-medium tracking-[-0.04em] leading-[0.92] text-[clamp(3rem,12vw,11rem)]">
          <span aria-label="Yoshito">
            <Letters text="Yoshito" baseDelay={0.2} />
          </span>
          <br />
          <span aria-label="Mizuno." className="text-muted">
            <Letters text="Mizuno." baseDelay={0.65} />
          </span>
        </h1>

        <div className="rise delay-4 mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="max-w-xl text-base md:text-lg leading-relaxed text-muted">
            IT・データサイエンス・AI を学ぶ学生。
            <br />
            身近な課題を、データと技術で解いていく。
          </p>
          <p className="marker bounce-down">↓ Scroll</p>
        </div>
      </div>
    </section>
  );
}
