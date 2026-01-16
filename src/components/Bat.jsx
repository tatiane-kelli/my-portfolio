import BatSVG from "../assets/images/bat.svg";

export default function Bat({ batRef }) {
  return (
    <img
      ref={batRef}
      src={BatSVG}
      alt="Bat"
      className="fixed top-0 left-0 w-36 pointer-events-none z-50 drop-shadow-[0_0_8px_rgba(150,0,0,0.35)] opacity-0"
    />
  );
}
