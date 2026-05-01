import Reveal from "./Reveal";

export default function Works() {
  return (
    <section
      id="works"
      className="px-6 md:px-12 py-32 md:py-48 border-t border-line"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <Reveal>
            <p className="marker">(03) Works</p>
          </Reveal>
        </div>

        <div className="md:col-span-9">
          <Reveal delay={80}>
            <h2 className="font-medium tracking-[-0.03em] leading-[1.05] text-[clamp(1.75rem,4vw,3.25rem)] mb-16">
              制作物は、
              <br className="hidden md:block" />
              <span className="text-muted">これから増やしていきます。</span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <div className="tilt border border-line rounded-sm aspect-[16/9] flex flex-col items-center justify-center text-center p-8 relative overflow-hidden cursor-default">
              <div
                aria-hidden
                className="absolute inset-0 glow-pan"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(212,200,168,0.18), transparent 60%)",
                }}
              />
              <p className="marker relative z-10 pulse-soft">Coming Soon</p>
              <p className="relative z-10 mt-4 text-2xl md:text-4xl font-medium tracking-tight">
                制作物 / プロジェクト
              </p>
              <p className="relative z-10 mt-3 text-sm text-muted max-w-md">
                現在、Python・Web 制作・AI ツールを使って制作中。
                完成したものから順にここに掲載していきます。
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
