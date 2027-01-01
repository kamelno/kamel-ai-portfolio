import Image from "next/image";

type Props = { src: string; alt: string; width: number; height: number };

/**
 * Chest-up cut-out portrait on a navy disc with a faint teal glow.
 * The frame is a little taller than the disc and clips only its bottom half
 * (rounded-b-full), so the hair rises just above the circle while the chest
 * is cut along the disc's curve instead of a straight line.
 */
export function HeroPortrait({ src, alt, width, height }: Props) {
  return (
    <figure className="mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:ml-auto lg:mr-0 lg:max-w-[380px]">
      <div className="relative aspect-[1/1.1] overflow-hidden rounded-b-full">
        <div aria-hidden className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-[#14213d] dark:bg-[#18263f]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(45,212,191,0.28),rgba(45,212,191,0.07)_48%,transparent_72%)]" />
          <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[rgba(45,212,191,0.22)]" />
        </div>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          sizes="(min-width: 1024px) 403px, (min-width: 640px) 340px, 297px"
          className="absolute bottom-0 left-1/2 h-auto w-[106%] max-w-none -translate-x-1/2 object-contain"
        />
      </div>
    </figure>
  );
}
