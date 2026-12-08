import PageBanner from '@/components/PageBanner';
import TeamGrid from '@/components/TeamGrid';
import { team, teamRoles } from '@/lib/content';
import { media } from '@/lib/media';

export const metadata = {
  title: { absolute: 'Our Team' },
  description: 'Meet the Get Home Realty brokers and REALTORS® serving buyers, sellers and investors across Mississauga, Brampton, Toronto and the GTA.',
  alternates: { canonical: '/our-team' },
};

export default function Team() {
  // Agent photos: public/images/team-<slug>.jpg (e.g. team-ramesh-gollu.jpg).
  const photos = Object.fromEntries(team.map((m) => [m.slug, media(`team-${m.slug}`)]));
  return (
    <>
      <PageBanner title="Our Team" image={media('our-team-banner')} />
      <div className="wrap pb-[60px] pt-[50px]">
        <TeamGrid team={team} roles={teamRoles} photos={photos} />
      </div>
    </>
  );
}
