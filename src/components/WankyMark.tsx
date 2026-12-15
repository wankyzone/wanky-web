import Image from "next/image";

export function WankyMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/brand/wanky/logos/logo-mark.svg"
      alt=""
      aria-hidden="true"
      width={200}
      height={120}
      style={{ width: size, height: "auto" }}
      className={className}
    />
  );
}