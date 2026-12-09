import Link from 'next/link';
import Hero from '@/components/home/Hero';
import IAmBar from '@/components/home/IAmBar';
import Carousel from '@/components/home/Carousel';
import { ListingCard, PreconCard } from '@/components/Cards';
import Bg from '@/components/Bg';
import TeamSection from '@/components/home/TeamSection';
import { Quote, Search, Chevron } from '@/components/Icons';
import SearchBar from '@/components/SearchBar';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { getFeaturedListings } from '@/lib/listings';
import { getPrecon, getTestimonials, getNeighbourhoods, getVideos } from '@/lib/content';
import { slugify } from '@/lib/format';
import { media } from '@/lib/media';

// Image slots (public/images/<name>.jpg|webp|png). Missing ones show a
// styled placeholder, so the layout looks right before photos are added.
const tiles = [
  { title: 'Home Worth', href: '/show-my-property-value', img: 'tile-home-worth' },
  { title: 'Neighbourhood Alerts', href: '/neighbourhood-alert', img: 'tile-neighbourhood-alerts' },
  { title: 'New Listing Alerts', href: '/new-listing-alert', img: 'tile-new-listing-alerts' },
  { title: 'Map Search', href: '/map-search', img: 'tile-map-search' },
];

function Title({ children, href, button = false, kicker, compact = false }) {
  // Three heading styles from the live site: thin 65px block (sliders),
  // heading + red "View All" button (reviews, videos), and a compact 35px one.
  const h2 = kicker
    ? 'text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[40px]'
    : `font-head text-[clamp(1.5rem,2.2vw,1.85rem)] font-light ${button || compact ? 'leading-[35px]' : 'leading-[65px]'}`;
  return (
    <div className={`text-center ${kicker ? 'mb-[67px]' : button ? 'mb-[20px]' : compact ? 'mb-[25px]' : 'mb-[28px]'}`}>
      {kicker && <p className="mb-[7px] text-[12px] uppercase leading-5 tracking-wider text-muted">{kicker}</p>}
      <h2 className={h2}>{children}</h2>
      {href && (button ? (
        <Link href={href} className={`inline-flex h-[31px] w-[80px] items-center justify-center bg-brand text-[13px] text-white hover:bg-brand-dark ${kicker ? 'mt-[17px]' : 'mt-[20px] h-[34px]'}`}>View All</Link>
      ) : (
        <Link href={href} className="mt-2 inline-block border-b-2 border-brand font-head text-[12px] font-extrabold uppercase text-brand">View all</Link>
      ))}
    </div>
  );
}

