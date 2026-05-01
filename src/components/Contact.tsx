import Reveal from "./Reveal";

const links = [
  {
    label: "Email",
    value: "myoshito11@gmail.com",
    href: "mailto:myoshito11@gmail.com",
  },
  {
    label: "GitHub",
    value: "@myoshito11",
    href: "https://github.com/myoshito11",
  },
  {
    label: "Instagram",
    value: "@yoshito_my",
    href: "https://instagram.com/yoshito_my",
  },
  {
    label: "LinkedIn",
    value: "Yoshito Mizuno",
    href: "https://www.linkedin.com/in/yoshito-mizuno-68889239a",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-12 pt-32 md:pt-48 pb-20 border-t border-line"
    >
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p className="marker">(04) Contact</p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-8 font-medium tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,10vw,9rem)]">
            Let&rsquo;s build
            <br />
            <span className="text-muted">something.</span>
          </h2>
        </Reveal>

        <Reveal stagger className="mt-20 border-t border-line block">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="grid grid-cols-12 gap-4 py-6 md:py-8 border-b border-line items-center group transition-all duration-500 hover:bg-line/40 hover:px-4 px-2 -mx-2"
            >
              <span className="marker col-span-3 md:col-span-2">{l.label}</span>
              <span className="col-span-7 md:col-span-8 text-lg md:text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1">
                {l.value}
              </span>
              <span className="col-span-2 text-right text-muted text-xl md:text-2xl group-hover:text-foreground group-hover:translate-x-2 transition-all duration-500">
                →
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
