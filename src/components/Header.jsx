export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full px-16 py-8 z-50">
      <nav className="flex justify-end gap-12 text-xs tracking-[0.3em] uppercase text-gray-400">
        <a href="/" className="hover:text-white transition-colors">Home</a>
        <a href="/" className="hover:text-white transition-colors">Projects</a>
        <a href="/" className="hover:text-white transition-colors">Contact</a>
      </nav>
    </header>
  );
}
