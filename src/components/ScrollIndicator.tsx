"use client";

export default function ScrollIndicator({
  visible,
  label = "Scroll to begin the journey",
}: {
  visible: boolean;
  label?: string;
}) {
  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-3 transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="kicker text-[0.6rem] text-cream-dim">{label}</span>
      <span className="flex h-10 w-6 items-start justify-center rounded-full border border-cream-dim/40 p-1.5">
        <span className="scroll-indicator-dot h-1.5 w-1.5 rounded-full bg-gold-bright" />
      </span>
    </div>
  );
}
