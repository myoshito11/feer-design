export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/60 border-b border-line/50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <a href="#top" className="marker text-foreground">
          YM / Portfolio
        </a>
        <nav className="hidden md:flex items-center gap-10 text-sm">
          <a href="#about" className="hover-line text-muted hover:text-foreground transition-colors">
            About
          </a>
          <a href="#skills" className="hover-line text-muted hover:text-foreground transition-colors">
            Skills
          </a>
          <a href="#works" className="hover-line text-muted hover:text-foreground transition-colors">
            Works
          </a>
          <a href="#contact" className="hover-line text-muted hover:text-foreground transition-colors">
            Contact
          </a>
        </nav>
        <a
          href="#contact"
          className="marker text-foreground hover-line"
        >
          Get in touch →
        </a>
      </div>
    </header>
  );
}
