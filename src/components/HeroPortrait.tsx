import Image from "next/image";

type Props = { src: string; alt: string; width: number; height: number };

/**
 * Transparent cut-out portrait standing on a hairline baseline, with a navy
 * disc and a faint teal glow behind the head and shoulders. Nothing clips the
 * image, so the hands and arms stay whole.
 */
export function HeroPortrait({ src, alt, width, height }: Props) {
  return (
    <figure className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:ml-auto lg:mr-0 lg:max-w-[380px]">
      <div aria-hidden className="absolute left-1/2 top-[6%] aspect-square w-[92%] -translate-x-1/2 rounded-full bg-[#14213d] dark:bg-[#18263f]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(45,212,191,0.28),rgba(45,212,191,0.07)_48%,transparent_72%)]" />
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[rgba(45,212,191,0.22)]" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 300px"
        className="relative h-auto w-full object-contain"
      />
      <div aria-hidden className="relative h-px w-full bg-rule" />
    </figure>
  );
}
