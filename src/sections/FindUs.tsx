import type { ReactNode } from 'react';
import { ClockIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, PinterestIcon, TikTokIcon } from '../components/Icons';
import { ImageReveal, Reveal } from '../components/Reveal';
import { CAFE } from '../data/cafe';
import { photoUrl } from '../lib/utils';

const SOON = <span className="text-espresso/50">Coming soon</span>;

export const SOCIALS = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'tiktok', label: 'TikTok', Icon: TikTokIcon },
  { key: 'pinterest', label: 'Pinterest', Icon: PinterestIcon },
] as const;

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-strawberry-light text-espresso">{icon}</span>
      <div>
        <p className="eyebrow text-espresso/60">{label}</p>
        <div className="mt-1 text-lg leading-snug">{children}</div>
      </div>
    </div>
  );
}

export default function FindUs() {
  return (
    <section id="find-us" className="relative bg-[#f6e6d0] px-5 py-24 sm:px-8 sm:py-32" aria-labelledby="find-title">
      <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow">Find us</p>
          <h2 id="find-title" className="mt-4 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl">Come say hi.</h2>

          <div className="mt-10 space-y-7">
            <Row icon={<PinIcon className="h-5 w-5" />} label="Address">{CAFE.address || SOON}</Row>
            <Row icon={<ClockIcon className="h-5 w-5" />} label="Opening hours">
              {CAFE.hours.length ? (
                <ul>{CAFE.hours.map((h) => <li key={h.days}><span className="font-semibold">{h.days}</span> · {h.time}</li>)}</ul>
              ) : SOON}
            </Row>
            <Row icon={<PhoneIcon className="h-5 w-5" />} label="Phone">
              {CAFE.phone ? <a className="underline-offset-4 hover:underline" href={`tel:${CAFE.phone}`}>{CAFE.phone}</a> : SOON}
            </Row>
            <Row icon={<MailIcon className="h-5 w-5" />} label="Email">
              {CAFE.email ? <a className="underline-offset-4 hover:underline" href={`mailto:${CAFE.email}`}>{CAFE.email}</a> : SOON}
            </Row>
          </div>

          <div className="mt-9 flex gap-3">
            {SOCIALS.map(({ key, label, Icon }) => {
              const href = CAFE.socials[key];
              return href ? (
                <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-espresso/30 transition-colors hover:bg-espresso hover:text-cream">
                  <Icon className="h-5 w-5" />
                </a>
              ) : (
                <span key={key} aria-label={`${label} (coming soon)`} title="Coming soon" className="grid h-11 w-11 place-items-center rounded-full border border-espresso/15 text-espresso/40">
                  <Icon className="h-5 w-5" />
                </span>
              );
            })}
          </div>
        </Reveal>

        <ImageReveal className="lg:col-span-6">
          <img
            src={photoUrl('gallery-storefront')}
            alt="The SIP&CRUNCH storefront and its striped awning"
            width={705}
            height={626}
            loading="lazy"
            decoding="async"
            className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-lift"
          />
        </ImageReveal>
      </div>
    </section>
  );
}
