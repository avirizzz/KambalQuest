import Image from "next/image";
import clsx from "clsx";

type Props = {
  src: string;
  fixed?: boolean;
  fade?: string;
  className?: string;
  priority?: boolean;
};

export default function Backdrop({ src, fixed, fade = "from-mist/40 via-mist/70 to-mist", className, priority }: Props) {
  return (
    <div aria-hidden className={clsx(fixed ? "fixed" : "absolute", "inset-0 -z-10 overflow-hidden", className)}>
      <Image src={src} alt="" fill sizes="100vw" priority={priority} className="object-cover" />
      <div className={clsx("absolute inset-0 bg-linear-to-b", fade)} />
    </div>
  );
}
