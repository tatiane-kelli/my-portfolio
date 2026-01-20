import { useLanguage } from "../context/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative">
      <button className="uppercase text-sm">{language}</button>

      <div className="absolute right-0 mt-2 flex flex-col gap-1">
        <button onClick={() => setLanguage("en")}>EN</button>
        <button onClick={() => setLanguage("pt")}>PT-BR</button>
        <button onClick={() => setLanguage("es")}>ES</button>
        <button onClick={() => setLanguage("it")}>IT</button>
        <button onClick={() => setLanguage("fr")}>FR</button>
      </div>
    </div>
  );
}
