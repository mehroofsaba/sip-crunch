import { ImageReveal, Reveal } from "../components/Reveal";
import { photoUrl } from "../lib/utils";

function Print({
  src,
  alt,
  w,
  h,
  className,
  ratio = "aspect-[4/3]",
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  className?: string;
  ratio?: string;
}) {
  return (
    <ImageReveal className={className}>
      <div className={`photo-editorial ${ratio}`}>
        <img
          src={photoUrl(src)}
          alt={alt}
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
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
      <Reveal className="mx-auto mb-10 flex justify-center sm:mb-14">
        <img
          src={photoUrl("sip-crunch-logo", "webp")}
          alt="SIP&CRUNCH café illustrated logo with a floral latte cup, croissant and cherry blossoms"
          width={320}
          height={221}
          loading="lazy"
          decoding="async"
          className="h-auto w-[min(76vw,320px)] drop-shadow-[0_12px_18px_rgba(74,44,33,0.08)]"
        />
      </Reveal>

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

        <div className="relative lg:col-span-8">
          <div className="grid grid-cols-12 items-stretch gap-3 sm:gap-5 lg:gap-6">
            <Print
              src="gallery-counter"
              alt="The coffee counter and espresso machine seen through the open doors"
              w={300}
              h={440}
              ratio="aspect-[4/5]"
              className="col-span-7 row-span-2 self-center"
            />
            <Print
              src="cafe-interior"
              alt="Café interior with pink flowers on a wooden table"
              w={350}
              h={237}
              className="col-span-5"
            />
            <Print
              src="butter-croissant"
              alt="A butter croissant on a floral plate"
              w={305}
              h={218}
              className="col-span-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
