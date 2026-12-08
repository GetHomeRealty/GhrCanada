// Photo that fills its (relative) parent, or a gradient until the photo is added.
export default function Bg({ src, className = '', fallback = 'from-[#3b4a63] to-[#121821]', alt = '' }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${className}`} />
  ) : (
    <div className={`absolute inset-0 bg-gradient-to-br ${fallback} ${className}`} />
  );
}
