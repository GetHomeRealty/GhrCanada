// Small inline icons, so the site needs no icon font.
const S = ({ children, className = 'h-4 w-4', fill = 'currentColor', ...p }) => (
  <svg viewBox="0 0 24 24" className={className} fill={fill} aria-hidden {...p}>{children}</svg>
);

export const Phone = (p) => <S {...p}><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1z" /></S>;
export const Mail = (p) => <S {...p}><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5z" /></S>;
export const Pin = (p) => <S {...p}><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></S>;
export const Bed = (p) => <S {...p}><path d="M3 7v11h2v-2h14v2h2v-6a3 3 0 0 0-3-3h-7v5H5V7zm4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></S>;
export const Bath = (p) => <S {...p}><path d="M4 12V5a2 2 0 0 1 4 0h-2v7h16v2a5 5 0 0 1-3 4.6V21h-2v-2H7v2H5v-2.4A5 5 0 0 1 2 14v-2z" /></S>;
export const Area = (p) => <S {...p}><path d="M3 3h7v2H6.4l4.3 4.3-1.4 1.4L5 6.4V10H3zm18 18h-7v-2h3.6l-4.3-4.3 1.4-1.4 4.3 4.3V14h2z" /></S>;
export const Tag = (p) => <S {...p}><path d="M21.4 11.6 12.4 2.6A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8ZM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8Z" /></S>;
export const Search = (p) => <S {...p}><path d="M10 2a8 8 0 0 1 6.3 12.9l5.4 5.4-1.4 1.4-5.4-5.4A8 8 0 1 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" /></S>;
export const Quote = (p) => <S {...p}><path d="M7 7h4v4c0 3-1.5 5-4 6l-1-1.5c1.4-.7 2.2-1.8 2.4-3.5H7zm8 0h4v4c0 3-1.5 5-4 6l-1-1.5c1.4-.7 2.2-1.8 2.4-3.5H15z" /></S>;
export const Arrow = ({ left, ...p }) => <S {...p} style={left ? { transform: 'scaleX(-1)' } : undefined}><path d="M13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6z" /></S>;
export const Chevron = (p) => <S {...p}><path d="M7 9l5 5 5-5z" /></S>;
export const WhatsApp = (p) => <S {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.1-.5 0a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2 4.8 4.8 0 0 0 1 2.5 11 11 0 0 0 4.2 3.7c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.2Z" /></S>;
export const Facebook = (p) => <S {...p}><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10 3.7 10 6.4V8H8v3h2v11h4V11h2.7l.3-3z" /></S>;
export const Instagram = (p) => <S {...p} fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></S>;
export const LinkedIn = (p) => <S {...p}><path d="M4 9h3.6v12H4zm1.8-6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM9.8 9h3.4v1.7h.1A3.8 3.8 0 0 1 16.7 9c3.6 0 4.3 2.4 4.3 5.4V21h-3.6v-5.8c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V21H9.8z" /></S>;
export const TikTok = (p) => <S {...p}><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6A8 8 0 0 0 21 10V6.6A4.6 4.6 0 0 1 16.6 2Z" /></S>;
export const YouTube = (p) => <S {...p}><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3z" /></S>;

// Icons for the Visitor's Tools menu (lib/site.js `icon`).
export const Bell = (p) => <S {...p}><path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.8V3.5a1.5 1.5 0 0 0-3 0v.7A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" /></S>;
export const Key = (p) => <S {...p}><path d="M12.7 10a6 6 0 1 0 0 4H16v3h4v-3h2v-4zM7 14.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" /></S>;
export const Chart = (p) => <S {...p}><path d="M4 20V10h3.5v10zm6.25 0V4h3.5v16zm6.25 0v-7H20v7zM3 21h18v1.5H3z" /></S>;
export const News = (p) => <S {...p}><path d="M4 4h13v14a1 1 0 0 0 2 0V8h2v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V5a1 1 0 0 1 1-1Zm2.5 3v4h8V7zm0 6v1.5h8V13zm0 3v1.5h5V16z" /></S>;
export const School = (p) => <S {...p}><path d="M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.8z" /></S>;
export const menuIcons = { bell: Bell, pin: Pin, tag: Tag, key: Key, chart: Chart, news: News, school: School };

export const socialIcons = { facebook: Facebook, instagram: Instagram, linkedin: LinkedIn, tiktok: TikTok, youtube: YouTube };
