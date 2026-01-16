export default function BatTransition() {
  return (
    <div
      id="bat-overlay"
      className="fixed inset-0 pointer-events-none z-50 opacity-0"
    >
      <div
        id="bat"
        className="w-24 h-24 bg-red-700 rounded-full"
      />
    </div>
  );
}
