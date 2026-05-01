import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 md:px-12 py-32 md:py-48 border-t border-line"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <Reveal>
            <p className="marker">(01) About</p>
          </Reveal>
        </div>
        <div className="md:col-span-9 space-y-8">
          <Reveal delay={80}>
            <h2 className="font-medium tracking-[-0.03em] leading-[1.05] text-[clamp(1.75rem,4vw,3.25rem)]">
              情報経営イノベーション専門職大学で、
              <br className="hidden md:block" />
              <span className="text-muted">IT・データサイエンス・AI</span>
              を学んでいます。
            </h2>
          </Reveal>

          <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 text-base md:text-lg leading-relaxed text-muted max-w-3xl">
            <p>
              AI やデータを活用して、身近な課題や業務の非効率を解決することに関心があります。
              現在は Python、Web 制作、AI ツールの活用を学びながら、
              実際に手を動かしてサービスや仕組みを作ることに挑戦しています。
            </p>
            <p>
              将来的には、実務経験と大学での学びを活かし、
              AI を使った課題解決や事業創出に取り組める人材を目指しています。
            </p>
          </Reveal>

          <Reveal stagger className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-6 pt-12 border-t border-line text-sm">
            <div>
              <dt className="marker mb-2">Based in</dt>
              <dd>Tokyo, Japan</dd>
            </div>
            <div>
              <dt className="marker mb-2">University</dt>
              <dd>iU (情報経営イノベーション専門職大学)</dd>
            </div>
            <div>
              <dt className="marker mb-2">Year</dt>
              <dd>2025 入学 / 2 年生</dd>
            </div>
            <div>
              <dt className="marker mb-2">High School</dt>
              <dd>佼成学園高校 (2023 卒)</dd>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
