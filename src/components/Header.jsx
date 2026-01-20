import { useLanguage } from "../context/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import { t } from "../i18n/translations";

export default function Header() {
  const { language } = useLanguage();
  const nav = t[language]?.nav;

  return (
    <header className="fixed top-0 left-0 w-full px-16 py-8 z-50">
      <nav className="flex justify-end gap-12 text-xs tracking-[0.3em] uppercase text-gray-400">
        <a href="/" className="hover:text-white transition-colors">
          {nav.home}
        </a>
        <a href="/" className="hover:text-white transition-colors">
          {nav.projects}
        </a>
        <a href="/" className="hover:text-white transition-colors">
          {nav.contact}
        </a>

        <LanguageToggle />
      </nav>
    </header>
  );
}
