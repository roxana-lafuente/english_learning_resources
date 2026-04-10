/**
 * Placeholder logo rendered entirely in HTML/CSS.
 *
 * Replace this component's contents with a real <Image> once you have
 * the final logo file:
 *
 *   import Image from "next/image";
 *   <Image src="/logo.png" alt="Lingua-e" width={140} height={38} />
 */

type LogoProps = {
  /** Use on dark backgrounds — renders wordmark in white */
  inverted?: boolean;
};

export default function Logo({ inverted = false }: LogoProps) {
  const wordmarkColor = inverted ? "text-white" : "text-[#ff3701]";

  return (
    <span className="flex items-center gap-2.5 select-none">
      {/* Icon: speech bubble with code brackets */}
      <span className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#ff3701] shrink-0">
        <span className="font-mono font-bold text-white text-[13px] leading-none">
          {"</>"}
        </span>
        {/* Tail of the speech bubble */}
        <span
          className="absolute -bottom-[6px] left-2 w-0 h-0"
          style={{
            borderLeft: "6px solid transparent",
            borderRight: "4px solid transparent",
            borderTop: "7px solid #ff3701",
          }}
        />
      </span>

      {/* Wordmark */}
      <span className={`text-[22px] font-bold tracking-tight ${wordmarkColor}`}>
        lingua-e
      </span>
    </span>
  );
}
