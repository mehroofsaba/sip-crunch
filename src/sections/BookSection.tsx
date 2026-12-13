import MenuBook from '../components/MenuBook/MenuBook';
import { Reveal } from '../components/Reveal';

export default function BookSection() {
  return (
    <section
      id="book"
      className="relative overflow-hidden pb-24 pt-20 sm:pt-28"
      style={{ background: 'linear-gradient(180deg, #fbf1e3 0%, #ecd0ac 14%, #d2a577 100%)' }}
      aria-labelledby="book-title"
    >
      <div className="wood pointer-events-none absolute inset-x-0 bottom-0 top-[12%] opacity-60 mix-blend-multiply" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-[22%] hidden h-[34%] w-[14%] -rotate-6 rounded-r-3xl opacity-90 shadow-soft lg:block"
        style={{
          backgroundColor: '#fff6ee',
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(224,101,123,0.42) 0 18px, transparent 18px 36px), repeating-linear-gradient(90deg, rgba(224,101,123,0.42) 0 18px, transparent 18px 36px)',
        }}
      />
      <div className="relative">
        <Reveal className="mb-8 px-5 text-center">
          <p className="eyebrow">The whole menu</p>
          <h2 id="book-title" className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">Take a seat, turn a page.</h2>
        </Reveal>
        <MenuBook />
      </div>
    </section>
  );
}
