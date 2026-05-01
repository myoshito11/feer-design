export default function Footer() {
  return (
    <footer className="px-6 md:px-12 py-10 border-t border-line">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs">
        <p className="marker">© {new Date().getFullYear()} Yoshito Mizuno</p>
        <p className="marker">Built with Next.js · Tailwind</p>
      </div>
    </footer>
  );
}
