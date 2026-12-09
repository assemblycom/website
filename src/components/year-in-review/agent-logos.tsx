const LOGOS = [
  { src: "/year-in-review/claude.svg", name: "Claude" },
  { src: "/year-in-review/chatgpt.svg", name: "ChatGPT" },
  { src: "/year-in-review/gemini.svg", name: "Gemini" },
];

/** Three app tiles centred in a row on the card's own ground. */
export function AgentLogos() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[6%]">
      {LOGOS.map((logo) => (
        // eslint-disable-next-line @next/next/no-img-element -- static SVG tiles
        <img
          key={logo.name}
          src={logo.src}
          alt={logo.name}
          className="aspect-square w-[14%] max-w-[132px]"
        />
      ))}
    </div>
  );
}
