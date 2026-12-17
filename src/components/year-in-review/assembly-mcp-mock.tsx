import Image from "next/image";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";

// 5:4, the shape of a month's figure in the article column.
const CANVAS_W = 640;
const CANVAS_H = 512;

// The two assistants Assembly launched in, as their own app icons.
const ASSISTANTS = [
  { src: "/year-in-review/chatgpt.svg", name: "ChatGPT" },
  { src: "/year-in-review/claude.svg", name: "Claude" },
];
const ICON_SIZE = 132;

/**
 * The Assembly MCP picture: just the ChatGPT and Claude icons, the two
 * assistants Assembly can now be added to.
 */
export function AssemblyMcpMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 gap-6">
        {ASSISTANTS.map(({ src, name }) => (
          <Image
            key={name}
            src={src}
            alt=""
            width={ICON_SIZE}
            height={ICON_SIZE}
            unoptimized
            className="rounded-[22px]"
          />
        ))}
      </div>
    </MockCanvas>
  );
}
