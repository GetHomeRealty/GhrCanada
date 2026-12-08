import { Poppins } from 'next/font/google';
import { media } from '@/lib/media';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

// Full-screen lead page in the style of the current site's Market Report,
// Exclusive Listing and Just Listed screens: soft photo background, big
// two-colour heading and a white rounded form box.
// `image` is a slot in public/images (e.g. landing-market-report).
export default function Landing({ image, kicker, title, accent, intro, width = 'max-w-[905px]', titleClass, top = 'pt-[110px]', children }) {
  const bg = media(image);
  return (
    <div
      className={`${poppins.className} min-h-screen bg-[#dfeaf0] bg-cover bg-center px-4 pb-12 text-[#212529] ${top}`}
      style={bg ? { backgroundImage: `url(${bg})` } : undefined}
    >
      <div className={`mx-auto text-center ${width}`}>
        {kicker && <p className="mb-2 text-[16px] md:text-[20px]">{kicker}</p>}
        <h1 className={`font-bold leading-[1.2] ${titleClass}`}>{title} <span className="text-[#f80505]">{accent}</span></h1>
        {intro && <p className="mx-auto mt-2 max-w-[1000px] text-[14px] leading-[1.2] md:text-[15px]">{intro}</p>}
        {children}
      </div>
    </div>
  );
}