// The previous homepage (same layout as the old AgentRoof site). app/page.js can
// render <ClassicHome /> instead of the new layout to switch back.
export default async function ClassicHome() {
  const testimonials = getTestimonials();
  const neighbourhoods = getNeighbourhoods();
  const videos = getVideos();
  const listings = await getFeaturedListings(12);
  const precon = getPrecon().slice(0, 8);

  return (
    <>
      <Hero />
      <IAmBar />

      {/* Quick tools band */}
      <section className="bg-black pb-14 pt-10">
        <ul className="mx-auto grid max-w-[1372px] grid-cols-2 gap-[14px] px-4 md:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="group relative flex aspect-[324/214] items-center justify-center overflow-hidden">
                <Bg src={media(t.img)} className="transition duration-500 group-hover:scale-110" fallback="from-[#4a4f5a] to-[#1d2027]" />
                {/* The tile photos are already darkened, so they only need a light overlay. */}
                <span className={`absolute inset-0 transition group-hover:bg-brand/60 ${media(t.img) ? 'bg-black/15' : 'bg-black/45'}`} />
                <span className="relative px-2 text-center text-[clamp(.8rem,1.3vw,.95rem)] font-medium uppercase text-white">{t.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-3 pb-[60px] pt-[19px]">
        <Title href="/properties">Featured Listings</Title>
        {listings.length ? (
          <Carousel label="featured listings" auto={3500}>
            {listings.map((l) => <ListingCard key={l.slug} l={l} />)}
          </Carousel>
        ) : <ListingsComingSoon modern={false} />}
      </section>

      <section className="px-3 pb-[33px]">
        <Title href="/pre-construction">Featured Pre Construction Listings</Title>
        <Carousel label="pre-construction projects">
          {precon.map((p) => <PreconCard key={p.slug} p={p} img={media(`precon-${p.code}`)} />)}
        </Carousel>
      </section>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-40 pb-[42px] pt-12">
        <Title kicker="Reviews" href="/testimonials" button>What our clients have to say!</Title>
        <div className="mx-auto max-w-[1372px] px-4">
          <Carousel label="reviews" boxed itemClass="w-full">
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.text} className="grid items-center gap-[25px] md:grid-cols-2">
                <div className="relative pl-10 text-[15px] leading-7 text-ink/75">
                  <Quote className="absolute -left-2 top-0 h-14 w-14 text-ink/10" />
                  {/* Long reviews are cut to the same length as on the current site, so every slide is the same height. */}
                  <p>
                    {t.text.length > 300 ? `${t.text.slice(0, t.text.lastIndexOf(' ', 300)).replace(/\s+/g, ' ')}... ` : t.text}
                    {t.text.length > 300 && <Link href="/testimonials" className="font-medium text-brand hover:underline">Read More</Link>}
                  </p>
                  <p className="mt-3 font-serif text-sm text-ink">{t.name}</p>
                </div>
                <div className="relative aspect-[658/373] overflow-hidden">
                  <Bg src={media('reviews-house')} fallback="from-[#7d8a99] to-[#2c3440]" />
                </div>
              </div>
            ))}
          </Carousel>
          <p className="mt-5 text-center">
            <Link href="/testimonials#submit" className="inline-flex items-center gap-2 text-[18px] font-semibold text-brand hover:underline">
              <span aria-hidden className="text-[22px] leading-none">+</span>Submit Your Reviews
            </Link>
          </p>
        </div>
      </section>

      {/* Videos */}
      <section className="pb-[81px] pt-[29px]">
        <Title href="/featured-videos" button>Featured Videos</Title>
        <div className="mx-auto grid max-w-[1362px] gap-[10px] px-4 md:grid-cols-2">
          {videos.slice(0, 2).map((v) => (
            <iframe
              key={v.id}
              className="aspect-[660/299] w-full"
              src={`https://www.youtube-nocookie.com/embed/${v.id}`}
              title={v.title}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ))}
        </div>
      </section>

      {/* Neighbourhoods */}
      <section className="pb-[59px]">
        <Title compact>Featured Neighbourhoods</Title>
        <ul className="grid grid-cols-2 px-3 sm:px-6 md:grid-cols-4">
          {neighbourhoods.map((n) => (
            <li key={n}>
              <Link href={`/properties?place=${encodeURIComponent(n)}`} className="group relative flex aspect-[464/363] items-end justify-center overflow-hidden pb-[8%]">
                <Bg src={media(`hood-${slugify(n)}`)} className="transition duration-700 group-hover:scale-110" fallback="from-[#5b7fa6] to-[#1b2a40]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="relative text-[clamp(.9rem,1.4vw,1.15rem)] font-medium uppercase tracking-wide text-white">{n}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Find your perfect property */}
      <section className="px-4 pb-[65px] text-center">
        <h2 className="text-[clamp(1.3rem,2vw,1.7rem)] font-bold uppercase leading-[32px]">Find your perfect property</h2>
        <form action="/properties" className="mx-auto mt-[17px] flex max-w-[996px]">
          <label htmlFor="home-q" className="sr-only">Address, MLS® number or city</label>
          <input id="home-q" name="place" placeholder="Type your Address | MLS® number | City" className="h-[57px] min-w-0 flex-1 border-2 border-r-0 border-brand px-4 text-[15px] outline-none" />
          <button className="flex h-[57px] items-center justify-center gap-2 bg-brand px-6 text-[15px] font-semibold uppercase text-white hover:bg-brand-dark sm:w-[200px]">
            <Search className="h-4 w-4" />Search
          </button>
        </form>
        <details className="mx-auto mt-3 max-w-[1100px] text-left">
          <summary className="flex cursor-pointer list-none items-center justify-center gap-1 text-[13px] text-muted">Advanced Search <Chevron className="h-4 w-4" /></summary>
          <div className="mt-4"><SearchBar /></div>
        </details>
      </section>

      <TeamSection />

      {/* Why join us */}
      <section className="py-[21px]">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-0">
          <div className="px-4 py-12 md:pb-[54px] md:pt-[64px] md:pl-[max(1rem,calc((100vw-1340px)/2))]">
            <h2 className="text-[clamp(2rem,3.4vw,2.9rem)] font-medium text-brand-dark">Why join us</h2>
            <ul className="mt-[50px] space-y-[26px] text-[15px] text-ink/80">
              {['Map to success', 'Leadership training', 'Practical guidance and support', 'Growth opportunities', 'Mentorship by Industry experts', 'Top quality training and tools'].map((x) => (
                <li key={x} className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-brand to-black" />{x}</li>
              ))}
            </ul>
            <Link href="/join-now" className="mt-[70px] inline-block rounded-full bg-brand-dark px-[45px] py-[14px] text-[13px] font-semibold uppercase text-white hover:bg-brand">Join now</Link>
          </div>
          <div className="relative aspect-[3/2] self-stretch overflow-hidden md:mr-[15px] md:aspect-auto md:min-h-[621px]">
            <Bg src={media('why-join')} fallback="from-[#8c7b6b] to-[#3b3129]" />
          </div>
        </div>
      </section>

      {/* Staging services */}
      {/* The same full-width banner as the current site: the lettering is part of the image. */}
      {media('staging') && (
        <section>
          <Link href="/contact?topic=staging" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={media('staging')}
              alt="Staging services: we will style your home, prepare your home for sale, double your chance of selling your home faster. Click here to book an appointment."
              width={1920}
              height={1080}
              loading="lazy"
              className="h-auto w-full"
            />
          </Link>
        </section>
      )}
    </>
  );
}
