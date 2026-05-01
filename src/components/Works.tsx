export default function Works() {
  return (
    <section
      id="works"
      className="px-6 md:px-12 py-32 md:py-48 border-t border-line"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <p className="marker">(03) Works</p>
        </div>

        <div className="md:col-span-9">
          <h2 className="font-medium tracking-[-0.03em] leading-[1.05] text-[clamp(1.75rem,4vw,3.25rem)] mb-16">
            制作物は、
            <br className="hidden md:block" />
            <span className="text-muted">これから増やしていきます。</span>
          </h2>

          <div className="border border-line rounded-sm aspect-[16/9] flex flex-col items-center justify-center text-center p-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.04),transparent_70%)]" />
            <p className="marker relative z-10">Coming Soon</p>
            <p className="relative z-10 mt-4 text-2xl md:text-4xl font-medium tracking-tight">
              制作物 / プロジェクト
            </p>
            <p className="relative z-10 mt-3 text-sm text-muted max-w-md">
              現在、Python・Web 制作・AI ツールを使って制作中。
              完成したものから順にここに掲載していきます。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
