import { ImageReveal, Reveal } from "../components/Reveal";
import { photoUrl } from "../lib/utils";

function Print({
  src,
  alt,
  w,
  h,
  className,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  className?: string;
}) {
  return (
    <ImageReveal className={className}>
      <div className="photo-editorial aspect-[4/3]">
        <img
          src={photoUrl(src)}
          alt={alt}
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
    </ImageReveal>
  );
}

export default function Intro() {
  return (
    <section
      id="intro"
      className="relative overflow-hidden bg-vanilla px-5 pb-28 pt-20 sm:px-8 sm:pb-36 sm:pt-28"
      aria-labelledby="intro-title"
    >
      <div className="mx-auto grid max-w-[1380px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative z-10 lg:col-span-4">
          <p className="eyebrow">Welcome</p>
          <h2
            id="intro-title"
            className="mt-4 max-w-[12ch] font-serif text-[length:clamp(2.35rem,4.4vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.035em]"
          >
            Begin your day with fresh bakes and something cold in a{" "}
            <span className="accent text-strawberry-deep">fancy glass.</span>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-espresso/75">
            <span className="accent text-matcha-light">sip&crunch</span> is a
            neighbourhood café for slow mornings and sweet afternoons.
          </p>
        </Reveal>

        {/* A clean, layered photo composition — original photography retained. */}
        <div className="relative lg:col-span-8">
          <div className="grid grid-cols-12 items-start gap-4 sm:gap-6 lg:gap-7">
            <Print
              src="cafe-interior"
              alt="Café interior with pink flowers on a wooden table"
              w={350}
              h={237}
              className="col-span-7"
            />
            <Print
              src="gallery-counter"
              alt="The coffee counter seen through the open doors"
              w={300}
              h={440}
              className="col-span-5 mt-12 sm:mt-20"
            />
            <Print
              src="butter-croissant"
              alt="A butter croissant on a floral plate"
              w={305}
              h={218}
              className="col-span-7 -mt-3 sm:-mt-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
