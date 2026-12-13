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
      <div className="rounded-[3px] bg-[#fffaf0] p-2 shadow-soft sm:p-2.5">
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
      className="relative bg-vanilla px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-20"
      aria-labelledby="intro-title"
    >
      <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Welcome</p>
          <h2
            id="intro-title"
            className="mt-4 font-serif text-[length:clamp(2.4rem,5vw,4.2rem)] font-medium leading-[1.04]"
          >
            Begin your day with fresh bakes and something cold in a{" "}
            <span className="accent text-strawberry-deep">fancy glass.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-espresso/80">
            <span className="accent text-matcha-light">sip&crunch</span> is a
            neighbourhood café for slow mornings and sweet afternoons. Pull up a
            chair,take a sip and savour the taste of crunches.
          </p>
        </Reveal>

        {/* overlapping prints */}
        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-12 items-start gap-3 sm:gap-5">
            <Print
              src="cafe-interior"
              alt="Café interior with pink flowers on a wooden table"
              w={350}
              h={237}
              className="col-span-7 -rotate-1"
            />
            <Print
              src="gallery-counter"
              alt="The coffee counter seen through the open doors"
              w={300}
              h={440}
              className="col-span-5 mt-10 rotate-1 sm:mt-16"
            />
            <Print
              src="butter-croissant"
              alt="A butter croissant on a floral plate"
              w={305}
              h={218}
              className="col-span-7 -mt-6 rotate-[0.8deg] sm:-mt-14"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
