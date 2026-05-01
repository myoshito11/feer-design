export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-end px-6 md:px-12 pb-20 pt-32"
    >
      <div className="max-w-[1400px] mx-auto w-full">
        <p className="marker rise">Portfolio · 2026</p>

        <h1 className="rise delay-1 mt-8 font-sans font-medium tracking-[-0.04em] leading-[0.92] text-[clamp(3rem,12vw,11rem)]">
          Yoshito
          <br />
          <span className="text-muted">Mizuno.</span>
        </h1>

        <div className="rise delay-2 mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="max-w-xl text-base md:text-lg leading-relaxed text-muted">
            IT・データサイエンス・AI を学ぶ学生。
            <br />
            身近な課題を、データと技術で解いていく。
          </p>
          <p className="marker">↓ Scroll</p>
        </div>
      </div>
    </section>
  );
}
