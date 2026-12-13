import { ImageReveal, Reveal } from "../components/Reveal";
import { photoUrl } from "../lib/utils";

export default function OurStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-gradient-to-b from-vanilla to-[#f7e4cd] px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="story-title"
    >
      <div className="mx-auto grid max-w-[1300px] items-center gap-16 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <ImageReveal>
            <img
              src={photoUrl("gallery-patio")}
              alt="Bistro tables and chairs on the sunlit terrace"
              width={470}
              height={480}
              loading="lazy"
              decoding="async"
              className="aspect-[5/5] w-full max-w-[560px] rounded-t-[999px] rounded-b-[2rem] object-cover shadow-lift"
            />
          </ImageReveal>
          <ImageReveal
            delay={0.15}
            className="absolute -bottom-10 right-0 w-[44%] max-w-[240px] sm:right-[6%]"
          >
            <div className="-rotate-3 rounded-[3px] bg-[#fffaf0] p-2 shadow-lift">
              <img
                src={photoUrl("gallery-counter")}
                alt="The espresso machine and wooden counter"
                width={300}
                height={440}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </ImageReveal>
        </div>

        <Reveal className="lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">Our Story</p>
          <h2
            id="story-title"
            className="mt-4 font-serif text-[length:clamp(2.4rem,5vw,4.2rem)] font-medium leading-[1.04]"
          >
            little Cookies,{" "}
            <span className="accent text-strawberry-deep">big Bites.</span>
          </h2>
          <div className="mt-7 max-w-md space-y-4 text-lg leading-relaxed text-espresso/80">
            <p>
              We wanted a café that feels like the best place to be: sunlight on
              the tables, flowers by the door and the smell of something baking.
            </p>
            <p>
              So we keep it simple. Good coffee, fresh matcha, flaky pastry and
              plenty of strawberries, served in a room you will want to stay in.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
