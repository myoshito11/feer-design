import Reveal from "./Reveal";

type Skill = { name: string; note: string };
type Group = { title: string; items: Skill[] };

const groups: Group[] = [
  {
    title: "Programming / Web",
    items: [
      { name: "Python", note: "基礎学習中。データ処理や自動化に関心。" },
      { name: "HTML / CSS", note: "Web ページ制作の基礎を学習中。" },
      { name: "JavaScript", note: "Web に動きをつけるために学習中。" },
      { name: "GitHub", note: "コード管理・制作物の公開に活用。" },
    ],
  },
  {
    title: "AI / Data",
    items: [
      {
        name: "ChatGPT / 生成 AI",
        note: "文章作成、アイデア出し、学習補助、業務効率化に活用。",
      },
      {
        name: "データ分析",
        note: "Python・SQL を使ったデータ整理 / 分析を学習中。",
      },
      {
        name: "SQL",
        note: "データベースから必要な情報を取り出す基礎を学習中。",
      },
    ],
  },
  {
    title: "Business / Communication",
    items: [
      {
        name: "課題発見",
        note: "身近な非効率や困りごとを見つけ、改善案を考える。",
      },
      {
        name: "チーム活動",
        note: "授業・サークルで企画 / 運営を経験。",
      },
      {
        name: "英語学習",
        note: "英語サークルでコミュニケーション力向上に取り組む。",
      },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-6 md:px-12 py-32 md:py-48 border-t border-line"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <Reveal>
            <p className="marker">(02) Currently</p>
          </Reveal>
        </div>

        <div className="md:col-span-9">
          <Reveal delay={80}>
            <h2 className="font-medium tracking-[-0.03em] leading-[1.05] text-[clamp(1.75rem,4vw,3.25rem)] mb-16">
              Currently.
              <br className="hidden md:block" />
              <span className="text-muted">使える道具と、磨いている技術。</span>
            </h2>
          </Reveal>

          <div className="space-y-20">
            {groups.map((group) => (
              <div key={group.title}>
                <Reveal>
                  <h3 className="marker mb-8">{group.title}</h3>
                </Reveal>
                <Reveal stagger>
                  {group.items.map((s, idx) => (
                    <div
                      key={s.name}
                      className={`grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-6 group transition-all duration-500 px-2 -mx-2 rounded-sm border-t border-line hover:bg-line/40 hover:px-4 ${
                        idx === group.items.length - 1 ? "border-b" : ""
                      }`}
                    >
                      <span className="md:col-span-4 text-base md:text-lg font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1 inline-block">
                        {s.name}
                      </span>
                      <span className="md:col-span-8 text-sm md:text-base text-muted leading-relaxed transition-colors duration-500 group-hover:text-foreground inline-block">
                        {s.note}
                      </span>
                    </div>
                  ))}
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
