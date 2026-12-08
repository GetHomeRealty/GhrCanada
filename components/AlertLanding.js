import AlertForm from './AlertForm';
import { media, mediaSize } from '@/lib/media';

// Full-screen alert screen of the current site (Neighbourhood Alerts and New
// Listing Alerts): blue-grey page, round badge on top, white heading, the
// location bar in the middle and line-art houses along the bottom.
// kind = 'neighbourhood' | 'new-listing' picks the badge and artwork.
export default function AlertLanding({ kind, heading, text, form }) {
  const art = media(`alert-${kind}-art`);
  const logo = media(`alert-${kind}-logo`);
  return (
    <div
      className="relative flex min-h-screen flex-col items-center bg-[#a5c1cf] bg-[length:90%] bg-[position:50%_100%] bg-no-repeat pb-[32vw] font-[Arial,Helvetica,sans-serif] text-white md:min-h-[max(100vh,800px)] md:justify-center md:bg-[length:40%] md:pb-0"
      style={art ? { backgroundImage: `url(${art})` } : undefined}
    >
      {logo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt="" {...mediaSize(logo)} className="h-auto w-full max-w-[175px] p-2.5 md:absolute md:left-1/2 md:top-0 md:max-w-[270px] md:-translate-x-1/2" />
      )}
      <div className="w-full max-w-[971px] px-[15px] py-[30px] text-center md:py-[15px]">
        <h1 className="text-[22px] font-medium leading-[1.2] md:text-[31px]">{heading}</h1>
        <p className="mt-2 text-[14px] font-semibold">{text}</p>
        <AlertForm form={form} />
      </div>
    </div>
  );
}
