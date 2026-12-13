import MenuBook from "../components/MenuBook/MenuBook";
import { Reveal } from "../components/Reveal";

export default function BookSection() {
  return (
    <section
      id="book"
      className="relative isolate overflow-hidden bg-[#c9976a] px-3 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20"
      aria-labelledby="book-title"
    >
      <div
        aria-hidden="true"
        className="wood pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#fbf4e9] to-transparent"
      />
      <div className="relative mx-auto max-w-[1440px]">
        <Reveal className="mb-7 px-5 text-center sm:mb-10">
          <p className="eyebrow">The whole menu</p>
          <h2
            id="book-title"
            className="mt-2 font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          >
            Take a seat, turn a page.
          </h2>
        </Reveal>
        <MenuBook />
      </div>
    </section>
  );
}
