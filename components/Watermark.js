import Image from "next/image";

// Faint logo drawn on top of an image. The parent must be `relative`.
// position: "center" (big, subtle) or "corner" (small, bottom-right)
export default function Watermark({ position = "center" }) {
  const center = position === "center";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-[1] flex select-none ${
        center ? "items-center justify-center" : "items-end justify-end p-3"
      }`}
    >
      <Image
        src="/logo.png"
        alt=""
        width={500}
        height={156}
        draggable={false}
        className={`h-auto opacity-[0.22] drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] ${
          center ? "w-[46%]" : "w-[26%]"
        }`}
      />
    </div>
  );
}