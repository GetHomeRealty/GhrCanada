import VideoHero from '@/components/home/VideoHero';
import IAmBar from '@/components/home/IAmBar';
import Carousel from '@/components/home/Carousel';
import { Statement, Services, Support, Reviews, Team, ReviewVideos, Resources, ClosingCta, SectionHead } from '@/components/home/Modern';
import { ListingCard, PreconCard } from '@/components/Cards';
import ListingsComingSoon from '@/components/ListingsComingSoon';
import { getFeaturedListings } from '@/lib/listings';
import { getPrecon } from '@/lib/content';
import { media } from '@/lib/media';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('home', { alternates: { canonical: '/' } });

// Modern homepage. The previous layout (same as the old AgentRoof site) is kept
// in components/home/ClassicHome.js: to go back, render <ClassicHome /> here.
export default async function Home() {
  const listings = await getFeaturedListings(12);
  const precon = getPrecon().slice(0, 8);

  return (
    <>
      <VideoHero />
      <IAmBar />
      <Statement />
      <Reviews />
      <Team />
      <Services />
      <Support />

      <section className="bg-white pt-24 md:pt-32">
        <SectionHead kicker="Listings" title="Featured listings" href="/properties" />
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          {listings.length ? (
            <Carousel label="featured listings" auto={3500}>
              {listings.map((l) => <ListingCard key={l.slug} l={l} />)}
            </Carousel>
          ) : <ListingsComingSoon modern />}
        </div>
      </section>

      <section className="bg-white pb-12 pt-20 md:pb-16">
        <SectionHead kicker="New homes" title="Featured pre-construction" href="/pre-construction" />
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Carousel label="pre-construction projects">
            {precon.map((p) => <PreconCard key={p.slug} p={p} img={media(`precon-${p.code}`)} light />)}
          </Carousel>
        </div>
      </section>

      <ReviewVideos />
      <Resources />
      <ClosingCta />
    </>
  );
}
