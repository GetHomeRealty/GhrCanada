import PageBanner from '@/components/PageBanner';
import TeamGrid from '@/components/TeamGrid';
import { getTeam, getTeamRoles } from '@/lib/content';
import { media } from '@/lib/media';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('team', {
  title: 'Our Real Estate Agents in Mississauga',
  description: 'Meet the Get Home Realty brokers and REALTORS® serving buyers, sellers and investors across Mississauga, Brampton, Toronto and the GTA.',
  alternates: { canonical: '/our-team' },
});

export default function Team() {
  const team = getTeam();
  const teamRoles = getTeamRoles();
  // Agent photos: public/images/team-<slug>.jpg (e.g. team-ramesh-gollu.jpg).
  const photos = Object.fromEntries(team.map((m) => [m.slug, media(`team-${m.slug}`)]));
  return (
    <>
      <PageBanner kicker="Meet the team" title="Our agents" image={media('our-team-banner')} />
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
        <TeamGrid team={team} roles={teamRoles} photos={photos} />
      </div>
    </>
  );
}
