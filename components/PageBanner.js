// The dark title bar every inner page starts with (red on the old site,
// now charcoal with a short red rule under the heading):
// 130px tall (50px padding + 30px line), white 25px centred heading.
// `lines` gives a two-line banner (Franchise). `image` gives the taller
// photo banner used on Our Team.
export default function PageBanner({ title, lines, image, capitalize = false }) {
  if (image !== undefined) {
    return (
      <section className="relative flex h-[180px] items-center justify-center overflow-hidden bg-[#2a2d33] md:h-[250px]">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#5a5f6b] via-[#3a3e47] to-[#1f2228]" />
        )}
        <span className="absolute inset-0 bg-black/35" />
        <h1 className="relative px-4 text-center text-[23px] font-bold text-white">{title}</h1>
      </section>
    );
  }
  return (
    <section className="bg-gradient-to-r from-coal via-coal-soft to-coal px-4 py-10 text-center text-white md:p-[50px]">
      {/* One h1 per page: a two-line banner is a single heading with a line break. */}
      <h1 className={`text-[22px] font-medium leading-[30px] md:text-[25px] ${capitalize ? 'capitalize' : ''}`}>
        {(lines || [title]).map((t, i) => <span key={i} className="block">{t}</span>)}
      </h1>
      <span className="mx-auto mt-3 block h-[3px] w-14 rounded-full bg-brand" aria-hidden />
    </section>
  );
}
