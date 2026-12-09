import IntroDone from './IntroDone';

// Short intro on the homepage: "Get Home Realty" fades in over the sky, then
// the page shows (under 2 seconds). It plays when the homepage is opened, not
// when coming back to it from another page. Styles are in globals.css (.intro).
// The overlay never blocks clicks; people who prefer reduced motion don't see it.
export default function IntroReveal() {
  return (
    <>
      <div className="intro" aria-hidden>
        <div className="text-center">
          <p className="intro-word font-modern text-[clamp(2.6rem,9vw,7.5rem)] font-semibold leading-none text-[#1b1d22]">
            Get Home<span className="text-brand">.</span>
          </p>
          <p className="intro-word mt-3 font-modern text-[clamp(1rem,2.2vw,1.6rem)] font-light text-[#3a3d45]" style={{ animationDelay: '.25s' }}>
            Realty
          </p>
        </div>
      </div>
      <IntroDone />
    </>
  );
}
